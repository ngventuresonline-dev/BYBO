'use client';

import { useState, type FormEvent } from 'react';
import { CONTACT } from '@/lib/site';

const TYPES = ['Angel investor', 'Founder or operator who invests', 'Family office', 'HNI / private investor', 'Fund or VC', 'Exploring my first investment'];
const CHEQUES = ['₹25–50 lakh', '₹50 lakh – ₹1 crore', '₹1–5 crore', 'Over ₹5 crore'];
const INTERESTS = ['AI agents & apps', 'Vertical AI', 'Models & infra', 'Robotics & hardware', 'Fintech', 'Proptech & real estate tech', 'Climate & energy', 'Consumer tech', 'Deep tech'];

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
    return (
      <div className="syn-form syn-done" role="status">
        <span className="syn-done-ring" aria-hidden><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
        <h3>Application received.</h3>
        <p>A person reads every one. If it’s a fit, we’ll reach out for a short call. A copy is on its way to your inbox.</p>
      </div>
    );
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
      <fieldset>
        <legend>Typical cheque per company <small>(from ₹25 lakh)</small></legend>
        <div className="syn-pills">
          {CHEQUES.map((c) => <label key={c} className="syn-pill"><input type="radio" name="cheque" value={c} required /><span>{c}</span></label>)}
        </div>
      </fieldset>
      <fieldset>
        <legend>What you want to see <small>(pick any)</small></legend>
        <div className="syn-pills">
          {INTERESTS.map((c) => <label key={c} className="syn-pill"><input type="checkbox" name="interests" value={c} /><span>{c}</span></label>)}
        </div>
      </fieldset>
      <label>LinkedIn or website<input name="link" type="url" inputMode="url" maxLength={200} placeholder="https://" /></label>
      <label>Anything we should know? <small>(optional)</small><textarea name="note" rows={3} maxLength={1500} placeholder="Companies you’ve backed, sectors you know, how you like to help founders." /></label>
      <label className="syn-consent">
        <input type="checkbox" name="consent" value="yes" required />
        <span>I understand early-stage investing is high-risk, and that BYBO Syndicate is a network, not a fund or an offer of securities.</span>
      </label>
      {state === 'error' && <Failed />}
      <button type="submit" className="syn-btn syn-btn-full" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : <>Submit application <span aria-hidden>→</span></>}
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

  if (state === 'done') return <p className="syn-founder-done" role="status">You’re on the list. Founders hear first when the track opens.</p>;

  return (
    <form className="syn-founder-form" onSubmit={onSubmit}>
      <input type="hidden" name="kind" value="founder" />
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="syn-hp" aria-hidden />
      <input name="name" required placeholder="Your name" aria-label="Your name" maxLength={120} autoComplete="name" />
      <input name="email" type="email" required placeholder="Email" aria-label="Email" maxLength={200} autoComplete="email" />
      <input name="company" required placeholder="Company, in one line" aria-label="Company, in one line" maxLength={200} />
      {state === 'error' && <Failed />}
      <button type="submit" className="syn-btn" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Notify me'}</button>
    </form>
  );
}
