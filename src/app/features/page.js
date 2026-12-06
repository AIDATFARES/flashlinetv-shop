import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'FlashlineTV | IPTV Features: 4K, TV Guide, VOD & 3 Screens';
const description =
  'FlashlineTV IPTV features: 50,000+ live channels and 200,000+ films & series in 4K & Full HD, EPG guide, Xtream, M3U & MAG logins, 1–3 screens and 24/7 WhatsApp help.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV laid out like a real guide',
    text: 'Channels are filed by type and country, each with its logo and the programme on air right now. Flip between sport, news and entertainment with the remote and pin the ones you love to the top.',
    points: ['50,000+ live channels', 'What is on now and next in the EPG', 'Favourites and recently watched in most apps'],
    image: '/images/player/fl-morning-show.webp',
    alt: 'FlashlineTV player with network affiliates listed by city, a morning show playing and the guide timeline below',
    w: 1920,
    h: 980,
    raw: true,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ movies and series when live TV takes a break',
    text: 'Movies and series have sections of their own, complete with artwork and ratings. Episodes follow season order, and most players restart at the minute you paused.',
    points: ['Films and complete series', 'Artwork, ratings and synopses', 'Resume where you left off in most apps'],
    image: '/images/player/fl-series-wall.webp',
    alt: 'FlashlineTV 4K series category showing rows of series posters with years and ratings',
    w: 1920,
    h: 952,
    raw: true,
  },
  {
    eyebrow: 'Every screen',
    title: 'One login across TV, laptop and phone',
    text: 'Put the player on every device you own. Your plan sets how many play together, so a match, a drama and a cartoon can run side by side.',
    points: ['1, 2 or 3 screens at once', 'Smart TVs, sticks, MAG, mobiles and computers', 'Its own install guide for every device'],
    image: '/images/sections/fl-device-lineup.webp',
    alt: 'Illustration of a TV, laptop, phone and streaming stick all running FlashlineTV',
    w: 1200,
    h: 800,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="FlashlineTV features, explained"
        lead="One FlashlineTV subscription bundles live TV, an on-demand library, a TV guide and a choice of sign-in types. Here is what each of them means in daily use, so you know what you are getting before you compare the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight things every FlashlineTV plan includes" id="all-features-title">
            Each one comes with every [plan](/pricing/), whatever its length or screen count.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--tilt">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="One subscription, three ways to log in" id="login-title">
            We send the login type that fits your device. The [login types explained](/support/getting-started/#what-you-receive) explains all three in depth.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It brings in the groups, the EPG and the on-demand library in one go, which is why most current players favour it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>A single web link that almost any player can open, <Link href="/installation/windows/">VLC on a computer</Link> included.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and tied to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where it goes.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Try every feature on your own TV"
        text="Ask for a [free trial](/free-trial/) or head straight to the plans."
        primary={{ href: '/pricing/', label: 'Pick my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
