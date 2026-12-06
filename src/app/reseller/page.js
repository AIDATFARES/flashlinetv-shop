import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { PackPicker, ProfitCalculator } from '@/components/ResellerTools';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { resellerFaq } from '@/data/faq';
import { formatMoney } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'FlashlineTV | IPTV Reseller Panel: Credit Packs from $399';
const description =
  'FlashlineTV IPTV reseller program: credit bundles from $399, your own panel and your own retail prices. Offer 50,000+ channels in 4K with our team on WhatsApp 24/7.';
const path = '/reseller/';

export const metadata = buildMetadata({ title, description, path });

const panelFeatures = [
  { icon: 'users', title: 'Create client lines', text: 'Add a client in a few clicks, choose the length and screens, and pass on the login.' },
  { icon: 'clock', title: 'Renew before expiry', text: 'Extend active lines ahead of their end date so clients never lose a channel.' },
  { icon: 'doc', title: 'All login types', text: 'Hand out Xtream Codes, an M3U playlist or a MAG portal, depending on your client’s device.' },
  { icon: 'coins', title: 'Your balance in view', text: 'See the credits you have left and what a new line costs before you create it.' },
  { icon: 'gift', title: 'Test lines', text: 'Let prospects try a short test before paying, just as FlashlineTV does for direct customers.' },
  { icon: 'chat', title: 'A team behind you', text: 'Message the FlashlineTV team on WhatsApp at any hour about anything the panel cannot do.' },
];

const creditTable = [
  { months: 3, label: '3 months' },
  { months: 6, label: '6 months' },
  { months: 12, label: '12 months' },
];

const startSteps = [
  { title: 'Ask for a demo', text: 'See the panel at work and put your questions to us before spending anything.' },
  { title: 'Choose a credit bundle', text: 'Select a pack below and send the request on WhatsApp.' },
  { title: 'Get your panel login', text: 'We confirm the payment and send your reseller sign-in.' },
  { title: 'Create your first line', text: 'Set up a client line, share the details and point your client to the free setup guides.' },
];

export default function ResellerPage() {
  const crumbs = [{ name: 'Reseller program', path }];
  const packs = resellerConfig.packages;
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(resellerFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Reseller program"
        title="Resell FlashlineTV under your own name"
        lead="Resellers receive a personal panel and a balance of credits. From it you create client lines, renew them and set your own prices. Your clients get the same 50,000+ channels, 4K streams and [setup guides](/installation/) as direct FlashlineTV customers."
      >
        <div className="btn-row">
          <a href="#packs" className="btn btn--primary">See credit bundles <Icon name="arrow" /></a>
          <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="How credits become client lines" id="how-title">
            {resellerConfig.creditMeaning}. Credits leave your balance when you create or renew a line, so your cost is clear before every sale.
          </SectionHead>
          <div className="table-wrap" tabIndex={0} role="region" aria-label="Credits used per client line">
            <table className="compare-table">
              <caption>Credits needed per client line</caption>
              <thead>
                <tr>
                  <th scope="col">Line length</th>
                  <th scope="col">1 screen</th>
                  <th scope="col">2 screens</th>
                  <th scope="col">3 screens</th>
                </tr>
              </thead>
              <tbody>
                {creditTable.map((r) => (
                  <tr key={r.months}>
                    <th scope="row">{r.label}</th>
                    {[1, 2, 3].map((n) => <td key={n}>{r.months * n} credits</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section--alt" id="packs" aria-labelledby="packs-title">
        <div className="container">
          <SectionHead eyebrow="Credit packages" title="Choose your opening balance" id="packs-title">
            Bigger bundles lower the price per credit. Every bundle is confirmed and paid for in the WhatsApp chat.
          </SectionHead>
          <PackPicker />
          <div className="table-wrap" tabIndex={0} role="region" aria-label="All reseller credit packs" style={{ marginTop: 32 }}>
            <table className="compare-table">
              <caption>Every credit pack</caption>
              <thead>
                <tr>
                  <th scope="col">Pack</th>
                  <th scope="col">Price</th>
                  <th scope="col">Per credit</th>
                  <th scope="col">Order</th>
                </tr>
              </thead>
              <tbody>
                {packs.map((p) => (
                  <tr key={p.credits}>
                    <th scope="row">{p.credits} credits</th>
                    <td>{formatMoney(p.price)}</td>
                    <td>{formatMoney(Math.round((p.price / p.credits) * 100) / 100)}</td>
                    <td>
                      <a className="text-link" href={whatsappUrl(whatsappMessages.reseller(p.credits, formatMoney(p.price)))} target="_blank" rel="noopener noreferrer">
                        Buy on WhatsApp<span className="sr-only">: {p.credits} credits (opens in a new tab)</span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" id="calculator" aria-labelledby="calc-title">
        <div className="container">
          <SectionHead eyebrow="Profit calculator" title="Estimate your profit" id="calc-title">
            Type in the number of one-screen clients you expect and the monthly price you plan to charge. The numbers update as you go.
          </SectionHead>
          <ProfitCalculator />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="panel-title">
        <div className="container">
          <SectionHead eyebrow="Your panel" title="What the panel lets you do" id="panel-title" />
          <div className="grid grid--3">
            {panelFeatures.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.05}>
                <div className="card card--hover">
                  <div className="icon-badge"><Icon name={f.icon} /></div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="start-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="Four steps from demo to first client" id="start-title" />
          <ol className="mini-steps mini-steps--row">
            {startSteps.map((s, i) => (
              <li key={s.title}>
                <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="muted" style={{ marginTop: 28 }}>
            Your clients can use the free public <Link href="/installation/">install guides</Link> and <Link href="/support/">support centre</Link>. If you only want TV for your own home, the <Link href="/pricing/">standard plans</Link> fit better.
          </p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="rfaq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="Reseller FAQ" title="What resellers ask" id="rfaq-title" />
          <FaqAccordion items={resellerFaq} />
        </div>
      </section>

      <CtaBand
        title="Begin reselling FlashlineTV"
        text="Ask for a demo or buy your first credit bundle on WhatsApp. We reply day and night."
        primary={{ href: '#packs', label: 'Choose a credit bundle' }}
        whatsappMessage={whatsappMessages.reseller()}
        whatsappLabel="Talk to the reseller team"
      />
    </>
  );
}
