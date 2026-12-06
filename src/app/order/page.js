import OrderForm from '@/components/OrderForm';
import { JsonLd, PageHero } from '@/components/ui';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'FlashlineTV | Order IPTV Online: Plan, Screens & Device';
const description =
  'FlashlineTV order form: choose 3, 6 or 12 months, 1 to 3 screens and your device, then finish in a WhatsApp chat. Each plan includes 4K, a TV guide and 24/7 help.';
const path = '/order/';

export const metadata = buildMetadata({ title, description, path });

export default function OrderPage() {
  const crumbs = [
    { name: 'Pricing', path: '/pricing/' },
    { name: 'Order', path },
  ];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Order"
        title="Place your FlashlineTV (Flashline TV) order"
        lead="Choose a plan length, a screen count and your device, and this form writes the WhatsApp message for you. A team member then confirms the total, the payment and the activation in the chat. Prefer to compare first? Look at [every price](/pricing/) or read the [refund policy](/refund-policy/)."
      />
      <section className="section">
        <div className="container">
          <OrderForm />
        </div>
      </section>
    </>
  );
}
