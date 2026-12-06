'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import Icon from './Icon';
import { pricingConfig } from '@/config/pricing';
import { facts } from '@/config/site';
import { supportedDevices } from '@/data/devices';
import { activeDurations, formatMoney, getPrice } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';

/**
 * Order request form. Collects plan, devices, device type and name, then opens
 * a prefilled WhatsApp message. It does NOT take payment or activate anything.
 */
export default function OrderForm() {
  const durations = activeDurations();
  const deviceList = supportedDevices();
  const [plan, setPlan] = useState(durations[0]?.id);
  const [devices, setDevices] = useState(pricingConfig.defaultDevices);
  const [deviceType, setDeviceType] = useState('');
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState({});
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const qp = p.get('plan');
    const qd = Number(p.get('devices'));
    if (durations.some((d) => d.id === qp)) setPlan(qp);
    if (pricingConfig.deviceOptions.includes(qd)) setDevices(qd);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const duration = durations.find((d) => d.id === plan);
  const price = formatMoney(getPrice(devices, plan).price);

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!deviceType) errs.deviceType = 'Choose the device you will watch on.';
    if (name.trim().length < 2) errs.name = 'Add your name, please.';
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(errs.deviceType ? 'order-device-legend' : 'order-name')?.focus();
      return;
    }
    const msg = [
      'Hi FlashlineTV, I would like to order a subscription.',
      '',
      `Plan: ${duration.label}`,
      `Simultaneous devices: ${devices}`,
      `Main device: ${deviceType}`,
      price ? `Listed price: ${price}` : null,
      `Name: ${name.trim()}`,
      note.trim() ? `Note: ${note.trim()}` : null,
      '',
      'Please confirm the total, how I can pay and what happens next.',
    ]
      .filter((l) => l !== null)
      .join('\n');
    window.open(whatsappUrl(msg), '_blank', 'noopener,noreferrer');
    setOpened(true);
  };

  return (
    <form className="order-layout" onSubmit={onSubmit} noValidate>
      <div>
        <fieldset className="card order-step">
          <legend className="order-step__head">
            <span className="step__n" aria-hidden="true">1</span>
            <h2>Choose the length of your plan</h2>
          </legend>
          <div className="option-grid">
            {durations.map((d) => {
              const p = formatMoney(getPrice(devices, d.id).price);
              return (
                <label key={d.id} className="option">
                  <input type="radio" name="plan" value={d.id} checked={plan === d.id} onChange={() => setPlan(d.id)} />
                  <span className="option__title">{d.label}</span>
                  <span className="option__sub">{p ?? 'Price on request'}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="card order-step">
          <legend className="order-step__head">
            <span className="step__n" aria-hidden="true">2</span>
            <h2>Choose how many screens play together</h2>
          </legend>
          <div className="option-grid">
            {pricingConfig.deviceOptions.map((n) => (
              <label key={n} className="option">
                <input type="radio" name="devices" value={n} checked={devices === n} onChange={() => setDevices(n)} />
                <span className="option__title">{n} device{n > 1 ? 's' : ''}</span>
                <span className="option__sub">{n} simultaneous connection{n > 1 ? 's' : ''}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="card order-step" aria-describedby={errors.deviceType ? 'order-device-err' : undefined}>
          <legend className="order-step__head" id="order-device-legend" tabIndex={-1}>
            <span className="step__n" aria-hidden="true">3</span>
            <h2>Pick the device you watch on most</h2>
          </legend>
          <div className="option-grid">
            {deviceList.map((d) => (
              <label key={d.slug} className="option">
                <input type="radio" name="deviceType" value={d.name} checked={deviceType === d.name} onChange={() => setDeviceType(d.name)} />
                <span className="option__title">{d.short}</span>
              </label>
            ))}
            <label className="option">
              <input type="radio" name="deviceType" value="Other device" checked={deviceType === 'Other device'} onChange={() => setDeviceType('Other device')} />
              <span className="option__title">Other</span>
            </label>
          </div>
          {errors.deviceType && <p id="order-device-err" className="field__error" style={{ marginTop: 12 }}>{errors.deviceType}</p>}
        </fieldset>

        <fieldset className="card order-step">
          <legend className="order-step__head">
            <span className="step__n" aria-hidden="true">4</span>
            <h2>A few details</h2>
          </legend>
          <div className="form">
            <div className="field">
              <label htmlFor="order-name">Your name <span className="req" aria-hidden="true">*</span></label>
              <input
                id="order-name"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'order-name-err' : undefined}
                required
              />
              {errors.name && <span id="order-name-err" className="field__error">{errors.name}</span>}
            </div>
            <div className="field">
              <label htmlFor="order-note">Anything to add? (optional)</label>
              <textarea id="order-note" value={note} onChange={(e) => setNote(e.target.value)} maxLength={500} placeholder="e.g. channels to check, or your TV model" />
            </div>
          </div>
        </fieldset>
      </div>

      <aside className="card order-summary" aria-label="Order summary">
        <h2 style={{ fontSize: '1.2rem' }}>Your order</h2>
        <dl>
          <dt>Plan</dt>
          <dd>{duration?.label}</dd>
          <dt>Devices</dt>
          <dd>{devices}</dd>
          <dt>Main device</dt>
          <dd>{deviceType ? deviceList.find((d) => d.name === deviceType)?.short || 'Other' : '—'}</dd>
          <dt>Price</dt>
          <dd>{price ?? 'On request'}</dd>
        </dl>
        <button type="submit" className="btn btn--wa btn--lg btn--block">
          <Icon name="whatsapp" /> Send my order on WhatsApp
        </button>
        <p className="form__note" style={{ marginTop: 14 }} aria-live="polite">
          {opened
            ? 'WhatsApp should now be open with your order typed out. Press send and a FlashlineTV team member will reply with the next steps.'
            : `This website charges nothing. FlashlineTV confirms the price${facts.paymentMethods.length ? '' : ', how to pay'} and activation with you in the WhatsApp chat.`}
        </p>
        {facts.paymentMethods.length > 0 && <p className="form__note">Accepted payment methods: {facts.paymentMethods.join(', ')}.</p>}
        <p className="form__note">
          Read the <Link href="/refund-policy/">refund policy</Link> and <Link href="/terms-of-service/">terms</Link> before ordering.
        </p>
      </aside>
    </form>
  );
}
