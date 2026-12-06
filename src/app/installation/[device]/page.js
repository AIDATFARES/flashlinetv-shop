import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { getGuide, guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, howToLd, plainText, webPageLd } from '@/lib/jsonld';

/** Per-device meta descriptions (unique per guide). */
const guideMeta = {
  firestick: 'FlashlineTV on Firestick & Fire TV: fetch a player from the Amazon Appstore, sign in and stream 50,000+ channels in up to 4K. Short steps, help at any hour.',
  'android-tv': 'FlashlineTV on Android TV & Google TV: add a player from Google Play, sign in and put live TV and 200,000+ movies and series on the big screen within minutes.',
  'samsung-tv': 'FlashlineTV on a Samsung Smart TV without any extra box: choose a player in Samsung Apps, link your playlist and watch in 4K with the full EPG guide.',
  'lg-tv': 'FlashlineTV on an LG Smart TV: install a webOS player, connect your playlist and stream sport, news and films with no extra hardware. Common fixes included.',
  'apple-tv': 'FlashlineTV on Apple TV: download a player from the App Store, sign in with the Siri Remote and enjoy live channels and 4K movies on tvOS. Quick, clear steps.',
  mag: 'FlashlineTV on a MAG box: send the MAC address, enter the portal URL, restart and your channels load with the EPG guide. Error fixes and WhatsApp help 24/7.',
  iphone: 'FlashlineTV on iPhone & iPad: install a player, sign in and carry live TV and full series with you, then AirPlay to the TV at home. Quick setup.',
  android: 'FlashlineTV on Android phones & tablets: install a Google Play player, sign in and watch live TV and movies on the move, or cast to your TV with one tap.',
  windows: 'FlashlineTV on a Windows PC: watch live TV and 4K movies using a Microsoft Store player or VLC and your M3U link. Step-by-step setup and quick fixes.',
  mac: 'FlashlineTV on Mac: make a MacBook or iMac your TV with a native player or VLC, 50,000+ live channels and a 200,000+ title library. Easy steps inside.',
};

const guideTitle = (name) => {
  const long = `FlashlineTV | How to Install IPTV on ${name} – Easy Guide`;
  return long.length <= 65 ? long : `FlashlineTV | Install IPTV on ${name}`;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ device: g.slug }));
}

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) return {};
  return buildMetadata({
    title: guideTitle(g.device.seoName || g.device.name),
    description: guideMeta[g.device.slug] || `FlashlineTV setup guide for ${g.device.seoName || g.device.name}: add a player, enter your sign-in and start watching, with WhatsApp help 24/7.`,
    path: `/installation/${g.slug}/`,
  });
}

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) notFound();
  const path = `/installation/${g.slug}/`;
  const crumbs = [
    { name: 'Install guides', path: '/installation/' },
    { name: g.device.name, path },
  ];
  const related = g.related.map(getGuide).filter(Boolean);

  return (
    <>
      <JsonLd
        data={graph(
          webPageLd({ path, name: g.title, description: plainText(g.intro) }),
          breadcrumbLd(crumbs),
          howToLd(g),
          faqLd(g.faq),
        )}
      />
      <PageHero breadcrumbs={crumbs} eyebrow="Install guide" title={g.title} lead={g.intro}>
        <div className="btn-row">
          <a href="#steps" className="btn btn--primary">Jump to the steps</a>
          <WhatsAppButton message={whatsappMessages.installation(g.device.name)} variant="outline">
            Get guided on WhatsApp
          </WhatsAppButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container guide-layout">
          <div>
            <div className="guide-section">
              <h2>What you need first</h2>
              <ul className="req-list">
                {g.requirements.map((r) => (
                  <li key={r}><Icon name="check" /> {r}</li>
                ))}
              </ul>
            </div>

            <div className="guide-section" id="steps">
              <h2>Setting up FlashlineTV on {g.device.short}</h2>
              <ol className="step-list">
                {g.steps.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p><RichText text={s.body} /></p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="guide-section">
              <h2>{g.device.short} problems and fixes</h2>
              <div className="grid" style={{ gap: 14 }}>
                {g.troubleshooting.map((t) => (
                  <div key={t.q} className="card" style={{ padding: 22 }}>
                    <h3 style={{ fontSize: '1.02rem' }}>{t.q}</h3>
                    <p><RichText text={t.a} /></p>
                  </div>
                ))}
              </div>
            </div>

            <div className="guide-section">
              <h2>{g.device.short} FAQ</h2>
              <FaqAccordion items={g.faq} defaultOpen={-1} />
            </div>
          </div>

          <aside className="guide-aside" aria-label="Guide navigation">
            <div className="card">
              <p className="heading-style guide-aside__title">Want some help?</p>
              <p style={{ marginBottom: 16 }}>Send your device model and a photo of the screen, or search the <Link href="/support/">support centre</Link>.</p>
              <WhatsAppButton message={whatsappMessages.installation(g.device.name)} block size="sm">
                Chat on WhatsApp
              </WhatsAppButton>
            </div>
            {related.length > 0 && (
              <div className="card">
                <p className="heading-style guide-aside__title">Related devices</p>
                <ul>
                  {related.map((r) => (
                    <li key={r.slug}><Link href={`/installation/${r.slug}/`}>{r.device.name}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card">
              <p className="heading-style guide-aside__title">Useful pages</p>
              <ul>
                <li><Link href="/devices/">Supported devices</Link></li>
                <li><Link href="/pricing/">Pricing</Link></li>
                <li><Link href="/faq/">FAQ</Link></li>
                <li><Link href="/support/getting-started/#what-you-receive">Login types explained</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`Time to watch on ${g.device.short}?`}
        text="Pick a [FlashlineTV plan](/pricing/) or [request a free trial](/free-trial/). Your sign-in details reach you on WhatsApp the moment your line is live."
        whatsappMessage={whatsappMessages.installation(g.device.name)}
        whatsappLabel="Write to the FlashlineTV team"
      />
    </>
  );
}
