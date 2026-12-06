import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import ComparisonTable from '@/components/ComparisonTable';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText, SectionHead } from '@/components/ui';
import { pricingConfig, resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { pricingFaq } from '@/data/faq';
import { promises } from '@/data/content';
import { formatMoney, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'FlashlineTV | Best IPTV Subscription Plans from $35 in 4K';
const description =
  'FlashlineTV IPTV subscription plans from $35, a best-value way to get 50,000+ live channels, 200,000+ movies & series, 4K, an EPG guide, 1–3 screens and a free trial.';
const path = '/pricing/';

export const metadata = buildMetadata({ title, description, path });

export default function PricingPage() {
  const crumbs = [{ name: 'Pricing', path }];
  const from = formatMoney(lowestPlanPrice(1));

  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), serviceLd(), faqLd(pricingFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Pricing"
        title="FlashlineTV pricing: 3, 6 or 12 months on up to three screens"
        lead="Every FlashlineTV plan unlocks the same 50,000+ [live channels](/channels/), the 200,000+ title library, 4K and Full HD streams, the EPG guide, [install guides](/installation/) and 24/7 WhatsApp help. You only choose the number of screens and the length, and longer plans cost less per month."
      />

      <section className="section" id="all-plans" aria-labelledby="all-title">
        <div className="container">
          <SectionHead eyebrow="All plans" title="FlashlineTV plans for 1, 2 or 3 screens" id="all-title">
            Switch the number of screens and all prices update at once. A two-screen plan costs 10% less than two separate one-screen plans.
          </SectionHead>
          <Pricing syncUrl planHeading="h3" />
        </div>
      </section>

      <section className="section section--alt" id="trial" aria-labelledby="inc-title">
        <div className="container split split--top">
          <div>
            <SectionHead eyebrow="Before you pay" title="Test FlashlineTV free, then decide" id="inc-title">
              Let the team know your device and your must-have channels, and trial access arrives on WhatsApp. No card, no obligation.
            </SectionHead>
            <div className="btn-row">
              <Link href="/free-trial/" className="btn btn--primary">Request a free trial <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.freeTrial} variant="outline">Ask on WhatsApp</WhatsAppButton>
            </div>
          </div>
          <div className="grid promises promises--stack">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} selfPath={path} /></p>
                </div>
              </Reveal>
            ))}
            <div className="promise promise--link">
              <Icon name="coins" />
              <div>
                <h3>Selling to your own clients?</h3>
                <p>The <Link href="/reseller/">reseller program</Link> works with credit packs starting at {formatMoney(resellerConfig.packages[0].price)} rather than retail plans.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="pfaq-title">
        <div className="container faq-split">
          <SectionHead eyebrow="FAQ" title="Questions about plans and paying" id="pfaq-title">
            Looking for something else? The [full FAQ](/faq/) covers devices, installation and support too.
          </SectionHead>
          <FaqAccordion items={pricingFaq} />
        </div>
      </section>

      <CtaBand
        title="Can’t decide between two plans?"
        text="Tell us who watches and on what, and we will recommend the right plan. Or begin with a [free trial](/free-trial/)."
        primary={{ href: '/order/', label: 'Open the order form' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
