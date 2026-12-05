import { NextResponse } from 'next/server';
import { CONTACT } from '@/lib/site';
import { teamRecipients, visitorAck } from '@/lib/enquiry-ack';
import { teamEnquiry, visitorAckFallback } from '@/lib/enquiry-mail';
import { scheduleLeadCapture } from '@/lib/instant-call/schedule';
import { enquirySpamReason } from '@/lib/enquiry-spam';

/**
 * Receives an enquiry from /apply and emails it to the team inboxes
 * (byboonline@gmail.com and ngventuresonline@gmail.com).
 *
 * Delivery goes through Resend's REST API, so there is no dependency to keep
 * up to date — only RESEND_API_KEY in the environment. Without that key the
 * route says so plainly and the form falls back to the visitor's own email
 * client, so an enquiry is never silently lost.
 *
 * The team email is a branded HTML + text multipart. After it succeeds, a
 * visitor acknowledgement is sent with the published Resend template
 * `bybo-enquiry-ack`. A failed ack is logged and does not fail the request.
 */

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** Must be a domain verified in Resend, or every send is rejected. */
const FROM = process.env.ENQUIRY_FROM ?? `BYBO <${CONTACT.email}>`;

/** Simple in-memory throttle. Enough to stop a bored script, not a botnet. */
const seen = new Map<string, number[]>();
const LIMIT = 5, WINDOW = 10 * 60_000;

function rateLimited(ip: string) {
  const now = Date.now();
  const hits = (seen.get(ip) ?? []).filter(t => now - t < WINDOW);
  hits.push(now);
  seen.set(ip, hits);
  if (seen.size > 500) for (const [k, v] of seen) if (!v.some(t => now - t < WINDOW)) seen.delete(k);
  return hits.length > LIMIT;
}

const str = (v: FormDataEntryValue | null, max: number) => String(v ?? '').trim().slice(0, max);

type Mail = {
  to: string[];
  subject: string;
  text?: string;
  html?: string;
  replyTo?: string;
  template?: { id: string; variables: Record<string, string> };
};

async function send(key: string, mail: Mail) {
  return fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: FROM,
      to: mail.to,
      subject: mail.subject,
      ...(mail.template
        ? { template: mail.template }
        : { text: mail.text, html: mail.html }),
      ...(mail.replyTo ? { reply_to: mail.replyTo } : {}),
    }),
  }).catch(() => null);
}

async function logFailure(label: string, res: Response | null) {
  const detail = res ? await res.text().catch(() => '') : 'network_error';
  console.error(label, res?.status ?? 0, detail.slice(0, 300));
}

/** Best-effort visitor copy. Never throws; never fails the enquiry. */
async function acknowledgeVisitor(key: string, email: string, name: string, services: string[]) {
  const ack = visitorAck(name, services);
  const templated = await send(key, { to: [email], ...ack });
  if (templated?.ok) return;

  await logFailure('enquiry acknowledgement template failed', templated);

  const fallback = await send(key, {
    to: [email],
    ...visitorAckFallback(name, services),
  });
  if (!fallback?.ok) await logFailure('enquiry acknowledgement fallback failed', fallback);
}

export async function POST(request: Request) {
  const form = await request.formData();

  // A field no person can see; anything that fills it is a bot.
  if (str(form.get('company_website'), 80)) return NextResponse.json({ ok: true });

  const name = str(form.get('name'), 120);
  const email = str(form.get('email'), 200);
  const message = str(form.get('message'), 4000);
  if (!name || !email || !message || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ ok: false, reason: 'invalid' }, { status: 400 });
  }

  const services = form.getAll('services').map(v => str(v, 80)).filter(Boolean);
  const details = {
    name,
    email,
    company: str(form.get('company'), 160),
    phone: str(form.get('phone'), 30),
    services,
    industry: str(form.get('industry'), 120),
    role: str(form.get('role'), 100),
    website: str(form.get('website'), 200),
    message,
  };

  // Known fake leads: same success body, no email, no call, no alert.
  const spam = enquirySpamReason(details);
  if (spam) {
    console.info('enquiry dropped as spam', spam);
    return NextResponse.json({ ok: true });
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (rateLimited(ip)) return NextResponse.json({ ok: false, reason: 'rate_limited' }, { status: 429 });

  // Persist the enquiry and, only when every gate passes, dial after this
  // response. The team email and the visitor acknowledgement below are unchanged.
  const consent = ['yes', 'on', 'true', '1'].includes(str(form.get('call_consent'), 12).toLowerCase());
  scheduleLeadCapture({
    name,
    email,
    phone: details.phone,
    company: details.company,
    message,
    services,
    industry: details.industry,
    role: details.role,
    website: details.website,
    consent,
    interest: str(form.get('interest'), 120),
  });

  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ ok: false, reason: 'not_configured' }, { status: 503 });

  const notified = await send(key, {
    to: teamRecipients(),
    ...teamEnquiry(details),
    replyTo: email,          // replying in the inbox goes straight to the visitor
  });

  if (!notified?.ok) {
    await logFailure('enquiry send failed', notified);
    return NextResponse.json({ ok: false, reason: 'send_failed' }, { status: 502 });
  }

  try {
    await acknowledgeVisitor(key, email, name, services);
  } catch (err) {
    console.error('enquiry acknowledgement failed', err);
  }
  return NextResponse.json({ ok: true });
}
