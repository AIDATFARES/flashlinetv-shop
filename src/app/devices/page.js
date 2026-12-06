import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'FlashlineTV | IPTV on Firestick, Smart TV, MAG, Phone & PC';
const description =
  'FlashlineTV runs on Firestick, Samsung & LG TVs, Android TV, Apple TV, MAG, iPhone, Android, Windows & Mac, with Xtream, M3U or MAG login, 4K and 1–3 screens.';
const path = '/devices/';

export const metadata = buildMetadata({ title, description, path });

export default function DevicesPage() {
  const crumbs = [{ name: 'Devices', path }];
  const list = supportedDevices();
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Supported devices"
        title="Devices that run FlashlineTV"
        lead="FlashlineTV plays through player apps, which means almost any recent TV, streaming stick, set-top box, phone, tablet or computer can run it. Find your device below, see which app store it uses and open its [install guide](/installation/). One plan works across all of them; your screen count sets how many stream at once."
      />
      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = list.filter((d) => d.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((d, i) => (
                    <Reveal key={d.slug} delay={(i % 4) * 0.05}>
                      <DeviceCard device={d} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="muted" style={{ marginTop: 40 }}>
            Your device is not here? Anything that runs a player able to read Xtream Codes or an M3U playlist should work. <Link href="/contact/">Ask the team</Link> before you order, or read the{' '}
            <Link href="/support/getting-started/#what-you-receive">IPTV login types explained</Link>.
          </p>
        </div>
      </section>
      <CtaBand
        title="Which device should you use?"
        text="Tell the [FlashlineTV team](/contact/) what is plugged into your TV and we will point you to the smoothest choice. The [login types explained](/support/getting-started/#what-you-receive) compares the options too."
        primary={{ href: '/installation/', label: 'Browse the install guides' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}
