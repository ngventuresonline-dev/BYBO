'use client';

import { useState } from 'react';
import { Lock, Search } from 'lucide-react';
import { DEALS, ON_REQUEST } from './deals-data';
import { SectorIcon } from './SectorIcon';

const RANKED = [...DEALS].sort((a, b) => b.sortLakh - a.sortLakh);
const KINDS = ['All', ...new Set(RANKED.map((d) => d.kind))];

/** The ranked list of businesses by monthly revenue, with search and a sector filter. */
export function Board() {
  const [q, setQ] = useState('');
  const [kind, setKind] = useState('All');
  const needle = q.trim().toLowerCase();
  const rows = RANKED.filter((d) =>
    (kind === 'All' || d.kind === kind) && (!needle || `${d.title} ${d.sector} ${d.short} ${d.earns}`.toLowerCase().includes(needle)));
  const filtering = needle !== '' || kind !== 'All';

  return (
    <div className="syn-rank">
      <div className="syn-rank-top">
        <h2>Businesses open to investors</h2>
        <label className="syn-rank-search"><Search aria-hidden /><span className="syn-sr">Search businesses</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search, e.g. AI or Bengaluru" />
        </label>
      </div>
      <div className="syn-rank-kinds" role="group" aria-label="Filter by type of business">
        {KINDS.map((k) => <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>{k}</button>)}
      </div>
      <div className="syn-rank-head" aria-hidden><span>Business</span><span>Earns from</span><span>Monthly revenue</span></div>
      <ol>
        {rows.map((d, i) => (
          <li key={d.title} style={{ animationDelay: `${200 + i * 120}ms` }}>
            <a href="#deals">
              <span className="syn-rank-biz"><SectorIcon name={d.art} /><span><b>{d.title}</b><small>{d.short}</small><em>Open to investors</em></span></span>
              <span className="syn-rank-earns">{d.earns}</span>
              <span className="syn-rank-rev">{d.monthly ? <><b>{d.monthly}</b><small>a month</small></> : <span className="syn-lock"><Lock aria-hidden />{ON_REQUEST}</span>}</span>
            </a>
          </li>
        ))}
      </ol>
      {filtering && rows.length === 0 && <p className="syn-rank-none">No business matches that yet. New businesses are added as they are reviewed.</p>}
      <p className="syn-rank-note">Revenue, names and terms are shared with approved investors. Applying is free and takes two minutes.</p>
      <a href="#apply" className="syn-btn syn-rank-cta">Apply to see revenue and terms</a>
    </div>
  );
}
