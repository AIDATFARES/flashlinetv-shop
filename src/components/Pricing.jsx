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
 * Plan cards side by side (stacked on phones): one card per plan length, a
 * screens switch above changes the prices.
 */
export default function Pricing({ syncUrl = false, planHeading: H = 'h3' }) {
  const [devices, setDevices] = useState(pricingConfig.defaultDevices);
  const durations = activeDurations();
  useUrlSync(syncUrl, devices, setDevices);

  return (
    <div className="pcards-wrap">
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
      <div className="pcards">
        {durations.map((d) => {
          const { price } = getPrice(devices, d.id);
          const total = formatMoney(price);
          const discount = getDiscount(devices, d.id);
          const saving = savingsVsShortest(devices, d.id);
          const pm = price != null ? formatMoney(Math.round((price / d.months) * 100) / 100) : null;
          const star = pricingConfig.highlightedDuration === d.id;
          const badge = pricingConfig.badges[d.id];
          const wa = total ? whatsappMessages.planPrice(d.label, devices, total) : whatsappMessages.plan(d.label, devices);
          const perks = [
            `${d.months} months of service`,
            screensLabel(devices) + ' at the same time',
            `${facts.channelCount.toLocaleString('en-US')}+ live channels`,
            `${facts.vodCount.toLocaleString('en-US')}+ movies & series (VOD)`,
            '4K & Full HD quality',
            facts.epgAvailable ? 'EPG TV guide included' : null,
            'Smart TV, Fire TV, MAG, phone, PC & Mac',
            facts.freeTrial ? 'Free trial on request' : null,
            `${facts.refundWindowDays}-day refund window for technical faults`,
            `${facts.supportHours} WhatsApp support`,
          ].filter(Boolean);
          return (
            <article key={d.id} className={`pcard${star ? ' pcard--star' : ''}`} aria-label={`${d.label} plan, ${screensLabel(devices)}`}>
              {badge && <span className="pcard__badge">{badge}</span>}
              <H className="pcard__name">{d.label}</H>
              <p className="pcard__screens">{screensLabel(devices)}</p>
              <p className="pcard__price">
                <span className="pcard__amount">{total ?? 'On request'}</span>
                {discount && <s className="pcard__was">{formatMoney(discount.compareAt)}</s>}
              </p>
              {pm && <p className="pcard__pm">{pm} per month · {total} total</p>}
              <p className="pcard__save">
                {discount ? `10% off, you save ${formatMoney(discount.saved)}` : saving ? `Save ${saving.pct}% vs the ${saving.baseMonths}-month plan` : 'Lowest first payment'}
              </p>
              <ul className="pcard__list">
                {perks.map((p) => (
                  <li key={p}><Icon name="check" /> <span>{p}</span></li>
                ))}
              </ul>
              <a className={`btn ${star ? 'btn--primary' : 'btn--secondary'} btn--block`} href={whatsappUrl(wa)} target="_blank" rel="noopener noreferrer">
                Order {d.label}<span className="sr-only"> for {screensLabel(devices)} on WhatsApp (opens in a new tab)</span>
              </a>
              <Link href={`/order/?plan=${d.id}&devices=${devices}`} className="pcard__form">
                Use the form<span className="sr-only"> for {d.label}, {screensLabel(devices)}</span>
              </Link>
            </article>
          );
        })}
      </div>
      <p className="ptable__note">
        Two screens cost 10% less than two separate single-screen plans. Longer plans cost less per month. No payment is taken on this website: the team confirms the price and activation with you on WhatsApp.
      </p>
    </div>
  );
}
