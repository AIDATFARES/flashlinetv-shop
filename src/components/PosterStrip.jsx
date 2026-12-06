import Image from 'next/image';

const ALL = Array.from({ length: 22 }, (_, i) => `/images/posters/fl-poster-${String(i + 1).padStart(2, '0')}.webp`);
const ROW_A = ALL.slice(0, 11);
const ROW_B = ALL.slice(11);

function Row({ list, reverse, label }) {
  const render = (copy) => list.map((src, i) => (
    <li key={`${copy}-${src}`} className="posters__item">
      <Image src={src} alt="" width={300} height={450} sizes="150px" loading="lazy" unoptimized />
    </li>
  ));
  return (
    <div className={`posters__row${reverse ? ' posters__row--rev' : ''}`} role="img" aria-label={label}>
      <ul className="posters__track">{render('a')}</ul>
      <ul className="posters__track" aria-hidden="true">{render('b')}</ul>
    </div>
  );
}

/** Small movie and series posters drifting sideways in two rows (pauses on hover, static with reduced motion). */
export default function PosterStrip() {
  return (
    <div className="posters">
      <Row list={ROW_A} label="A row of film and series posters from the on-demand library" />
      <Row list={ROW_B} reverse label="A second row of film and series posters from the on-demand library" />
    </div>
  );
}
