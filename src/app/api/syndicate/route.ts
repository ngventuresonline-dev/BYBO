import { NextResponse } from 'next/server';
import { CONTACT } from '@/lib/site';
import { teamRecipients, firstName } from '@/lib/enquiry-ack';
import { brandedEmail, brandedEmailText, EMAIL, escapeHtml } from '@/lib/email-layout';

/**
 * Receives BYBO Syndicate applications (investors) and founder sign-ups from
 * syndicate.bybo.in and emails them to the team inboxes, then sends the
 * applicant a plain acknowledgement.
 *
 * Deliberately kept out of the agency lead pipeline: no CRM record, no
 * instant call and no autopilot. An investor must never get an agency sales
 * call or a demo website.
 */

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const FROM = process.env.ENQUIRY_FROM ?? `BYBO <${CONTACT.email}>`;

const seen = new Map<string, number[]>();
const LIMIT = 5, WINDOW = 10 * 60_000;
function rateLimited(ip: string) {
  const now = Date.now();
  const hits = (seen.get(ip) ?? []).filter((t) => now - t < WINDOW);
  hits.push(now);
  seen.set(ip, hits);
  if (seen.size > 500) for (const [k, v] of seen) if (!v.some((t) => now - t < WINDOW)) seen.delete(k);
  return hits.length > LIMIT;
}

const str = (v: FormDataEntryValue | null, max: number) => String(v ?? '').trim().slice(0, max);
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

async function send(key: string, mail: { to: string[]; subject: string; html: string; text: string; replyTo?: string }) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: FROM, to: mail.to, subject: mail.subject, html: mail.html, text: mail.text, ...(mail.replyTo ? { reply_to: mail.replyTo } : {}) }),
  }).catch(() => null);
  if (!res?.ok) console.error('syndicate mail failed', res?.status ?? 0, res ? (await res.text().catch(() => '')).slice(0, 300) : 'network_error');
  return !!res?.ok;
}

function table(fields: Array<[string, string]>) {
  const cells = fields.map(([k, v], i) => `<tr><td style="padding:12px 16px;${i < fields.length - 1 ? `border-bottom:1px solid ${EMAIL.hairline};` : ''}">
    <p style="margin:0 0 4px 0;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:${EMAIL.mutedInk};">${escapeHtml(k)}</p>
    <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:${EMAIL.ink};white-space:pre-wrap;">${escapeHtml(v)}</p></td></tr>`).join('');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${EMAIL.card}" style="border:1px solid ${EMAIL.line};border-radius:8px;background-color:${EMAIL.card};">${cells}</table>`;
}

export async function POST(request: Request) {
  const form = await request.formData();
  if (str(form.get('company_website'), 80)) return NextResponse.json({ ok: true });

  const kind = str(form.get('kind'), 20) === 'founder' ? 'founder' : 'investor';
  const name = str(form.get('name'), 120);
  const email = str(form.get('email'), 200);
  if (!name || !EMAIL_RE.test(email)) return NextResponse.json({ ok: false, reason: 'invalid' }, { status: 400 });
  if (kind === 'investor' && (!str(form.get('type'), 80) || !str(form.get('consent'), 8))) {
    return NextResponse.json({ ok: false, reason: 'invalid' }, { status: 400 });
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (rateLimited(ip)) return NextResponse.json({ ok: false, reason: 'rate_limited' }, { status: 429 });

  const none = 'Not provided';
  const fields: Array<[string, string]> = kind === 'investor'
    ? [
        ['Name', name], ['Email', email],
        ['Phone / WhatsApp', str(form.get('phone'), 30) || none],
        ['City', str(form.get('city'), 80) || none],
        ['Investor type', str(form.get('type'), 80)],
        ['Typical cheque', str(form.get('cheque'), 60) || none],
        ['Wants to see', form.getAll('interests').map((v) => str(v, 60)).filter(Boolean).join(', ') || 'Anything'],
        ['LinkedIn / website', str(form.get('link'), 200) || none],
        ['Note', str(form.get('note'), 1500) || none],
        ['Risk acknowledged', 'Yes'],
      ]
    : [['Name', name], ['Email', email], ['Company', str(form.get('company'), 200) || none]];

  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ ok: false, reason: 'not_configured' }, { status: 503 });

  const label = kind === 'investor' ? 'Investor application' : 'Founder sign-up';
  const subject = `Syndicate · ${label}: ${name}`;
  const team = await send(key, {
    to: teamRecipients(),
    subject,
    replyTo: email,
    html: brandedEmail({ title: subject, eyebrow: 'BYBO Syndicate', headline: `${label}: ${name}`, intro: ['From syndicate.bybo.in. Reply to this email to write to them directly.'], innerHtml: table(fields) }),
    text: brandedEmailText({ headline: `${label}: ${name}`, paragraphs: ['From syndicate.bybo.in.'], fields }),
  });
  if (!team) return NextResponse.json({ ok: false, reason: 'send_failed' }, { status: 502 });

  const given = firstName(name);
  const ack = kind === 'investor'
    ? ['Thank you for applying to BYBO Syndicate.', 'A person reads every application. If it’s a fit, we’ll reach out for a short call before anything else happens.', 'A reminder we put on everything: early-stage investing is high-risk, and BYBO Syndicate is a network, not a fund or an offer of securities.']
    : ['Thank you for your interest in BYBO Syndicate.', 'We review every business before it is listed. If yours is a fit, we’ll write to you to set up a short call.'];
  await send(key, {
    to: [email],
    subject: `We have your ${kind === 'investor' ? 'application' : 'details'}, ${given}`,
    html: brandedEmail({ title: 'BYBO Syndicate', eyebrow: 'BYBO Syndicate', headline: `Thanks, ${given}.`, intro: ack, cta: { href: 'https://syndicate.bybo.in', label: 'Back to BYBO Syndicate' } }),
    text: brandedEmailText({ headline: `Thanks, ${given}.`, paragraphs: ack }),
  });

  return NextResponse.json({ ok: true });
}
