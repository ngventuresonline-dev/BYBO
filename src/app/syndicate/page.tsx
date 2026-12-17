import { CONTACT } from '@/lib/site';
import { SignalField } from './SignalField';
import { Reveal } from './Reveal';
import { ApplyForm, FounderForm } from './ApplyForm';
import { DealStack } from './DealStack';

const FACTS = [
  { v: '₹25L+', l: 'Minimum cheque per company. A serious pool, not a crowd' },
  { v: '1 page', l: 'Memo per deal: the product, the traction, the round, the risks' },
  { v: '5-point', l: 'Filter every company passes before you see it' },
  { v: '0', l: 'Obligation to invest. Every cheque is your call' },
];

const ORBIT_IN = ['AI agents', 'Vertical AI', 'Models & infra', 'Dev tools'];
const ORBIT_OUT = ['Proptech', 'Fintech rails', 'Health AI', 'Robotics', 'Climate & energy', 'Consumer AI'];

const SECTORS = ['AI agents', 'Vertical AI', 'Models & infra', 'Robotics', 'Fintech rails', 'Proptech', 'Climate & energy', 'Consumer AI', 'Deep tech', 'Dev tools', 'Health AI'];

const SHIFT = [
  { k: '01', t: 'AI-native companies', d: 'Built on models from day one. Small teams shipping products that used to need a hundred people.' },
  { k: '02', t: 'Tech-enabled businesses', d: 'Real-world businesses, from real estate to clinics to logistics, rebuilt with software and AI at the core.' },
  { k: '03', t: 'Frontier tech', d: 'Models, agents, infrastructure, robotics. The hard bets underneath the next decade.' },
];

const STEPS = [
  { k: '01', t: 'Apply', d: 'Tell us who you are, what you back and roughly how you invest. Two minutes.' },
  { k: '02', t: 'A short call', d: 'If it’s a fit, we talk once, so the deals you see match how you invest.' },
  { k: '03', t: 'Deal memos arrive', d: 'Vetted AI and tech companies, each with a one-page memo: what they do, traction, the round and the risks.' },
  { k: '04', t: 'You decide', d: 'Meet the founders at a private demo day. Every cheque is your own call, made directly with the company.' },
];

const FILTER = [
  'AI or technology is the product, not a slide in the deck',
  'Real users or real revenue, not just a waitlist',
  'Founders who know their market from the inside',
  'Something hard to copy: data, distribution or deep tech',
  'A round with clear terms and a clear use of money',
];

const FOR = [
  { t: 'Angel investors', d: 'Looking for better early AI deal flow than your inbox gives you.' },
  { t: 'Founders & operators', d: 'You’ve built something and now write cheques into the next wave.' },
  { t: 'Family offices & HNIs', d: 'Want measured exposure to AI companies, with the diligence notes in hand.' },
  { t: 'First-time angels', d: 'Senior professionals ready for a first ₹25 lakh+ cheque, with a pool to learn alongside.' },
];

const FAQ = [
  { q: 'Is this a fund?', a: 'No. BYBO Syndicate is a network. We share vetted companies with members; each investment is your own decision, made directly with the company on its own terms.' },
  { q: 'Do I have to invest in anything?', a: 'No. You see the deal memos and come to demo days. Nobody is obliged to back any company.' },
  { q: 'Who gets in?', a: 'Every application is reviewed. We look for investors who can move on early rounds and who will be useful to founders, not just a cheque.' },
  { q: 'Is there a minimum cheque?', a: 'Yes. The pool is for investors who write ₹25 lakh or more per company.' },
  { q: 'What does it cost?', a: 'Membership terms are shared with approved applicants, before anything is asked of you.' },
  { q: 'I’m a founder. Can I pitch?', a: 'The founder track opens next. Leave your details below and you’ll hear first.' },
];

export default function SyndicatePage() {
  return (
    <div className="syn-page">
      <header className="syn-bar">
        <a href="#top" className="syn-mark" aria-label="BYBO Syndicate home">
          <span className="syn-mark-dot" aria-hidden />BYBO <em>Syndicate</em>
        </a>
        <nav className="syn-nav" aria-label="Sections">
          <a href="#thesis">Thesis</a><a href="#value">Why join</a><a href="#how">How it works</a><a href="#filter">The filter</a><a href="#faq">FAQ</a>
        </nav>
        <a href="#apply" className="syn-btn syn-btn-sm">Apply</a>
      </header>

      <section className="syn-hero" id="top">
        <SignalField />
        <div className="syn-hero-in">
          <div className="syn-hero-copy">
          <p className="syn-eyebrow"><span className="syn-live" aria-hidden />Invite-only investor pool · Applications open</p>
          <h1>Back the companies building <em>India’s AI decade.</em></h1>
          <p className="syn-lede">A private pool of investors who see AI-native companies, tech-enabled businesses and frontier tech early, with curated deal flow and demo days where the founders pitch in the room.</p>
          <div className="syn-actions">
            <a href="#apply" className="syn-btn">Apply to join the pool <span aria-hidden>→</span></a>
            <a href="#how" className="syn-btn syn-btn-ghost">How it works</a>
          </div>
          </div>
          <DealStack />
        </div>
        <div className="syn-ticker" aria-label="Sectors we look at">
          <div className="syn-ticker-track">
            {[...SECTORS, ...SECTORS].map((s, i) => <span key={i} aria-hidden={i >= SECTORS.length}>{s}<i aria-hidden>✦</i></span>)}
          </div>
        </div>
      </section>

      <section className="syn-facts" aria-label="The pool in four facts">
        {FACTS.map((f, i) => (
          <Reveal key={f.v} className="syn-fact" delay={i * 90}>
            <strong>{f.v}</strong><span>{f.l}</span>
          </Reveal>
        ))}
      </section>

      <section className="syn-sec" id="thesis">
        <Reveal className="syn-head">
          <p className="syn-kicker">The thesis</p>
          <h2>Every decade has one shift. <em>This one is AI.</em></h2>
          <p className="syn-lede">The companies that define it are being built right now by small teams, and most of them never reach the decks you see. The pool exists to meet them early.</p>
        </Reveal>
        <div className="syn-shift">
          {SHIFT.map((s, i) => (
            <Reveal key={s.k} className="syn-shift-card" delay={i * 90}>
              <span className="syn-idx">{s.k}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
              <span className="syn-shift-glow" aria-hidden />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="syn-sec syn-vs-sec">
        <Reveal className="syn-head">
          <p className="syn-kicker">Why a pool</p>
          <h2>Your inbox sends you noise. <em>The pool sends you signal.</em></h2>
        </Reveal>
        <div className="syn-vs">
          <Reveal className="syn-vs-col syn-vs-noise">
            <p className="syn-vs-label">On your own</p>
            <ul className="syn-noise" aria-label="What deal flow looks like alone">
              <li><b>Fwd: Fwd: deck_final_v7.pdf</b><span>No traction, no terms</span></li>
              <li><b>&ldquo;The Uber of…&rdquo;</b><span>AI on a slide, not in the product</span></li>
              <li><b>Round closes tonight!!</b><span>Pressure, no diligence</span></li>
              <li><b>Cold DM: quick call?</b><span>Who vetted this?</span></li>
              <li><b>WhatsApp group forward</b><span>Fifth-hand, already oversubscribed</span></li>
            </ul>
          </Reveal>
          <Reveal className="syn-vs-col syn-vs-signal" delay={140}>
            <p className="syn-vs-label">In the pool</p>
            <ul className="syn-signal" aria-label="What deal flow looks like in the pool">
              <li><span className="syn-dot" />Screened against a 5-point filter<i>✓</i></li>
              <li><span className="syn-dot" />One-page memo with the risks listed<i>✓</i></li>
              <li><span className="syn-dot" />Round terms clear before you read further<i>✓</i></li>
              <li><span className="syn-dot" />Founders you meet in the room<i>✓</i></li>
              <li><span className="syn-dot" />Matched to your sectors and cheque size<i>✓</i></li>
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="syn-sec" id="value">
        <Reveal className="syn-head">
          <p className="syn-kicker">What members get</p>
          <h2>See the deals first. <em>Meet the founders in the room.</em></h2>
        </Reveal>
        <div className="syn-bento">
          <Reveal className="syn-tile syn-tile-wide">
            <h3>Early, not after the headlines</h3>
            <p>Most investors meet a company when it is already in the news. Members meet it while the round is still being built.</p>
            <div className="syn-timeline" aria-label="Where members see a company compared with most investors">
              <div className="syn-tl-track"><span className="syn-tl-fill" /></div>
              <ol>
                <li>Idea</li><li className="syn-tl-you">Pre-seed<em>Members see it here</em></li><li className="syn-tl-you">Seed</li><li>Series A</li><li className="syn-tl-them">Headlines<em>Most see it here</em></li>
              </ol>
            </div>
          </Reveal>
          <Reveal className="syn-tile" delay={80}>
            <h3>Curated, not crowded</h3>
            <p>Many companies come in. Few reach members.</p>
            <div className="syn-funnel" aria-hidden>
              {Array.from({ length: 18 }, (_, k) => <i key={k} style={{ '--k': k } as React.CSSProperties} />)}
              <span className="syn-funnel-gate" />
            </div>
          </Reveal>
          <Reveal className="syn-tile" delay={160}>
            <h3>Diligence on one page</h3>
            <p>Product, traction, round, risks. Read in five minutes.</p>
            <div className="syn-memo syn-memo-mini" aria-label="Example layout of a deal memo">
              <div className="syn-memo-top"><span>MEMO · EXAMPLE</span><span className="syn-memo-tag">Members only</span></div>
              <dl>
                <div><dt>Traction</dt><dd className="syn-memo-bar"><span /></dd></div>
                <div><dt>Round</dt><dd>Terms in memo</dd></div>
                <div><dt>Risks</dt><dd>Listed, plainly</dd></div>
              </dl>
              <span className="syn-memo-scan" aria-hidden />
            </div>
          </Reveal>
          <Reveal className="syn-tile" delay={80}>
            <h3>Founders in the room</h3>
            <p>Private demo days. Small rooms, real questions, no stage theatre.</p>
            <div className="syn-ticket" aria-label="Demo day pass">
              <div className="syn-ticket-l">
                <span className="syn-ticket-k">DEMO DAY</span>
                <strong>One room.<br />Founders building with AI.</strong>
                <span className="syn-ticket-s">Members hear first</span>
              </div>
              <div className="syn-ticket-r" aria-hidden><span>ADMIT</span><span>ONE</span></div>
            </div>
          </Reveal>
          <Reveal className="syn-tile" delay={160}>
            <h3>A pool of peers</h3>
            <p>Back alongside other serious investors, and compare notes before you commit.</p>
            <div className="syn-peers" aria-hidden>
              {Array.from({ length: 7 }, (_, k) => <i key={k} style={{ '--k': k } as React.CSSProperties} />)}
              <b />
            </div>
          </Reveal>
          <Reveal className="syn-tile" delay={240}>
            <h3>Deals sized to you</h3>
            <p>Tell us your sectors and cheque once. Memos match it.</p>
            <div className="syn-range" aria-hidden>
              <div className="syn-range-bar"><span /></div>
              <div className="syn-range-l"><span>₹25L</span><span>₹1Cr</span><span>₹5Cr+</span></div>
            </div>
          </Reveal>
          <Reveal className="syn-tile syn-tile-wide syn-tile-call" delay={120}>
            <div>
              <h3>Your call. Always.</h3>
              <p>No pooled money, no lock-in, no obligation. You back what you believe in, directly with the company, or you pass.</p>
            </div>
            <div className="syn-switch" aria-hidden><span>Pass</span><b><i /></b><span>Back</span></div>
          </Reveal>
        </div>
      </section>

      <section className="syn-sec" id="how">
        <Reveal className="syn-head">
          <p className="syn-kicker">How it works</p>
          <h2>Four steps. <em>You decide every one.</em></h2>
        </Reveal>
        <ol className="syn-steps">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.k} className="syn-step" delay={i * 110}>
              <span className="syn-step-k">{s.k}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="syn-sec syn-filter-sec" id="filter">
        <Reveal className="syn-head">
          <p className="syn-kicker">The filter</p>
          <h2>Most AI startups won’t make it. <em>Here’s what we look for.</em></h2>
        </Reveal>
        <ul className="syn-filter">
          {FILTER.map((f, i) => (
            <Reveal as="li" key={f} delay={i * 120}>
              <span className="syn-check" aria-hidden><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>{f}
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="syn-sec syn-orbit-sec">
        <div className="syn-orbit-grid">
          <Reveal className="syn-head">
            <p className="syn-kicker">Where we look</p>
            <h2>AI at the core. <em>Every sector it is rebuilding.</em></h2>
            <p className="syn-lede">AI-native products in the centre, and the industries technology is remaking around them, from proptech to health to money.</p>
          </Reveal>
          <div className="syn-orbit" aria-label={`Sectors: ${[...ORBIT_IN, ...ORBIT_OUT].join(', ')}`}>
            <div className="syn-orbit-core"><span>AI</span></div>
            <div className="syn-ring syn-ring-1">{ORBIT_IN.map((s, k) => <span key={s} style={{ '--a': `${(360 / ORBIT_IN.length) * k}deg` } as React.CSSProperties}><b>{s}</b></span>)}</div>
            <div className="syn-ring syn-ring-2">{ORBIT_OUT.map((s, k) => <span key={s} style={{ '--a': `${(360 / ORBIT_OUT.length) * k + 20}deg` } as React.CSSProperties}><b>{s}</b></span>)}</div>
          </div>
        </div>
      </section>

      <section className="syn-sec">
        <Reveal className="syn-head">
          <p className="syn-kicker">Who it’s for</p>
          <h2>People who back early, <em>and stay useful.</em></h2>
        </Reveal>
        <div className="syn-for">
          {FOR.map((f, i) => (
            <Reveal key={f.t} className="syn-for-card" delay={i * 80}>
              <h3>{f.t}</h3><p>{f.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="syn-sec syn-apply" id="apply">
        <div className="syn-apply-grid">
          <Reveal className="syn-head syn-apply-head">
            <p className="syn-kicker">Apply</p>
            <h2>Join the pool.</h2>
            <p className="syn-lede">For investors writing <strong>₹25 lakh or more</strong> per company. Applications are reviewed by a person; if it’s a fit, we’ll reach out for a short call.</p>
            <p className="syn-risk-inline">Early-stage investing is high-risk. You can lose all of the money you put in. Back only what you can afford to lose.</p>
          </Reveal>
          <Reveal className="syn-form-wrap" delay={100}><ApplyForm /></Reveal>
        </div>
      </section>

      <section className="syn-sec" id="faq">
        <Reveal className="syn-head"><p className="syn-kicker">FAQ</p><h2>Straight answers.</h2></Reveal>
        <div className="syn-faq">
          {FAQ.map((f) => (
            <details key={f.q}><summary>{f.q}<span aria-hidden>+</span></summary><p>{f.a}</p></details>
          ))}
        </div>
      </section>

      <section className="syn-sec syn-founders">
        <Reveal className="syn-founders-in">
          <div>
            <p className="syn-kicker">Founders</p>
            <h2>Building with AI? <em>The founder track opens next.</em></h2>
          </div>
          <FounderForm />
        </Reveal>
      </section>

      <footer className="syn-foot">
        <div className="syn-foot-in">
          <p className="syn-mark">BYBO <em>Syndicate</em></p>
          <p className="syn-disclaimer">BYBO Syndicate is a private network that introduces investors to companies. It is not a fund, does not manage money, and nothing on this site is an offer to sell or a solicitation to buy securities, or investment advice. Every investment is made directly between an investor and a company, at the investor’s own judgement and risk. Early-stage investing is high-risk and illiquid; you may lose all of the money you invest.</p>
          <p className="syn-foot-meta">A BYBO initiative by {CONTACT.parent}, {CONTACT.city} · <a href={CONTACT.emailHref}>{CONTACT.email}</a> · <a href="https://bybo.in">bybo.in</a></p>
        </div>
      </footer>
    </div>
  );
}
