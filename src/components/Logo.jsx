'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Lightning-bolt mark (same drawing as public/brand/flashlinetv-mark.svg, built by scripts/generate-assets.mjs). */
export function LogoMark({ size = 42 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="fl-logo__mark">
      <defs>
        <linearGradient id="fl-mark-g" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#ff8a00" />
          <stop offset="1" stopColor="#ffe066" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="#0c1530" />
      <rect x="1" y="1" width="62" height="62" rx="17" fill="none" stroke="#25376b" strokeWidth="2" />
      <path d="M37 7 17 36h13l-4 21 21-31H34z" fill="url(#fl-mark-g)" />
      <path d="M8 50h12M44 14h12" stroke="#34d8ff" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** FlashlineTV logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="fl-logo" aria-label="FlashlineTV — home" onClick={onClick}>
      <LogoMark />
      <span className="fl-logo__text">
        <span className="fl-logo__name">Flashline</span>
        <span className="fl-logo__sub">TV</span>
      </span>
    </Link>
  );
}
