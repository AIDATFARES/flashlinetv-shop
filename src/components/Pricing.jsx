'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { pricingConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { activeDurations, formatMoney, getDiscount, getPrice, planFeatures, savingsVsShortest } from '@/lib/pricing';
import { facts } from '@/config/site';
import { whatsappUrl } from '@/lib/whatsapp';

const screensLabel = (n) => `${n} screen${n > 1 ? 's' : ''}`;
const audience = { 1: 'Just me', 2: 'Couple', 3: 'Household' };

/**
 * Accessible segmented control (radiogroup, arrow keys move the choice).
 * @param {{ label: string, options: {value: any, label: string, sub?: string}[], value: any, onChange: Function, name: string }} props
 */
export function Segmented({ label, options, value, onChange, name }) {
  const idx = options.findIndex((o) => o.value === value);
  const refs = useRef([]);
  const onKey = (e) => {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
    const next = (idx + dir + options.length) % options.length;
    onChange(options[next].value);
    refs.current[next]?.focus();
  };
  return (
    <div className="seg" role="radiogroup" aria-label={label} onKeyDown={onKey} style={{ '--index': idx, '--count': options.length }} data-name={name}>
      <span className="seg__thumb" aria-hidden="true" />
      {options.map((o, i) => (
        <button
          key={String(o.value)}
          ref={(el) => (refs.current[i] = el)}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          tabIndex={value === o.value ? 0 : -1}
          onClick={() => onChange(o.value)}
        >
          <span className="seg__label">{o.label}</span>
          {o.sub && <span className="seg__sub">{o.sub}</span>}
        </button>
      ))}
    </div>
  );
}

function useUrlSync(enabled, devices, setDevices, duration, setDuration) {
  useEffect(() => {
    if (!enabled) return;
    const p = new URLSearchParams(window.location.search);
    const d = Number(p.get('devices'));
    const plan = p.get('plan');
    if (pricingConfig.deviceOptions.includes(d)) setDevices(d);
    if (plan && activeDurations().some((x) => x.id === plan)) setDuration?.(plan);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);
  useEffect(() => {
    if (!enabled) return;
    const url = new URL(window.location.href);
    url.searchParams.set('devices', String(devices));
    if (duration) url.searchParams.set('plan', duration);
    window.history.replaceState(null, '', url);
  }, [enabled, devices, duration]);
}

/**
 * Plan builder: choose screens and length, get one live summary card with the
 * total, the monthly equivalent and a WhatsApp button that carries the
 * exact selection and price.
 */
export function PlanFinder({ syncUrl = false, headingLevel: H = 'h3' }) {
  const durations = activeDurations();
  const highlighted = pricingConfig.highlightedDuration;
  const [devices, setDevices] = useState(pricingConfig.defaultDevices);
  const [durationId, setDurationId] = useState(durations.some((d) => d.id === highlighted) ? highlighted : durations[0]?.id);
  const [pulse, setPulse] = useState(0);
  useUrlSync(syncUrl, devices, setDevices, durationId, setDurationId);

  const duration = durations.find((d) => d.id === durationId);
  const { price } = getPrice(devices, durationId);
  const formatted = formatMoney(price);
  const discount = getDiscount(devices, durationId);
  const saving = savingsVsShortest(devices, durationId);
  const perMonth = price != null ? formatMoney(price / duration.months) : null;
  const wa = formatted ? whatsappMessages.planPrice(duration.label, devices, formatted) : whatsappMessages.plan(duration.label, devices);

  const set = (fn) => (v) => { fn(v); setPulse((n) => n + 1); };

  return (
    <div className="builder">
      <div className="builder__controls">
        <div className="builder__group">
          <p className="builder__label"><span aria-hidden="true">1</span> Screens watching at the same time</p>
          <Segmented
            name="screens"
            label="Number of screens that play at once"
            value={devices}
            onChange={set(setDevices)}
            options={pricingConfig.deviceOptions.map((n) => ({ value: n, label: screensLabel(n), sub: audience[n] }))}
          />
        </div>
        <div className="builder__group">
          <p className="builder__label"><span aria-hidden="true">2</span> How many months?</p>
          <Segmented
            name="duration"
            label="Plan length"
            value={durationId}
            onChange={set(setDurationId)}
            options={durations.map((d) => ({ value: d.id, label: d.label, sub: pricingConfig.badges[d.id] || (d.months === 3 ? 'Try it out' : 'Half a year') }))}
          />
        </div>
        <ul className="builder__includes">
          {planFeatures().slice(0, 4).map((f) => (
            <li key={f.text}><Icon name="check" /> {f.text}</li>
          ))}
        </ul>
      </div>

      <div className="builder__ticket" aria-live="polite">
        <div key={pulse} className="builder__ticket-inner">
          <span className="builder__kicker">Your FlashlineTV plan</span>
          <H className="builder__title">{duration.label} · {screensLabel(devices)}</H>
          <div className="builder__price">
            {discount && <s className="builder__was">{formatMoney(discount.compareAt)}</s>}
            <span className="builder__amount">{formatted ?? 'On request'}</span>
            <span className="builder__once">one payment</span>
          </div>
          {perMonth && <p className="builder__permonth">That is <strong>{perMonth}</strong> per month for {screensLabel(devices)}.</p>}
          <div className="builder__tags">
            {discount && <span className="tag tag--warm">10% off — save {formatMoney(discount.saved)}</span>}
            {saving && <span className="tag">Save {saving.pct}% vs {saving.baseMonths}-month plan</span>}
            {pricingConfig.badges[durationId] && <span className="tag tag--warm">{pricingConfig.badges[durationId]}</span>}
          </div>
          <div className="builder__perf" aria-hidden="true" />
          <a className="btn btn--wa btn--lg btn--block" href={whatsappUrl(wa)} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" /> Order this plan on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <Link href={`/order/?plan=${durationId}&devices=${devices}`} className="btn btn--ghost btn--block">
            Prefer a form? Order online <Icon name="arrow" />
          </Link>
          <p className="builder__note">This website never takes payment. The team confirms payment and activation with you directly on WhatsApp.</p>
        </div>
      </div>
    </div>
  );
}

/**
 * Plain comparison table: plans as columns, features as rows, an order button
 * under every plan. A screens switch above changes the prices.
 */
export default function Pricing({ syncUrl = false }) {
  const [devices, setDevices] = useState(pricingConfig.defaultDevices);
  const durations = activeDurations();
  useUrlSync(syncUrl, devices, setDevices);

  const money = (d) => formatMoney(getPrice(devices, d.id).price);
  const perMonth = (d) => {
    const p = getPrice(devices, d.id).price;
    return p == null ? null : formatMoney(Math.round((p / d.months) * 100) / 100);
  };
  const waLink = (d) => {
    const total = money(d);
    return whatsappUrl(total ? whatsappMessages.planPrice(d.label, devices, total) : whatsappMessages.plan(d.label, devices));
  };

  const rows = [
    { label: 'Duration', cell: (d) => `${d.months} months` },
    { label: 'Screens at once', cell: () => `${devices}` },
    { label: 'Live channels', cell: () => `${facts.channelCount.toLocaleString('en-US')}+` },
    { label: 'Movies & series (VOD)', cell: () => `${facts.vodCount.toLocaleString('en-US')}+` },
    { label: 'Picture quality', cell: () => '4K & Full HD' },
    { label: 'TV guide (EPG)', cell: () => (facts.epgAvailable ? 'Included' : 'Ask us') },
    { label: 'Devices', cell: () => 'TV, stick, MAG, phone, PC, Mac' },
    { label: 'Free trial', cell: () => (facts.freeTrial ? 'On request' : 'Ask us') },
    { label: 'Refund', cell: () => `${facts.refundWindowDays}-day window for technical faults` },
    { label: 'Support', cell: () => `${facts.supportHours} on WhatsApp` },
    { label: 'Price per month', cell: (d) => perMonth(d) ?? 'On request', strong: true },
    { label: 'Total price', cell: (d) => money(d) ?? 'On request', strong: true, big: true },
  ];

  return (
    <div className="ptable-wrap">
      <div className="rows-switch">
        <span className="rows-switch__label">Prices for how many screens?</span>
        <Segmented
          name="plan-screens"
          label="Show prices for"
          value={devices}
          onChange={setDevices}
          options={pricingConfig.deviceOptions.map((n) => ({ value: n, label: screensLabel(n) }))}
        />
      </div>
      <p className="sr-only" aria-live="polite">Prices shown for {screensLabel(devices)}.</p>
      <div className="table-wrap ptable__scroll" tabIndex={0} role="region" aria-label={`FlashlineTV plans compared, ${screensLabel(devices)}`}>
        <table className="ptable">
          <caption className="sr-only">FlashlineTV plans for {screensLabel(devices)}, compared by length</caption>
          <thead>
            <tr>
              <th scope="col" className="ptable__corner"><span className="sr-only">Feature</span></th>
              {durations.map((d) => (
                <th scope="col" key={d.id} className={pricingConfig.highlightedDuration === d.id ? 'is-star' : ''}>
                  <span className="ptable__name">{d.label}</span>
                  {pricingConfig.badges[d.id] && <span className="ptable__badge">{pricingConfig.badges[d.id]}</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label}>
                <th scope="row">{r.label}</th>
                {durations.map((d) => (
                  <td key={d.id} className={`${pricingConfig.highlightedDuration === d.id ? 'is-star' : ''}${r.strong ? ' is-strong' : ''}${r.big ? ' is-big' : ''}`}>
                    {r.cell(d)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row">Order</th>
              {durations.map((d) => (
                <td key={d.id} className={pricingConfig.highlightedDuration === d.id ? 'is-star' : ''}>
                  <a className="btn btn--primary btn--block" href={waLink(d)} target="_blank" rel="noopener noreferrer">
                    Order<span className="sr-only"> {d.label} for {screensLabel(devices)} on WhatsApp (opens in a new tab)</span>
                  </a>
                  <Link href={`/order/?plan=${d.id}&devices=${devices}`} className="ptable__form">
                    Use the form<span className="sr-only"> for {d.label}, {screensLabel(devices)}</span>
                  </Link>
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
      <p className="ptable__note">
        Two screens cost 10% less than two separate single-screen plans. Longer plans cost less per month. No payment is taken on this website: the team confirms the price and activation with you on WhatsApp.
      </p>
    </div>
  );
}
