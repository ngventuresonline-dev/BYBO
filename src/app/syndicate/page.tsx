import { BadgeCheck, FileCheck2, FileSearch, Handshake, IndianRupee, Landmark, PenLine, PhoneCall, Rocket, ShieldCheck, Split, Store, TrendingUp, UserRound, Users } from 'lucide-react';
import { BatteryCharging, BrainCircuit, Cpu, GraduationCap, HeartPulse, KeyRound, Satellite, ShoppingBag, Sprout, Truck, WalletCards, Workflow } from 'lucide-react';
import { BellRing, CircleCheck, LockOpen, Phone } from 'lucide-react';
import { CONTACT } from '@/lib/site';
import { Wordmark } from '@/components/Wordmark';
import { Board } from './Board';
import { Deals } from './Deals';
import { ApplyForm, FounderForm } from './ApplyForm';

const FACTS = [
  { I: IndianRupee, v: '₹15 lakh', l: 'Lowest minimum investment' },
  { I: Split, v: 'Two routes', l: 'Recurring payments or equity' },
  { I: Handshake, v: 'Direct', l: 'You sign with the company itself' },
  { I: BadgeCheck, v: 'Reviewed', l: 'Every business is checked before listing' },
];

const ROUTES = [
  { t: 'Recurring payments', d: 'Fund an operating business and receive monthly payouts from it.', rows: [['You receive', 'Monthly payouts'], ['Minimum', 'From ₹15 lakh'], ['Time frame', 'Fixed term, set in the agreement'], ['Main risk', 'Payouts can fall or stop']] },
  { t: 'Equity deals', d: 'Buy shares in a growing company and take part in its long-term value.', rows: [['You receive', 'Shares in the company'], ['Minimum', 'From ₹25 lakh'], ['Time frame', 'Long term, until an exit'], ['Main risk', 'Shares can lose all value']] },
];

const CHECKS = [
  { I: TrendingUp, t: 'Real customers or revenue', d: 'An operating business, not only a plan.' },
  { I: Users, t: 'Founders who know the market', d: 'Relevant experience and a clear role in the business.' },
  { I: ShieldCheck, t: 'Something hard to copy', d: 'Brand, distribution, data or technology.' },
  { I: FileCheck2, t: 'Clear terms', d: 'A defined round and a stated use for the money.' },
];

const INDUSTRIES = [
  { I: Workflow, t: 'AI agents and automation', d: 'Voice agents, support bots, back-office automation' },
  { I: BrainCircuit, t: 'Vertical AI software', d: 'AI built for one trade: clinics, law, real estate' },
  { I: WalletCards, t: 'Fintech', d: 'Payments, lending and accounting for small businesses' },
  { I: KeyRound, t: 'Proptech', d: 'Renting, managing and financing property' },
  { I: HeartPulse, t: 'Healthtech', d: 'Clinics, diagnostics and care at home' },
  { I: BatteryCharging, t: 'Climate and electric vehicles', d: 'Charging, battery swapping and clean energy' },
  { I: ShoppingBag, t: 'Online-first brands', d: 'Food, beauty and lifestyle brands sold direct' },
  { I: Truck, t: 'Quick commerce and logistics', d: 'Fast delivery, warehousing and fleet software' },
  { I: Sprout, t: 'Agritech', d: 'Farm inputs, supply chains and farm finance' },
  { I: GraduationCap, t: 'Edtech and skilling', d: 'Job-ready courses and AI tutors' },
  { I: Satellite, t: 'Spacetech and drones', d: 'Satellite data, drone services and mapping' },
  { I: Cpu, t: 'Robotics and deep tech', d: 'Robots, chips and factory automation' },
];

const APPLY_GETS = [
  { I: LockOpen, t: 'The revenue, name and terms of every listed business' },
  { I: Phone, t: 'A call to understand what you want to back' },
  { I: BellRing, t: 'New businesses as soon as they are listed' },
  { I: CircleCheck, t: 'No fee to apply and no obligation to invest' },
];

const STEPS = [
  { I: PenLine, t: 'Apply', d: 'Share your details and investment range.' },
  { I: PhoneCall, t: 'Verification call', d: 'We confirm your profile and what you want to see.' },
  { I: FileSearch, t: 'Review deals', d: 'Receive the business details, terms and risks.' },
  { I: Handshake, t: 'Invest directly', d: 'Meet the founders and sign with the company.' },
];

/** Profile types, not people. Replace with real members who have agreed to be listed. */
const INVESTORS = [
  { I: UserRound, t: 'Angel investor', c: 'Bengaluru', r: '₹25 lakh to ₹1 crore', i: 'AI software, fintech' },
  { I: Landmark, t: 'Family office', c: 'Mumbai', r: '₹1 crore to ₹5 crore', i: 'Proptech, retail' },
  { I: Store, t: 'Business owner', c: 'Hyderabad', r: '₹15 lakh to ₹50 lakh', i: 'Food & beverage, health' },
];

const FAQ = [
  { q: 'Is this a fund?', a: 'No. We introduce investors to businesses. You invest directly with the company, on terms you agree with them.' },
  { q: 'Are monthly payouts guaranteed?', a: 'No. Payouts depend on how the business performs and on the signed agreement. They can be lower than stated, or stop.' },
  { q: 'What is the minimum investment?', a: 'Each deal sets its own minimum. The range starts at ₹15 lakh for recurring payments and ₹25 lakh for equity.' },
  { q: 'Does it cost anything to apply?', a: 'No. Any membership terms are shared before you commit to anything.' },
];

export default function SyndicatePage() {
  return (
    <div className="syn-page">
      <header className="syn-bar">
        <div className="syn-wrap">
          <a href="#top" className="syn-mark" aria-label="BYBO Syndicate"><Wordmark /><span>Syndicate</span></a>
          <nav aria-label="Sections"><a href="#deals">Opportunities</a><a href="#types">Investment types</a><a href="#how">How it works</a><a href="#faq">FAQ</a></nav>
          <a href="#apply" className="syn-btn">Apply to invest</a>
        </div>
      </header>

      <section className="syn-hero" id="top">
        <div className="syn-wrap">
          <p className="syn-hero-tag"><BadgeCheck aria-hidden strokeWidth={1.9} />BYBO Syndicate</p>
          <h1>Invest in Indian businesses with <em>real revenue.</em></h1>
          <p className="syn-hero-lede">Apply once to see each business’s revenue, name and terms. Then invest directly, from ₹15 lakh.</p>
          <div className="syn-actions"><a href="#apply" className="syn-btn">Apply to invest</a><a href="#list" className="syn-btn syn-btn-line">+ List your business</a></div>
          <p className="syn-hero-links"><a href="#how">How it works</a><span aria-hidden>·</span><a href="#types">Ways to invest</a><span aria-hidden>·</span><a href="#faq">Questions</a></p>
          <Board />
        </div>
      </section>
      <div className="syn-wrap"><dl className="syn-facts">{FACTS.map(({ I, v, l }) => <div key={v}><dt>{l}</dt><dd><span className="syn-ico"><I aria-hidden strokeWidth={1.9} /></span>{v}</dd></div>)}</dl></div>

      <section className="syn-sec syn-sec-first" id="deals">
        <div className="syn-wrap">
          <h2>Business profiles</h2>
          <p className="syn-sub">Real businesses, shown without their names. Apply to see revenue, the name and the terms.</p>
          <Deals />
        </div>
      </section>

      <section className="syn-sec syn-white" id="industries">
        <div className="syn-wrap">
          <h2>New-age industries we list</h2>
          <p className="syn-sub">Businesses built on AI and technology, and the kinds of startups in each.</p>
          <ul className="syn-inds">{INDUSTRIES.map(({ I, t, d }) => <li key={t}><span className="syn-ico"><I aria-hidden strokeWidth={1.9} /></span><div><h3>{t}</h3><p>{d}</p></div></li>)}</ul>
        </div>
      </section>

      <section className="syn-sec" id="types">
        <div className="syn-wrap">
          <h2>Two ways to invest</h2>
          <div className="syn-routes">
            {ROUTES.map((r) => (
              <article key={r.t}>
                <div className="syn-route-copy"><h3>{r.t}</h3><p>{r.d}</p><dl>{r.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="syn-sec syn-white" id="checks">
        <div className="syn-wrap syn-checks">
          <div>
            <h2>What we check before a business is listed</h2>
            <ul>{CHECKS.map(({ I, t, d }) => <li key={t}><I aria-hidden /><div><h3>{t}</h3><p>{d}</p></div></li>)}</ul>
          </div>
        </div>
      </section>

      <section className="syn-sec syn-ink" id="how">
        <div className="syn-wrap">
          <h2>How it works</h2>
          <ol className="syn-steps">{STEPS.map(({ I, ...s }, i) => <li key={s.t}><div className="syn-step-top"><span>{i + 1}</span><I aria-hidden strokeWidth={1.7} /></div><h3>{s.t}</h3><p>{s.d}</p></li>)}</ol>
        </div>
      </section>

      <section className="syn-sec syn-white">
        <div className="syn-wrap">
          <h2>Who the network is for</h2>
          <p className="syn-sub">The investors who apply most often.</p>
          <div className="syn-investors">
            {INVESTORS.map(({ I, ...v }) => (
              <article key={v.t}>
                <div className="syn-inv-head"><I aria-hidden /><div><h3>{v.t}</h3><p>{v.c}</p></div></div>
                <dl><div><dt>Investment range</dt><dd>{v.r}</dd></div><div><dt>Interests</dt><dd>{v.i}</dd></div></dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="syn-sec" id="apply">
        <div className="syn-wrap syn-apply">
          <div className="syn-apply-side">
            <h2>Apply to invest</h2>
            <p className="syn-sub">A person reviews every application. If it fits, we call you.</p>
            <ul className="syn-apply-gets">
              {APPLY_GETS.map(({ I, t }) => <li key={t}><span><I aria-hidden strokeWidth={1.9} /></span>{t}</li>)}
            </ul>
            <p className="syn-risk">Investing in private businesses is high-risk. You can lose all of the money you invest.</p>
          </div>
          <ApplyForm />
        </div>
      </section>

      <section className="syn-sec syn-white" id="faq">
        <div className="syn-wrap syn-faq">
          <h2>Questions</h2>
          <div>{FAQ.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
        </div>
      </section>

      <section className="syn-sec syn-violet" id="list">
        <div className="syn-wrap syn-apply">
          <div><Rocket aria-hidden strokeWidth={1.7} /><h2>List your business</h2><p className="syn-sub">Show investors your revenue without showing your name. Leave your details and we will call you.</p></div>
          <FounderForm />
        </div>
      </section>

      <a href="#apply" className="syn-sticky">Apply to invest: free, two minutes</a>

      <footer className="syn-foot">
        <div className="syn-wrap">
          <p className="syn-mark"><Wordmark /><span>Syndicate</span></p>
          <p>BYBO Syndicate introduces investors to businesses. It is not a fund, does not hold or manage money, and does not give investment advice. Nothing on this site is an offer to sell or a solicitation to buy securities. Returns are not guaranteed.</p>
          <p>A BYBO initiative by {CONTACT.parent}, {CONTACT.city}. <a href={CONTACT.emailHref}>{CONTACT.email}</a></p>
        </div>
      </footer>
    </div>
  );
}
