'use client';

import { useEffect, useState } from 'react';

/** Example layouts only: placeholder companies, never real deals. */
const MEMOS = [
  { co: 'Company A', sector: 'Vertical AI', stage: 'Seed', tags: ['AI-native', 'Revenue'] },
  { co: 'Company B', sector: 'Proptech', stage: 'Pre-seed', tags: ['Tech-enabled', 'Pilot live'] },
  { co: 'Company C', sector: 'Models & infra', stage: 'Seed', tags: ['Frontier', 'Deep tech'] },
  { co: 'Company D', sector: 'Fintech rails', stage: 'Pre-seed', tags: ['AI-native', 'Users'] },
];

export function DealStack() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % MEMOS.length), 3200);
    return () => window.clearInterval(t);
  }, []);

  return (
    <div className="syn-stack" aria-label="Example deal memos, placeholder companies">
      <div className="syn-stack-note"><span className="syn-live" aria-hidden />New memo shared with members</div>
      {MEMOS.map((m, k) => {
        const pos = (k - i + MEMOS.length) % MEMOS.length;
        return (
          <article key={m.co} className="syn-stack-card" data-pos={pos} aria-hidden={pos !== 0}>
            <header><span>DEAL MEMO · EXAMPLE</span><span className="syn-stack-stage">{m.stage}</span></header>
            <h3>{m.co}</h3>
            <p className="syn-stack-sector">{m.sector}</p>
            <div className="syn-stack-tags">{m.tags.map((t) => <span key={t}>{t}</span>)}</div>
            <div className="syn-stack-fit">
              <span>Passed the filter</span>
              <div className="syn-stack-checks">{[0, 1, 2, 3, 4].map((c) => <i key={c} style={{ transitionDelay: `${300 + c * 140}ms` }} />)}</div>
              <b>5/5</b>
            </div>
            <footer><span>Memo · Risks · Round terms</span><span className="syn-stack-cta">Open →</span></footer>
          </article>
        );
      })}
    </div>
  );
}
