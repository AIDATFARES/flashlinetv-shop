'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { screenFilters, screens, screenSize } from '@/data/content';

const SPEED = 45; // px per second
const SLOW = 12;

/**
 * Horizontal strip of real player screenshots: filter chips, an endless
 * auto-scrolling track (slows on hover, pauses on touch, focus, lightbox or
 * when off-screen), arrows, a pause button and a keyboard-friendly lightbox.
 */
export default function ScreenGallery() {
  const [filter, setFilter] = useState('all');
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const dialogRef = useRef(null);
  const trackRef = useRef(null);
  const state = useRef({ hover: false, touch: false, focus: false, visible: true, reduce: false });
  const openRef = useRef(false);
  const pausedRef = useRef(false);

  const items = filter === 'all' ? screens : screens.filter((s) => s.cat === filter);
  const count = items.length;
  const current = items[index] || items[0];

  const go = useCallback((dir) => setIndex((i) => (i + dir + count) % count), [count]);

  useEffect(() => {
    openRef.current = open;
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => { pausedRef.current = paused; }, [paused]);

  /* Endless auto-scroll over the duplicated list. */
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;
    const s = state.current;
    s.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver(([e]) => { s.visible = e.isIntersecting; }, { threshold: 0.05 });
    io.observe(el);
    let raf;
    let last = performance.now();
    let pos = 0;
    let lastSet = 0;
    el.scrollLeft = 0;
    const tick = (now) => {
      const dt = Math.min(now - last, 80) / 1000;
      last = now;
      if (Math.abs(el.scrollLeft - lastSet) > 1.5) pos = el.scrollLeft; // user scrolled
      const half = el.scrollWidth / 2;
      const stopped = s.reduce || s.touch || s.focus || pausedRef.current || openRef.current || !s.visible || document.hidden;
      if (!stopped && half > 0) {
        pos += (s.hover ? SLOW : SPEED) * dt;
        if (pos >= half) pos -= half;
        el.scrollLeft = pos;
        lastSet = el.scrollLeft;
      } else {
        pos = el.scrollLeft;
        lastSet = pos;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [filter]);

  const nudge = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const half = el.scrollWidth / 2;
    let target = el.scrollLeft + dir * 340;
    if (target < 0) target += half;
    el.scrollTo({ left: target, behavior: state.current.reduce ? 'auto' : 'smooth' });
  };

  const show = (i) => {
    setIndex(i % count);
    setOpen(true);
  };

  const touchStart = () => { state.current.touch = true; };
  const touchEnd = () => { window.setTimeout(() => { state.current.touch = false; }, 4000); };

  const cards = (copy) => items.map((s, i) => {
    const [w, h] = screenSize(s.image);
    return (
      <li key={`${copy}-${s.id}`} className="reel__card">
        <button type="button" tabIndex={copy ? -1 : 0} onClick={() => show(i)} aria-label={`Preview screenshot: ${s.title}`}>
          <span className="reel__media">
            <Image
              src={s.image}
              alt={copy ? '' : `FlashlineTV player screenshot: ${s.title}`}
              width={w}
              height={h}
              sizes="(max-width: 600px) 78vw, 340px"
              loading={!copy && i < 3 ? 'eager' : 'lazy'}
              unoptimized
            />
            <span className="reel__tag"><span className="live-dot" aria-hidden="true" /> {s.tag}</span>
          </span>
          <span className="reel__body">
            <span className="reel__title">{s.title}</span>
            <span className="reel__text">{s.text}</span>
            <span className="reel__cta">Click to preview →</span>
          </span>
        </button>
      </li>
    );
  });

  return (
    <div className="reel">
      <div className="reel__bar">
        <div className="mosaic__filters" role="group" aria-label="Filter screenshots">
          {screenFilters.map((f) => {
            const n = f.id === 'all' ? screens.length : screens.filter((s) => s.cat === f.id).length;
            return (
              <button
                key={f.id}
                type="button"
                className={`chip${filter === f.id ? ' chip--active' : ''}`}
                aria-pressed={filter === f.id}
                onClick={() => { setFilter(f.id); setIndex(0); }}
              >
                {f.label} <span className="chip__count">{n}</span>
              </button>
            );
          })}
        </div>
        <div className="reel__ctrl">
          <button type="button" className="reel__btn" onClick={() => nudge(-1)} aria-label="Scroll screenshots back"><Icon name="arrow" style={{ transform: 'rotate(180deg)' }} /></button>
          <button type="button" className="reel__btn" onClick={() => setPaused((p) => !p)} aria-pressed={paused} aria-label={paused ? 'Play auto-scroll' : 'Pause auto-scroll'}>
            {paused ? <Icon name="play" /> : <span className="reel__pause" aria-hidden="true"><i /><i /></span>}
          </button>
          <button type="button" className="reel__btn" onClick={() => nudge(1)} aria-label="Scroll screenshots forward"><Icon name="arrow" /></button>
        </div>
      </div>

      <div
        className="reel__viewport"
        ref={trackRef}
        key={filter}
        onMouseEnter={() => { state.current.hover = true; }}
        onMouseLeave={() => { state.current.hover = false; }}
        onTouchStart={touchStart}
        onTouchEnd={touchEnd}
        onFocus={() => { state.current.focus = true; }}
        onBlur={() => { state.current.focus = false; }}
      >
        <ul className="reel__track">
          {cards('a')}
        </ul>
        <ul className="reel__track" aria-hidden="true" inert>
          {cards('b')}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={current ? current.title : 'Screenshot preview'}
        onClose={() => setOpen(false)}
        onClick={(e) => { if (e.target === dialogRef.current) setOpen(false); }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}
      >
        {open && current && (
          <figure className="lightbox__inner">
            <Image src={current.image} alt={`FlashlineTV player screenshot: ${current.title}`} width={screenSize(current.image)[0]} height={screenSize(current.image)[1]} unoptimized />
            <figcaption><strong>{current.title}</strong> — {current.text} <span className="lightbox__count">{index + 1} / {count}</span></figcaption>
            <button type="button" className="lightbox__close" onClick={() => setOpen(false)} aria-label="Close preview"><Icon name="close" /></button>
            {count > 1 && (
              <>
                <button type="button" className="lightbox__arrow lightbox__arrow--prev" onClick={() => go(-1)} aria-label="Previous screenshot"><Icon name="arrow" style={{ transform: 'rotate(180deg)' }} /></button>
                <button type="button" className="lightbox__arrow lightbox__arrow--next" onClick={() => go(1)} aria-label="Next screenshot"><Icon name="arrow" /></button>
              </>
            )}
          </figure>
        )}
      </dialog>
    </div>
  );
}
