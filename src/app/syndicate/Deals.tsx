import { Art } from './Art';
import { DEALS } from './deals-data';
import { SectorIcon } from './SectorIcon';

export function Deals() {
  return (
    <div className="syn-deals">
      {DEALS.map((d) => (
        <article key={d.title} className="syn-deal">
          <div className="syn-deal-img"><Art name={d.art} /></div>
          <div className="syn-deal-head"><SectorIcon name={d.art} /><div><h3>{d.title}</h3><p>{d.sector}</p></div></div>
          <p className="syn-deal-about">{d.about}</p>
          <dl>
            <div><dt>Customers</dt><dd>{d.customers}</dd></div>
            <div><dt>How it earns</dt><dd>{d.model}</dd></div>
            <div><dt>Revenue and terms</dt><dd>Shared with approved investors</dd></div>
            {d.related && <div><dt>Disclosure</dt><dd>{d.related}</dd></div>}
          </dl>
          <a href="#apply" className="syn-btn syn-btn-line">Request the full profile</a>
        </article>
      ))}
    </div>
  );
}
