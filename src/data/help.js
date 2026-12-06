/**
 * Support centre: topics and short articles.
 * Each topic has its own page (/support/<id>/); articles are anchored
 * sections (#<slug>) so search results can jump straight to them.
 * Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'FlashlineTV | Getting Started: Ordering, Login & First Setup',
    metaDescription: 'FlashlineTV getting started: choose a plan, receive your Xtream, M3U or MAG login, install a player and watch 50,000+ channels in 4K. Help is on WhatsApp 24/7.',
    intro: 'Everything for your first day, from choosing a plan to watching the first channel.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How ordering works',
        body: [
          'Pick your screens and plan length on the [pricing page](/pricing/) or use the [order form](/order/). Both open WhatsApp with your choice already written, so all that is left is pressing send.',
          'A team member replies in the chat, confirms the price and the way to pay, and then switches your line on. The website itself never takes a payment.',
        ],
      },
      {
        slug: 'what-you-receive',
        title: 'Which login you receive',
        body: [
          'You get one of three sign-in types: an **Xtream Codes** login (server address, username and password), an **M3U playlist link**, or a **MAG portal** address for MAG boxes.',
          'Most current players like Xtream Codes best, since it brings the channel groups, the TV guide and the on-demand library in together. An M3U link is accepted by almost any player, and a MAG portal is only for MAG boxes.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Choosing a player app',
        body: [
          'FlashlineTV runs inside player apps made by other companies. Which one suits you depends on your device, so the team suggests a player that behaves well on your model right now.',
          'Once it is installed, follow the [guide for your device](/installation/). The player can be on many devices; your plan sets how many play at once.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Your first sign-in',
        body: [
          'Type the details exactly as we sent them. Logins are case-sensitive, and a space at the end causes an error. The first sync downloads the channel list and the guide, which can take a minute or two.',
          'When it ends, star the channels you watch every day so they show up first.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial works',
        body: [
          'Complete the [free trial form](/free-trial/) with your device, your player and the channels you want to test. It opens WhatsApp with your answers ready to send.',
          'The team sends test access in the chat. It costs nothing, and you only choose a plan if you like what you see. The [plan guide](/blog/choose-iptv-plan/) lists what is worth checking.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'FlashlineTV | Troubleshooting: Buffering, Login & Guide Fixes',
    metaDescription: 'FlashlineTV troubleshooting: quick fixes for buffering, a rejected login, an empty TV guide, a channel that will not start and apps that crash. WhatsApp help 24/7.',
    intro: 'Quick fixes for the problems we hear about most. If they do not work, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels buffer or freeze',
        body: [
          'Restart the device and the router, and swap Wi-Fi for a network cable if possible. Pause downloads, game updates and other streams in the house.',
          'Make sure you are inside the screen limit of your plan: a phone or second TV left playing counts too. The [buffering guide](/blog/fix-iptv-buffering/) covers every check in turn.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The player rejects the login',
        body: [
          'Enter the details again by hand. Watch for capital letters, a zero typed as the letter O, and a missing “http://” or port number in the server address.',
          'If the error remains, send a photo of it to the [team](/contact/). We can check your line and send the details again.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide is empty',
        body: [
          'Guide data often arrives a few minutes after the first sign-in. Look for “Refresh EPG” or “Update guide” in the player settings and run it once.',
          'Some players load the guide only with an Xtream Codes login. If you use an M3U link, ask us whether switching the login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'A single channel will not play',
        body: [
          'Try two or three other channels. If they play, the fault is limited to that channel, so send us its exact name and group.',
          'If nothing plays, restart the player and the router and go through the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free up some storage. On a Firestick, a full stick is the most common cause.',
          'If it still closes, reinstall the player or ask the team for a different app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'FlashlineTV | Billing Help: Renewals, Extra Screens & Refunds',
    metaDescription: 'FlashlineTV billing help: how renewals, extra screens and the 5-day refund window work. Plans start at $35 for 1 to 3 screens and never renew automatically.',
    intro: 'Renewing, adding screens, refunds and keeping your login private.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing your plan',
        body: [
          'Nothing renews on its own, because this website stores no card details. Message the team before your plan ends and pick the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Need one more screen? Send your current plan details to the [team](/contact/) and we will explain how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Refunds',
        body: [
          'If a technical fault stops you watching and support cannot fix it within 5 days of purchase, you may request a refund. The conditions are set out in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is for your own household. Do not post it online or pass it on outside your home: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
