import { ArrowRight, BadgeCheck, ChevronDown, Handshake, IndianRupee, Repeat, ShieldCheck, Split, Store, TrendingUp } from 'lucide-react';
import { CONTACT } from '@/lib/site';
import { Wordmark } from '@/components/Wordmark';
import { DealRoom } from './DealRoom';
import { ApplyForm, FounderForm } from './ApplyForm';
import { Network } from './Network';

const ROUTES = [
  { I: Repeat, t: 'Recurring payments', d: 'Fund an operating business and receive monthly payouts from it.', rows: [['You receive', 'Monthly payouts'], ['Minimum', 'From ₹15 lakh'], ['Time frame', 'Fixed term, set in the agreement'], ['Main risk', 'Payouts can fall or stop']] },
  { I: TrendingUp, t: 'Equity', d: 'Buy shares in a growing company and take part in its long-term value.', rows: [['You receive', 'Shares in the company'], ['Minimum', 'From ₹15 lakh'], ['Time frame', 'Long term, until an exit'], ['Main risk', 'Shares can lose all value']] },
];

const STEPS = [
  { t: 'Apply', d: 'Two minutes, no fee' },
  { t: 'Verification call', d: 'We understand what you want to back' },
  { t: 'See every listing', d: 'Revenue, terms and risks' },
  { t: 'Invest directly', d: 'Meet the founders, sign with the company' },
];

const FAQ = [
  { q: 'Is this a fund?', a: 'No. BYBO Syndicate introduces investors to businesses. You invest directly with the company, on terms you agree with them.' },
  { q: 'Are monthly payouts guaranteed?', a: 'No. Payouts depend on how the business performs and on the signed agreement. They can be lower than expected, or stop.' },
  { q: 'What is the minimum investment?', a: 'Each deal sets its own minimum. None starts below ₹15 lakh.' },
  { q: 'Does it cost anything to apply?', a: 'No. Any membership terms are shared before you commit to anything.' },
];

function Intro() {
  return (
    <div className="dc-copy">
      <p className="dc-eyebrow"><BadgeCheck aria-hidden />Reviewed businesses · India</p>
      <h1>Where Indian investors meet <span>new-age businesses</span>.</h1>
      <p className="dc-lede">Indian businesses in AI, proptech, robotics and digital services, open to investors. Get approved once, then see revenue, founders and terms for every listing.</p>
      <div className="dc-ctas"><a href="#apply" className="dc-btn">Apply to invest <ArrowRight aria-hidden /></a></div>
      <ul className="dc-stats">
        <li><IndianRupee aria-hidden /><b>₹15 lakh</b><span>minimum</span></li>
        <li><Split aria-hidden /><b>2 routes</b><span>recurring or equity</span></li>
        <li><Handshake aria-hidden /><b>Direct</b><span>sign with the company</span></li>
      </ul>
    </div>
  );
}

export default function SyndicatePage() {
  return (
    <div className="dc">
      <div className="dc-top" id="top">
        <Network />
        <header className="dc-bar">
          <div className="dc-wrap">
            <a href="#top" className="dc-mark" aria-label="BYBO Syndicate"><Wordmark /><span>Syndicate</span></a>
            <nav aria-label="Sections"><a href="#room">Deal room</a><a href="#routes">How it works</a><a href="#faq">FAQ</a><a href="#founders" className="dc-nav-quiet">List your business</a></nav>
            <a href="#apply" className="dc-btn dc-btn-sm">Apply to invest</a>
          </div>
        </header>
        <DealRoom intro={<Intro />} />
      </div>

      <section className="dc-sec dc-wrap" id="routes">
        <div className="dc-sec-head"><p className="dc-eyebrow">How it works</p><h2>Two ways to invest. You sign with the company.</h2></div>
        <div className="dc-routes">
          {ROUTES.map(({ I, t, d, rows }) => (
            <article key={t} className="dc-tile">
              <span className="dc-route-ic"><I aria-hidden /></span>
              <h3>{t}</h3>
              <p>{d}</p>
              <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            </article>
          ))}
        </div>
      </section>

      <section className="dc-sec dc-wrap dc-apply" id="apply">
        <div className="dc-apply-copy">
          <p className="dc-eyebrow">Apply to invest</p>
          <h2>Get access to the deal room.</h2>
          <ol className="dc-steps">{STEPS.map((s) => <li key={s.t}><span>{s.t}</span><small>{s.d}</small></li>)}</ol>
          <p className="dc-risk"><ShieldCheck aria-hidden />Investing in private businesses is high-risk. You can lose some or all of your money. Returns are never guaranteed.</p>
        </div>
        <div className="dc-form"><ApplyForm /></div>
      </section>

      <section className="dc-sec dc-wrap" id="faq">
        <div className="dc-sec-head"><p className="dc-eyebrow">Questions</p><h2>Before you apply</h2></div>
        <div className="dc-faq">
          {FAQ.map((f) => <details key={f.q}><summary>{f.q}<ChevronDown aria-hidden /></summary><p>{f.a}</p></details>)}
        </div>
      </section>

      <section className="dc-wrap dc-founders" id="founders">
        <details>
          <summary>
            <span className="dc-founders-ic"><Store aria-hidden /></span>
            <span><b>Run a business with paying customers?</b><small>Ask to list it on BYBO Syndicate. We review every business before it is listed.</small></span>
            <span className="dc-founders-cta">List your business <ChevronDown aria-hidden /></span>
          </summary>
          <FounderForm />
        </details>
      </section>

      <footer className="dc-foot">
        <div className="dc-wrap">
          <Wordmark tone="mono" />
          <p>BYBO Syndicate introduces investors to businesses. It is not a fund, and nothing on this page is an offer of securities. Investing in private businesses is high-risk.</p>
          <a href={`${CONTACT.emailHref}?subject=BYBO%20Syndicate`}>{CONTACT.email}</a>
        </div>
      </footer>
    </div>
  );
}
