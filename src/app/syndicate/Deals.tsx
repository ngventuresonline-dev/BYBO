'use client';

import { useState } from 'react';
import { Art } from './Art';
import { SectorIcon } from './SectorIcon';
import { DEALS, LABEL, type Kind } from './deals-data';

const TABS: Array<['all' | Kind, string]> = [['all', 'All'], ['recurring', 'Recurring payments'], ['equity', 'Equity deals']];

export function Deals() {
  const [tab, setTab] = useState<'all' | Kind>('all');
  const shown = DEALS.filter((d) => tab === 'all' || d.kind === tab);
  return (
    <>
      <div className="syn-tabs" role="group" aria-label="Filter by investment type">
        {TABS.map(([k, l]) => <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)}>{l}</button>)}
      </div>
      <div className="syn-deals">
        {shown.map((d) => (
          <article key={d.brand} className="syn-deal" data-kind={d.kind}>
            <div className="syn-deal-img">
              <Art name={d.art} />
              <span className="syn-tag">{LABEL[d.kind]}</span><span className="syn-sample">Sample</span>
            </div>
            <div className="syn-deal-head"><SectorIcon name={d.art} /><div><h3>{d.brand}</h3><p>{d.sector}, {d.city}</p></div></div>
            <dl>
              <div className="syn-deal-main"><dt>{d.main[0]}</dt><dd>{d.main[1]}</dd></div>
              <div><dt>Minimum investment</dt><dd>{d.min}</dd></div>
              <div><dt>Total round</dt><dd>{d.round}</dd></div>
              <div><dt>Use of funds</dt><dd>{d.use}</dd></div>
              <div><dt>{d.extra[0]}</dt><dd>{d.extra[1]}</dd></div>
            </dl>
            <a href="#apply" className="syn-btn syn-btn-line">Request access</a>
          </article>
        ))}
      </div>
    </>
  );
}
