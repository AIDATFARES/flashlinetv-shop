import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import { TrialForm } from '@/components/Forms';
import { JsonLd, PageHero } from '@/components/ui';
import { trialFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'FlashlineTV | Free IPTV Trial: Test 4K Channels on Your TV';
const description =
  'FlashlineTV free trial: check live channels, the EPG guide and 4K picture on your own TV and connection before you pay. No card needed, just ask on WhatsApp.';
const path = '/free-trial/';

export const metadata = buildMetadata({ title, description, path });

const how = [
  { icon: 'doc', title: 'Answer four questions', text: 'Your device, your player and the channels you want to check. It takes about a minute.' },
  { icon: 'whatsapp', title: 'Press send', text: 'The form opens WhatsApp with your answers typed in. All you do is send.' },
  { icon: 'play', title: 'Watch, then decide', text: 'We reply with trial access. Judge the picture on your own screen and your own connection.' },
];

export default function FreeTrialPage() {
  const crumbs = [{ name: 'Free trial', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(trialFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Free trial"
        title="Try FlashlineTV free on your own TV"
        lead="The test that counts is the one in your own lounge: your TV, your broadband and the channels you really watch. FlashlineTV gives a free trial on request, with no card and no commitment. Pick a [plan](/pricing/) afterwards only if you are happy."
      />
      <section className="section">
        <div className="container trial-layout">
          <TrialForm />
          <aside className="trial-aside" aria-label="How the free trial works">
            <h2 className="heading-style trial-aside__title">Three steps to your trial</h2>
            <ol className="mini-steps">
              {how.map((h, i) => (
                <li key={h.title}>
                  <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="card card--quiet">
              <p><Icon name="info" width="18" height="18" style={{ display: 'inline', verticalAlign: '-3px' }} /> Get more from your test: read the <Link href="/blog/choose-iptv-plan/">plan guide</Link> and your device’s <Link href="/installation/">install guide</Link> first.</p>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section--alt" aria-labelledby="tfaq-title">
        <div className="container faq-split">
          <div className="section-head">
            <span className="eyebrow">About the trial</span>
            <h2 id="tfaq-title">Questions about the free trial</h2>
            <p>Something else to ask? <Link href="/contact/">Reach the team</Link> at any time.</p>
          </div>
          <FaqAccordion items={trialFaq} />
        </div>
      </section>
    </>
  );
}
