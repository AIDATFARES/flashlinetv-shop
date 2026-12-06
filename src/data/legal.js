import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that describe how this website really works (no
 * customer accounts, no tracking cookies, no payments on the site; forms only
 * prepare a WhatsApp message). Bracketed placeholders mark details the
 * operator still has to supply. Have them reviewed, ideally by a lawyer;
 * while `legalReviewed` is false every page shows a "draft" notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-06';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“FlashlineTV”, “we”, “us”)` : 'FlashlineTV (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what} — to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'FlashlineTV | Terms of Service: Orders, Screens & Fair Use',
    metaDescription: 'FlashlineTV terms of service in plain English: how orders and activation work, screen limits, household use, refunds and support, so you know the rules before you subscribe.',
    description: 'The rules that apply when you browse this website or take out a FlashlineTV (Flashline TV) plan.',
    sections: [
      { h: '1. Who these terms apply to', p: [`These terms apply to everyone who visits ${domain} and to every subscription provided by ${operator}. By placing an order you agree to them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. The service', p: ['FlashlineTV offers access to an internet television service. After your order is confirmed we send sign-in details, which you enter in a compatible player app built by another company. We do not make, sell or control those apps.', 'Channels and on-demand titles change from time to time. If one channel matters a lot to you, ask [the team](/contact/) before paying, or request a [free trial](/free-trial/).'] },
      { h: '3. How to order and pay', p: ['You order by messaging us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which only prepare that message. No payment is taken on this website.', facts.paymentMethods.length ? `The payment methods we accept are: ${facts.paymentMethods.join(', ')}.` : 'In the chat, the team explains which payment methods are available when you order.'] },
      { h: '4. Screens and household use', p: ['Each plan lets a fixed number of screens play at the same moment. The player may be installed on more devices, but no more than that number can stream together.', 'Your login is for your own household. Sharing it outside your home, reselling it or posting it publicly is not allowed, and a line used that way can be suspended. The only permitted route to resell is the official [reseller program](/reseller/).'] },
      { h: '5. Lawful and fair use', p: ['You agree not to use the service for anything unlawful, not to disrupt it, not to record or pass on its streams, and not to bypass its technical limits.'] },
      { h: '6. Refunds', p: ['Requests for money back are dealt with under our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We aim to keep the service steady, but how it performs for you also depends on matters outside our control, such as your internet line, your device and third-party apps. We cannot guarantee that it will never be interrupted.'] },
      { h: '8. Copyright', p: ['We respect the rights of content owners. How to raise a concern is explained in our [DMCA & Copyright Policy](/dmca/).'] },
      { h: '9. Liability', p: ['To the extent the law permits, FlashlineTV is not responsible for indirect or consequential losses arising from use of the service. Nothing in these terms limits your statutory consumer rights.'] },
      { h: '10. Changes to these terms', p: ['We may amend these terms from time to time. The date at the top of this page tells you which version is current.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Get in touch', p: [`Questions about these terms can be sent to us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'FlashlineTV | Privacy Policy: What We Keep and Why',
    metaDescription: 'FlashlineTV privacy policy: no user accounts or tracking cookies, forms that only open WhatsApp, the small amount of subscription data we keep and how to use your data rights.',
    description: 'What this website and the FlashlineTV team collect, why we collect it and the choices you have.',
    sections: [
      { h: '1. Who handles your data', p: [`This policy explains how ${operator} deals with personal data when you visit ${domain} or contact us. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. Data collected on the website', p: ['The website has no customer accounts and does not save what you type into forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms work inside your browser and open WhatsApp with a ready-made message. Nothing is sent from your device until you press send in WhatsApp.', 'Our hosting provider may process ordinary technical data, such as your IP address, browser type and the pages you request, in order to deliver the site safely.'] },
      { h: '3. Cookies and browser storage', p: ['We do not use advertising or analytics cookies. The site keeps a single session setting in your browser so that the WhatsApp tip stays closed after you dismiss it. If this changes, we will update the policy and ask for consent where it is required.'] },
      { h: '4. WhatsApp conversations', p: ['When you message us on WhatsApp we can see your phone number, profile name and the messages themselves. We use them to answer you, process your order and provide support. WhatsApp is operated by WhatsApp LLC / Meta, and its own privacy policy governs how messages are handled.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is needed: your contact number, your plan and its start and end dates and, for MAG boxes, the device MAC address.'] },
      { h: '6. How long we keep it', p: ['Subscription and support records are held for as long as they are needed to run the service and meet legal obligations, and are then deleted.'] },
      { h: '7. Sharing', p: ['We do not sell personal data. It is shared only with providers who are necessary to operate the service, or when the law requires it.'] },
      { h: '8. Your rights', p: [`To view, correct or delete your data, write to us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you more rights.`] },
      { h: '9. Updates', p: ['This policy may be updated. The “last updated” date at the top shows the version in force.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'FlashlineTV | Refund Policy: 5-Day Technical Guarantee',
    metaDescription: 'FlashlineTV refund policy: report a technical fault within 5 days of purchase and, if support cannot fix it, ask for your money back. Steps and conditions explained in full.',
    description: 'When a FlashlineTV subscription is eligible for a refund and how to request one.',
    sections: [
      { h: '1. Before you buy', p: ['Read the [setup guide](/installation/) for your device and check with the team about compatibility or specific channels before paying. A [free trial](/free-trial/) is available on request and avoids most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault prevents you from using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. Should we be unable to solve it in that time, you may request a refund.` : 'The team confirms the refund period in writing when you order.', 'To request one, message us on [WhatsApp](/contact/) with your order details and a brief description of the fault.'] },
      { h: '3. When no refund is due', p: ['Refunds apply to faults on our side that support cannot resolve. They are normally not given when the cause is an internet connection below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Let us try to fix it first', p: ['Most issues, such as [login errors](/support/troubleshooting/#login-error), choosing a player or [buffering](/blog/fix-iptv-buffering/), are solved quickly. Please allow the team to help before a refund is processed.'] },
      { h: '5. How refunds are paid', p: ['Approved refunds are returned by the original payment method wherever possible. The time it takes depends on that method.'] },
      { h: '6. Your statutory rights', p: ['This policy does not reduce any rights you have under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'FlashlineTV | DMCA & Copyright Policy: Notices & Counter-Notices',
    metaDescription: 'FlashlineTV DMCA and copyright policy: how rights holders submit a notice, what it must include, how counter-notices work and how repeat infringement is treated.',
    description: 'How rights holders can report a copyright concern to FlashlineTV and how counter-notices are handled.',
    sections: [
      { h: '1. Our approach', p: ['FlashlineTV respects the rights of content owners and expects its customers to do the same. We look at every copyright notice and act on valid ones, which may include removing or disabling access to the material concerned.'] },
      { h: '2. Submitting a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. A notice should contain:`], list: ['The physical or electronic signature of the rights holder or of someone authorised to act on their behalf', 'The copyrighted work you believe has been infringed', 'The material or channel in question, described well enough for us to locate it', 'Your full name, postal address, telephone number and email address', 'A statement made in good faith that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you are entitled to act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you think material was removed by mistake, you may reply with a counter-notice that gives your contact details, describes the material, states under penalty of perjury that it was removed in error, and accepts the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringement', p: ['We may suspend or close the subscriptions of users who infringe copyright more than once.'] },
      { h: '5. Trademarks', p: ['Names of devices, apps and channels on this website belong to their owners and appear only to describe [compatibility](/devices/). Mentioning them does not imply endorsement.'] },
    ],
  },
};
