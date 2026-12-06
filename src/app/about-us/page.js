import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'FlashlineTV | About Us: 4K IPTV with Real People Behind It';
const description =
  'FlashlineTV is a 4K IPTV service for the USA, Canada & Europe: 50,000+ channels, 200,000+ films & series, free trial, 5-day refund window and 24/7 WhatsApp help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Nothing hidden', text: 'Prices, install guides and [policies](/terms-of-service/) are public, so you can decide with all the facts in front of you.' },
  { icon: 'devices', title: 'Use what you own', text: 'FlashlineTV runs on the [devices already in your home](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'A guide for each device', text: 'Every [install guide](/installation/) covers one device only, so you follow just the steps that matter to you.' },
  { icon: 'chat', title: 'Real replies', text: 'Your message goes to a team member who checks your actual setup. Get in touch via the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About FlashlineTV"
        lead="FlashlineTV (also written Flashline TV, Flash Line TV or Flashline IPTV) is a [4K IPTV service](/features/) for people who want live TV, sport and movies on their own schedule, without a cable contract, a satellite dish or any technical background."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/sections/fl-world-reel.webp" alt="Illustration of a globe connecting the USA, Canada and Europe with channels from every region" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What FlashlineTV does</h2>
            <p>
              FlashlineTV delivers live channels and an on-demand library over your home internet, in up to 4K. Put a player app on a <Link href="/devices/">device you already own</Link>, enter the login we send you, and the full line-up shows up, sorted by type and country.
            </p>
            <h2>Why it exists</h2>
            <p>
              Households rarely share one screen any more: a match in the lounge, a drama on a tablet, the news on a phone, often at the same moment. FlashlineTV is shaped around that, with <Link href="/pricing/">plans you can read at a glance</Link>, a <Link href="/free-trial/">free trial</Link> before you commit, and support that does not assume you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="FlashlineTV in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Four principles behind the service" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Built for the USA, Canada and Europe</h2>
          <p>
            Our viewers are in the USA, Canada and Europe, and the line-up pairs national and local channels from those regions with packages from the rest of the world. Looking for something specific? Check the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>Room for resellers</h2>
          <p>
            Independent sellers can offer FlashlineTV to their own customers through the <Link href="/reseller/">reseller program</Link>, working from a personal panel with credit bundles and their own retail prices.
          </p>
          <h2>Respecting content owners</h2>
          <p>
            We publish a <Link href="/dmca/">copyright policy</Link> and respond to valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Want a word with the FlashlineTV team?" text="Message us on WhatsApp before you buy. Plenty of answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
