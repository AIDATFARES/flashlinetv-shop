import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing, { PlanFinder } from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import PosterStrip from '@/components/PosterStrip';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'FlashlineTV | Premium 4K IPTV for the USA, Canada & Europe';
const description =
  'FlashlineTV IPTV: a best-value IPTV subscription with 50,000+ live channels and 200,000+ movies & series in 4K & Full HD, a TV guide, 1–3 screens and 24/7 WhatsApp help.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: framed player screen on the left, copy on the right */}
      <section className="fl-hero" aria-labelledby="hero-title">
        <div className="container fl-hero__inner">
          <div className="fl-hero__copy hero-enter">
            <p className="fl-hero__pill">
              <b>4K</b> {homeFrom ? `Plans from ${homeFrom}` : 'Your IPTV subscription'}
            </p>
            <h1 id="hero-title">
              <span className="gradient-text">FlashlineTV</span> – Premium IPTV Subscription for the USA, Canada and Europe
            </h1>
            <p className="lead">
              Skip the cable bill and switch on what many viewers call the best IPTV subscription for fast, sharp streaming. FlashlineTV carries <Link href="/channels/">50,000+ live channels</Link> and over 200,000 movies and series in up to 4K, running on servers with 99.9% uptime. It works on the <Link href="/devices/">TV, stick or phone you already have</Link>, and every device comes with its own <Link href="/installation/">setup guide</Link>.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                Explore subscription plans <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Get a free trial
                </WhatsAppButton>
              )}
            </div>
            <ul className="fl-hero__points">
              <li><Icon name="spark" /> Up to 4K</li>
              <li><Icon name="screens" /> 1, 2 or 3 screens</li>
              <li><Icon name="chat" /> 24/7 WhatsApp</li>
            </ul>
          </div>

          <div className="fl-hero__stage">
            <div className="hero__screen">
              <Image
                src="/images/player/fl-diamond-live.webp"
                alt="Flashline TV IPTV player showing a live baseball game next to a list of sports channels and the programme guide"
                width={1920}
                height={946}
                sizes="(max-width: 960px) 100vw, 620px"
                priority
                unoptimized
              />
            </div>
            <span className="fl-hero__float fl-hero__float--a" aria-hidden="true">
              <Icon name="tv" /> {facts.channelCount.toLocaleString('en-US')}+ channels
            </span>
            <span className="fl-hero__float fl-hero__float--b" aria-hidden="true">
              <Icon name="spark" /> {lowestMonthly ? `From ${lowestMonthly}/mo` : '1 to 3 screens'}
            </span>
          </div>
        </div>
      </section>

      {/* Spec sheet of confirmed facts */}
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

      {/* How it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it starts" title="From order to first channel in three moves" id="how-title">
            No installer, no satellite dish and no set-top box on loan. A [supported device](/devices/) and a normal home internet connection are all it takes.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Plans */}
      <section className="section section--alt" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="Plans & prices" title="Choose your months and your screens" id="plans-title">
            Every plan includes the whole [channel line-up](/channels/), the on-demand library, 4K and Full HD streams, the TV guide and [help at any hour](/support/). Longer terms cost less per month.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Player screenshot showcase */}
      <section className="section" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player interface & 4K feeds" title="See the FlashlineTV line-up in a real player" id="gallery-title">
            Screenshots taken in a player app signed in to the service: live sport beside its schedule, network and local stations, premium drama, films and full series. It all comes with one [FlashlineTV plan](/pricing/), and the [channels page](/channels/) shows how it is grouped.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Ready to watch these channels on your own screen?</p>
              <p>Look at the <Link href="/pricing/">plans</Link>, confirm your <Link href="/devices/">device</Link>, or ask whether a channel you follow is in the line-up.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">View the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Movie & series posters: drifting strip */}
      <section className="section section--tight" aria-labelledby="posters-title">
        <div className="container">
          <SectionHead eyebrow="Movies & series on demand" title="Posters from a 200,000+ title library" id="posters-title">
            Films and box sets sit beside live TV in the same app. These covers drift past the way they do in the on-demand section, and the [features page](/features/) explains how the library is organised.
          </SectionHead>
        </div>
        <PosterStrip />
      </section>

      {/* Content sections */}
      <section className="section section--alt" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What is on" title="Live TV and on-demand, neatly sectioned" id="cats-title">
            Sport, films, news, family viewing and world TV each get their own corner, so tonight’s match or the next episode is never more than a few clicks away.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Plan builder */}
      <section className="section" id="build" aria-labelledby="build-title">
        <div className="container">
          <div className="build-intro">
            <Reveal>
              <span className="eyebrow">Plan builder</span>
              <h2 id="build-title">Size the plan to your household</h2>
              <p className="lead">
                On a two or three screen plan the match can run in the lounge, a series in the bedroom and cartoons on a tablet, all signed in with one FlashlineTV login. Try the builder below and send your pick to us with one tap.
              </p>
              <ul className="check-list">
                <li><Icon name="check" /> <span>Two screens cost 10% less than two separate single-screen plans</span></li>
                <li><Icon name="check" /> <span>Install the app on any number of devices; the screen count is how many play at the same moment</span></li>
                <li><Icon name="check" /> <span>Not sure yet? The <Link href="/blog/choose-iptv-plan/">plan guide</Link> works through the sums</span></li>
              </ul>
            </Reveal>
            <Reveal className="build-intro__media">
              <div className="media-frame media-frame--tilt">
                <Image
                  src="/images/sections/fl-three-screens.webp"
                  alt="Illustration of one FlashlineTV login playing on a TV, a laptop and a phone at once"
                  width={1200}
                  height={800}
                  sizes="(max-width: 900px) 100vw, 540px"
                />
              </div>
            </Reveal>
          </div>
          <PlanFinder />
        </div>
      </section>

      {/* Devices */}
      <section className="section section--alt" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="Runs on the screens in your home" id="devices-title">
            Use FlashlineTV on a [Fire TV Stick](/installation/firestick/), a [Samsung](/installation/samsung-tv/) or [LG](/installation/lg-tv/) Smart TV, [Android TV](/installation/android-tv/), Apple TV, a MAG box, a phone, a tablet or a computer. Each one has a step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">Every supported device <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Install guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Build your own IPTV business with FlashlineTV</h2>
              <p className="lead">
                Buy credits in bulk, create client lines from your own panel and set your own retail prices. One credit equals one month on one connection, and packs start at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">See the reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>Your own panel</strong> to create, renew and follow client lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit bundles</strong> from {packs[0].credits} up to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A profit calculator</strong> inside the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>A direct WhatsApp chat</strong> with the FlashlineTV team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ: heading on the left, numbered questions on the right */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="Questions to ask before you subscribe" id="faq-title">
              Quick answers to what people ask us most. The [full FAQ](/faq/) and the [support centre](/support/) go deeper.
            </SectionHead>
            <div className="faq-foot">
              <p>Something else on your mind?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Message the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Two long reads on getting IPTV right" id="blog-title">
            Hands-on articles by the FlashlineTV team, one on choosing a plan and one on stopping buffering. The whole [blog](/blog/) is two clicks away.
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.slice(0, 3).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Your first channel is a message away"
        text="Pick a plan now, or [request a free trial](/free-trial/) and check the picture on your own TV before you decide."
        primary={{ href: '/pricing/', label: 'View FlashlineTV plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
