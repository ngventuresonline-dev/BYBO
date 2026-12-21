'use client';

import { useState, type ReactNode } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, BadgeCheck, Coins, Info, Lock, Repeat, TrendingUp, Users } from 'lucide-react';
import { DEALS, ON_REQUEST, type Deal } from './deals-data';

const KINDS = ['All', ...DEALS.map((d) => d.kind)];

function Logo({ d, big }: { d: Deal; big?: boolean }) {
  return (
    <span className={`dc-ic${big ? ' dc-ic-lg' : ''}${d.logo ? '' : ' dc-ic-word'}`}>
      {d.logo ? <img src={d.logo} alt={`${d.brand} logo`} width={56} height={56} /> : <span role="img" aria-label={`${d.brand} logo`}>{d.mark}</span>}
    </span>
  );
}

/** The hero's deal room and the full listing below it. Picking a business in the room opens it in the listing. */
export function DealRoom({ intro }: { intro: ReactNode }) {
  const [kind, setKind] = useState('All');
  const [openId, setOpenId] = useState(DEALS[0].id);
  const rows = DEALS.filter((d) => kind === 'All' || d.kind === kind);
  const d = DEALS.find((x) => x.id === openId) ?? DEALS[0];

  return (
    <>
      <div className="dc-hero dc-wrap">
        {intro}
        <div className="dc-room" id="room">
          <div className="dc-room-head">
            <span><i className="dc-dot" />Deal room</span>
            <span className="dc-count">{DEALS.length} open</span>
          </div>
          <div className="dc-tabs" role="group" aria-label="Filter by type of business">
            {KINDS.map((k) => <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>{k}</button>)}
          </div>
          <ol>
            {rows.map((b, i) => {
              const open = b.id === openId;
              return (
                <li key={b.id} className={open ? 'is-open' : ''} style={{ animationDelay: `${200 + i * 110}ms` }}>
                  <button type="button" className="dc-row" aria-expanded={open} onClick={() => setOpenId(b.id)}>
                    <Logo d={b} />
                    <span className="dc-biz"><b>{b.brand}<i>{b.title}</i>{b.stage && <em className="dc-stage">Concept</em>}</b><small>{b.meta}</small></span>
                    {b.revenue ? <span className="dc-lock dc-lock-open">{b.revenue}</span> : <span className="dc-lock"><Lock aria-hidden />{ON_REQUEST}</span>}
                  </button>
                  {open && (
                    <div className="dc-more">
                      <span className="dc-chips">{b.uses.slice(0, 3).map((u) => <em key={u.t}>{u.t}</em>)}</span>
                      <a href="#listing">See the full listing <ArrowDown aria-hidden /></a>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
          <a href="#apply" className="dc-room-foot"><Lock aria-hidden />Apply to see revenue and terms <ArrowRight aria-hidden /></a>
        </div>
      </div>

      <section className="dc-sec dc-wrap" id="listing" aria-live="polite">
        <div className="dc-sec-head">
          <p className="dc-eyebrow">Listing</p>
          <h2>{d.brand} <span className="dc-cat">{d.title}</span></h2>
          <div className="dc-switch" role="group" aria-label="Choose a business">
            {DEALS.map((b) => <button key={b.id} type="button" aria-pressed={b.id === openId} onClick={() => setOpenId(b.id)}>{b.logo ? <img src={b.logo} alt="" width={20} height={20} /> : <span className="dc-switch-word" aria-hidden>{b.mark?.[0]}</span>}{b.brand}</button>)}
          </div>
        </div>
        <div className="dc-bento" key={d.id}>
          <div className="dc-tile dc-t-about">
            <Logo d={d} big />
            <p>{d.meta}</p>
            <span className="dc-tags">
              <em>{d.sector}</em>
              <em><a href={`https://${d.site}`} target="_blank" rel="noopener noreferrer">{d.site}<ArrowUpRight aria-hidden /></a></em>
              <em className="dc-green"><BadgeCheck aria-hidden />Reviewed</em>
              <em className="dc-green"><i className="dc-dot" />Open to investors</em>
            </span>
            {d.stage && <p className="dc-note dc-note-stage"><Info aria-hidden />{d.stage}</p>}
            {d.note && <p className="dc-note"><Info aria-hidden />{d.note}</p>}
          </div>
          <div className="dc-tile dc-t-rev">
            <p className="dc-label">Monthly revenue</p>
            {d.revenue ? (
              <>
                <span className="dc-vault"><TrendingUp aria-hidden /></span>
                <b>{d.revenue}</b>
                <small className="dc-rev-note">Not earning yet. Founders and terms after approval.</small>
              </>
            ) : (
              <>
                <span className="dc-vault"><Lock aria-hidden /></span>
                <b>{ON_REQUEST}</b>
                <a href="#apply">Apply to see it <ArrowRight aria-hidden /></a>
              </>
            )}
          </div>
          <div className="dc-tile dc-t-uses">
            <p className="dc-label"><Users aria-hidden />{d.stage ? 'Where it is meant to work' : 'Who uses it today'}</p>
            <ul>{d.uses.map(({ t, I }) => <li key={t}><I aria-hidden />{t}</li>)}</ul>
          </div>
          <div className="dc-tile dc-t-earn">
            <p className="dc-label"><Coins aria-hidden />How it earns</p>
            <b>{d.model}</b>
            <p className="dc-label dc-mt"><Users aria-hidden />{d.stage ? 'Built for' : 'Customers'}</p>
            <span>{d.customers}</span>
          </div>
          <div className="dc-tile dc-t-routes">
            <p className="dc-label">Investment routes</p>
            <div>{!d.equityOnly && <span><Repeat aria-hidden /><b>Recurring payments</b><small>Monthly payouts</small></span>}<span><TrendingUp aria-hidden /><b>Equity</b><small>{d.equityOnly ? 'Equity only, shares in the company' : 'Shares in the company'}</small></span></div>
          </div>
          <div className="dc-tile dc-t-min"><p className="dc-label">Minimum</p><b className="dc-num">₹15,00,000</b></div>
        </div>
      </section>
    </>
  );
}
