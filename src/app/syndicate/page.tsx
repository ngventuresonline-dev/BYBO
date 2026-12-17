import { BadgeCheck, FileCheck2, FileSearch, Handshake, IndianRupee, Landmark, PenLine, PhoneCall, Rocket, ShieldCheck, Split, Store, TrendingUp, UserRound, Users } from 'lucide-react';
import { CONTACT } from '@/lib/site';
import { Wordmark } from '@/components/Wordmark';
import { Art } from './Art';
import { SectorIcon } from './SectorIcon';
import { Deals } from './Deals';
import { DEALS, LABEL } from './deals-data';
import { ApplyForm, FounderForm } from './ApplyForm';

const FACTS = [
  { I: IndianRupee, v: '₹15 lakh', l: 'Lowest minimum investment' },
  { I: Split, v: 'Two routes', l: 'Recurring payments or equity' },
  { I: Handshake, v: 'Direct', l: 'You sign with the company itself' },
  { I: BadgeCheck, v: 'Reviewed', l: 'Every business is checked before listing' },
];

const ROUTES = [
  { t: 'Recurring payments', d: 'Fund an operating business and receive monthly payouts from it.', art: 'recurring' as const, rows: [['You receive', 'Monthly payouts'], ['Minimum', 'From ₹15 lakh'], ['Time frame', 'Fixed term, set in the agreement'], ['Main risk', 'Payouts can fall or stop']] },
  { t: 'Equity deals', d: 'Buy shares in a growing company and take part in its long-term value.', art: 'equity' as const, rows: [['You receive', 'Shares in the company'], ['Minimum', 'From ₹25 lakh'], ['Time frame', 'Long term, until an exit'], ['Main risk', 'Shares can lose all value']] },
];

const CHECKS = [
  { I: TrendingUp, t: 'Real customers or revenue', d: 'An operating business, not only a plan.' },
  { I: Users, t: 'Founders who know the market', d: 'Relevant experience and a clear role in the business.' },
  { I: ShieldCheck, t: 'Something hard to copy', d: 'Brand, distribution, data or technology.' },
  { I: FileCheck2, t: 'Clear terms', d: 'A defined round and a stated use for the money.' },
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
        <div className="syn-wrap syn-hero-grid">
          <div>
            <h1>Invest directly in growing <em>Indian businesses.</em></h1>
            <p>Reviewed opportunities in AI, technology and consumer brands. Choose recurring payments or equity.</p>
            <div className="syn-actions"><a href="#apply" className="syn-btn">Apply to invest</a><a href="#types" className="syn-btn syn-btn-line">Compare the two routes</a></div>
          </div>
          <div className="syn-board">
            <div className="syn-board-top"><h2>Opportunities</h2><span>Sample listings</span></div>
            <table>
              <thead><tr><th scope="col">Business</th><th scope="col">Offer</th><th scope="col">Minimum</th></tr></thead>
              <tbody>
                {DEALS.slice(0, 5).map((d, i) => (
                  <tr key={d.brand} style={{ animationDelay: `${250 + i * 110}ms` }}>
                    <th scope="row"><div><SectorIcon name={d.art} /><span>{d.brand}<small>{d.sector}</small></span></div></th>
                    <td><b data-kind={d.kind}>{d.kind === 'recurring' ? `${d.main[1]} / month` : `${d.main[1]} equity`}</b><small>{LABEL[d.kind]}</small></td>
                    <td>{d.min}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <a href="#deals">See full details of each listing</a>
          </div>
        </div>
      </section>
      <div className="syn-wrap"><dl className="syn-facts">{FACTS.map(({ I, v, l }) => <div key={v}><dt>{l}</dt><dd><span className="syn-ico"><I aria-hidden strokeWidth={1.9} /></span>{v}</dd></div>)}</dl></div>

      <section className="syn-sec syn-sec-first" id="deals">
        <div className="syn-wrap">
          <h2>Opportunities</h2>
          <p className="syn-sub">Sample listings showing how deals are presented. Figures are illustrative. Approved investors receive live deals.</p>
          <Deals />
        </div>
      </section>

      <section className="syn-sec syn-white" id="types">
        <div className="syn-wrap">
          <h2>Two ways to invest</h2>
          <div className="syn-routes">
            {ROUTES.map((r) => (
              <article key={r.t}>
                <div className="syn-route-img"><Art name={r.art} /></div>
                <div className="syn-route-copy"><h3>{r.t}</h3><p>{r.d}</p><dl>{r.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="syn-sec" id="checks">
        <div className="syn-wrap syn-checks">
          <div className="syn-checks-img"><Art name="checks" /></div>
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
          <p className="syn-sub">Example investor profiles.</p>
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

      <section className="syn-sec syn-violet">
        <div className="syn-wrap syn-apply">
          <div><Rocket aria-hidden strokeWidth={1.7} /><h2>Raising for your business?</h2><p className="syn-sub">Leave your details and we will contact you when business listings open.</p></div>
          <FounderForm />
        </div>
      </section>

      <footer className="syn-foot">
        <div className="syn-wrap">
          <p className="syn-mark"><Wordmark /><span>Syndicate</span></p>
          <p>BYBO Syndicate introduces investors to businesses. It is not a fund, does not hold or manage money, and does not give investment advice. Nothing on this site is an offer to sell or a solicitation to buy securities. Listings marked Sample are illustrative and are not available to invest in. Returns are not guaranteed.</p>
          <p>A BYBO initiative by {CONTACT.parent}, {CONTACT.city}. <a href={CONTACT.emailHref}>{CONTACT.email}</a></p>
        </div>
      </footer>
    </div>
  );
}
