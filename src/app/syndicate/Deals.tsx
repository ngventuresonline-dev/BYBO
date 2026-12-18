import { BadgeCheck, Check, FileText, Lock } from 'lucide-react';
import { DEALS, ON_REQUEST } from './deals-data';
import { SectorIcon } from './SectorIcon';

export function Deals() {
  return (
    <div className="syn-deals">
      {DEALS.map((d) => (
        <article key={d.title} className="syn-deal">
          <div className="syn-deal-head"><SectorIcon name={d.art} /><div><h3>{d.title}</h3><p>{d.sector}</p></div><span className="syn-deal-status">Open to investors</span></div>
          <p className="syn-deal-about">{d.about}</p>
          <h4 className="syn-deal-uses-h">What customers use it for</h4>
          <ul className="syn-deal-uses">{d.uses.map((u) => <li key={u}><Check aria-hidden />{u}</li>)}</ul>
          <dl className="syn-deal-rev">
            <div><dt>Monthly revenue</dt><dd>{d.monthly ? <>{d.monthly}<span> a month</span></> : <span className="syn-lock"><Lock aria-hidden />{ON_REQUEST}</span>}</dd>{d.period && <small>Average, {d.period}</small>}</div>
            {d.yearly && <div><dt>Last 12 months</dt><dd>{d.yearly}</dd></div>}
          </dl>
          {d.monthly && (
            <p className="syn-deal-src" data-checked={d.checked ? '' : undefined}>
              {d.checked ? <BadgeCheck aria-hidden /> : <FileText aria-hidden />}
              {d.checked ? `Checked by BYBO against ${d.checked}` : 'Reported by the business'}
            </p>
          )}
          <dl>
            <div><dt>Customers</dt><dd>{d.customers}</dd></div>
            <div><dt>How it earns</dt><dd>{d.model}</dd></div>
            {d.note && <div><dt>Good to know</dt><dd>{d.note}</dd></div>}
            <div><dt>Name, accounts and terms</dt><dd>Shared with approved investors</dd></div>
          </dl>
          <a href="#apply" className="syn-btn syn-btn-line">Request the full profile</a>
        </article>
      ))}
    </div>
  );
}
