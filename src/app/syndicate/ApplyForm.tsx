'use client';

import { useState, type FormEvent } from 'react';
import { ArrowRight, Check, CircleCheck, Lock, Repeat, TrendingUp } from 'lucide-react';
import { CONTACT } from '@/lib/site';

const TYPES = ['Angel investor', 'Founder or operator who invests', 'Family office', 'HNI / private investor', 'Fund or VC', 'Exploring my first investment'];
const CHEQUES = ['₹15–25 lakh', '₹25–50 lakh', '₹50 lakh – ₹1 crore', '₹1–5 crore', 'Over ₹5 crore'];
const ROUTES = [
  { v: 'Recurring payments', I: Repeat, d: 'Monthly payouts from an operating business' },
  { v: 'Equity deals', I: TrendingUp, d: 'Shares in a growing company' },
];

type State = 'idle' | 'sending' | 'done' | 'error';

async function submit(form: HTMLFormElement): Promise<boolean> {
  const res = await fetch('/api/syndicate', { method: 'POST', body: new FormData(form) }).catch(() => null);
  return !!res?.ok;
}

function useSubmit() {
  const [state, setState] = useState<State>('idle');
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('sending');
    setState((await submit(e.currentTarget)) ? 'done' : 'error');
  }
  return { state, onSubmit };
}

function Failed() {
  return <p className="pf-err" role="alert">That didn’t go through. Please try again, or write to <a href={`${CONTACT.emailHref}?subject=BYBO%20Syndicate`}>{CONTACT.email}</a>.</p>;
}

/** The investor application. Field names match /api/syndicate. */
export function ApplyForm() {
  const { state, onSubmit } = useSubmit();
  if (state === 'done') {
    return <div className="pf-done" role="status"><CircleCheck aria-hidden /><h3>Application received</h3><p>A person reads every application. If it’s a fit, we’ll call you before anything else happens. A confirmation is on its way to your inbox.</p></div>;
  }

  return (
    <form className="pf pf-c" onSubmit={onSubmit}>
      <input type="hidden" name="kind" value="investor" />
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="pf-hp" aria-hidden />
      <div className="pf-row">
        <label className="pf-f"><span>Full name</span><input name="name" required autoComplete="name" maxLength={120} placeholder="Your name" /></label>
        <label className="pf-f"><span>Email</span><input name="email" type="email" required autoComplete="email" maxLength={200} placeholder="you@company.com" /></label>
      </div>
      <div className="pf-row">
        <label className="pf-f"><span>Phone / WhatsApp</span><input name="phone" type="tel" autoComplete="tel" maxLength={30} placeholder="+91" /></label>
        <label className="pf-f"><span>City</span><input name="city" autoComplete="address-level2" maxLength={80} placeholder="Bengaluru" /></label>
      </div>
      <fieldset className="pf-chips"><legend>I am</legend>
        <div>{TYPES.map((t, i) => <label key={t}><input type="radio" name="type" value={t} required={i === 0} /><span>{t}</span></label>)}</div>
      </fieldset>
      <fieldset className="pf-chips"><legend>Investment range per deal</legend>
        <div>{CHEQUES.map((t, i) => <label key={t}><input type="radio" name="cheque" value={t} required={i === 0} /><span>{t}</span></label>)}</div>
      </fieldset>
      <fieldset className="pf-routes"><legend>Interested in</legend>
        <div>{ROUTES.map(({ v, I, d }) => (
          <label key={v}><input type="checkbox" name="interests" value={v} />
            <span className="pf-route"><I aria-hidden /><b>{v}</b><small>{d}</small><i className="pf-tick"><Check aria-hidden /></i></span>
          </label>
        ))}</div>
      </fieldset>
      <label className="pf-consent"><input type="checkbox" name="consent" value="yes" required />
        <span>I understand that investing in private businesses is high-risk, that returns are not guaranteed, and that BYBO Syndicate is not a fund.</span>
      </label>
      {state === 'error' && <Failed />}
      <button type="submit" className="pf-btn" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : <>Submit application <ArrowRight aria-hidden /></>}</button>
      <p className="pf-safe"><Lock aria-hidden />Your details are seen only by the BYBO Syndicate team. No fee to apply.</p>
    </form>
  );
}

/** A short form for founders who want their business listed. */
export function FounderForm() {
  const { state, onSubmit } = useSubmit();
  if (state === 'done') return <p className="pf-founder-done" role="status"><CircleCheck aria-hidden />Thank you. We review every business before it is listed and will write to you.</p>;

  return (
    <form className="pf pf-founder" onSubmit={onSubmit}>
      <input type="hidden" name="kind" value="founder" />
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="pf-hp" aria-hidden />
      <label className="pf-f"><span>Name</span><input name="name" required maxLength={120} autoComplete="name" /></label>
      <label className="pf-f"><span>Email</span><input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
      <label className="pf-f"><span>Business and website</span><input name="company" required maxLength={200} placeholder="What it does, and its link" /></label>
      <button type="submit" className="pf-btn pf-btn-line" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : <>Send <ArrowRight aria-hidden /></>}</button>
      {state === 'error' && <Failed />}
    </form>
  );
}
