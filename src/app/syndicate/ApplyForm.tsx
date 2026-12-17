'use client';

import { useState, type FormEvent } from 'react';
import { CONTACT } from '@/lib/site';

const TYPES = ['Angel investor', 'Founder or operator who invests', 'Family office', 'HNI / private investor', 'Fund or VC', 'Exploring my first investment'];
const CHEQUES = ['₹15–25 lakh', '₹25–50 lakh', '₹50 lakh – ₹1 crore', '₹1–5 crore', 'Over ₹5 crore'];
const INTERESTS = ['Recurring payments', 'Equity deals'];

type State = 'idle' | 'sending' | 'done' | 'error';

async function submit(form: HTMLFormElement): Promise<boolean> {
  const res = await fetch('/api/syndicate', { method: 'POST', body: new FormData(form) }).catch(() => null);
  return !!res?.ok;
}

function Failed() {
  return <p className="syn-form-err" role="alert">That didn’t go through. Please try again, or write to <a href={`${CONTACT.emailHref}?subject=BYBO%20Syndicate`}>{CONTACT.email}</a>.</p>;
}

export function ApplyForm() {
  const [state, setState] = useState<State>('idle');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('sending');
    setState((await submit(e.currentTarget)) ? 'done' : 'error');
  }

  if (state === 'done') {
    return <div className="syn-form" role="status"><h3>Application received</h3><p>We review every application and will call you if it fits. A confirmation is on its way to your inbox.</p></div>;
  }

  return (
    <form className="syn-form" onSubmit={onSubmit}>
      <input type="hidden" name="kind" value="investor" />
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="syn-hp" aria-hidden />
      <div className="syn-row">
        <label>Full name<input name="name" required autoComplete="name" maxLength={120} /></label>
        <label>Email<input name="email" type="email" required autoComplete="email" maxLength={200} /></label>
      </div>
      <div className="syn-row">
        <label>Phone / WhatsApp<input name="phone" type="tel" autoComplete="tel" maxLength={30} placeholder="+91" /></label>
        <label>City<input name="city" autoComplete="address-level2" maxLength={80} /></label>
      </div>
      <label>I am
        <select name="type" required defaultValue="">
          <option value="" disabled>Choose one</option>
          {TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label>Investment range per deal
        <select name="cheque" required defaultValue="">
          <option value="" disabled>Choose one</option>
          {CHEQUES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <fieldset>
        <legend>Interested in</legend>
        <div className="syn-opts">{INTERESTS.map((c) => <label key={c} className="syn-opt"><input type="checkbox" name="interests" value={c} />{c}</label>)}</div>
      </fieldset>
      <label className="syn-opt">
        <input type="checkbox" name="consent" value="yes" required />
        <span>I understand that investing in private businesses is high-risk, that returns are not guaranteed, and that BYBO Syndicate is not a fund.</span>
      </label>
      {state === 'error' && <Failed />}
      <button type="submit" className="syn-btn" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : 'Submit application'}
      </button>
    </form>
  );
}

export function FounderForm() {
  const [state, setState] = useState<State>('idle');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('sending');
    setState((await submit(e.currentTarget)) ? 'done' : 'error');
  }

  if (state === 'done') return <p role="status">Thank you. We will contact you when business listings open.</p>;

  return (
    <form className="syn-form" onSubmit={onSubmit}>
      <input type="hidden" name="kind" value="founder" />
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="syn-hp" aria-hidden />
      <label>Name<input name="name" required maxLength={120} autoComplete="name" /></label>
      <label>Email<input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
      <label>Business, in one line<input name="company" required maxLength={200} /></label>
      {state === 'error' && <Failed />}
      <button type="submit" className="syn-btn" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send details'}</button>
    </form>
  );
}
