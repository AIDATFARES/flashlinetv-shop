export const faqCategories = [
  {
    id: 'basics',
    title: 'About FlashlineTV',
    items: [
      { q: 'Is it written FlashlineTV, Flashline TV or Flash Line TV?', a: 'All three point to the same service. The official spelling is FlashlineTV, one word, and you will also see people type Flashline TV, Flash Line TV, Flashline IPTV or FlashlineTV IPTV. Whichever way you search, you will find the same [plans](/pricing/) and the same team.' },
      { q: 'What is FlashlineTV?', a: 'FlashlineTV is an IPTV subscription, which means television that arrives over your internet line instead of a cable or a dish. Live channels and a library of movies and series play in a player app on your TV, stick, phone or computer. You type in one login and the whole line-up appears. Each common device has its own [setup guide](/installation/).' },
      { q: 'What do I get with a plan?', a: 'Every plan includes 50,000+ live channels and 200,000+ movies and series, grouped by country and type, in 4K and Full HD, along with an EPG TV guide. The [channels page](/channels/) shows how it is arranged.' },
      { q: 'Do I need an aerial, a dish or a set-top box?', a: 'No. FlashlineTV runs on your broadband alone. All you need is a [supported device](/devices/), a player app and the login we send you.' },
      { q: 'Is there a free trial?', a: 'Yes. Send a [free trial request](/free-trial/) and the team replies on WhatsApp with test access, so you can judge the picture on your own TV and connection before paying.' },
      { q: 'Where is FlashlineTV meant to be used?', a: 'It is made for homes in the USA, Canada and Europe, and its line-up includes channels from all over the world. Based somewhere else? [Message the team](/contact/) and you will get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long can a plan last?', a: 'You can choose 3, 6 or 12 months, with 1, 2 or 3 screens playing together. The [pricing page](/pricing/) lists every price with its monthly equivalent.' },
      { q: 'What counts as a screen?', a: 'One screen is one device playing at a given moment. The app can be installed on as many devices as you wish; the plan decides how many may stream at the same time.' },
      { q: 'Are two screens cheaper than two separate plans?', a: 'Yes, by 10%. A two-screen plan costs 10% less than two single-screen plans of the same length.' },
      { q: 'Can I add a screen or renew later?', a: 'In most cases, yes. [Contact us](/contact/) with your current plan and the team will explain how to add a screen or extend.' },
      { q: 'Will my plan renew by itself?', a: 'No. The website holds no card details, so nothing is billed automatically. You decide when to renew, through WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'What can I watch it on?', a: 'Amazon Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. See the [devices page](/devices/) for details.' },
      { q: 'Which player app should I use?', a: 'It depends on your device. At ordering time the team suggests a player that runs well on your model today, and [login types explained](/support/getting-started/#what-you-receive) shows what each kind of app needs.' },
      { q: 'Does it work away from home?', a: 'Yes. The login works on any internet connection, at home or travelling, as long as you stay within the number of screens on your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and signing in',
    items: [
      { q: 'How do I receive my login?', a: 'After your order is confirmed, the team sends Xtream Codes details, an M3U playlist link or a MAG portal address in the WhatsApp chat. [Login types explained](/support/getting-started/#what-you-receive) describes each one.' },
      { q: 'Is setting it up difficult?', a: 'Not at all. Install a player, enter your details and wait for the first load. Every [setup guide](/installation/) takes a few minutes, and the team can walk you through it live.' },
      { q: 'Is there a TV guide?', a: 'Yes. The EPG programme guide is included and shows in apps that support it, listing what is on now and next. If it looks empty, the [guide troubleshooting tips](/support/troubleshooting/#empty-guide) help.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the [pricing page or order form](/order/). The team confirms payment options and activates your line in the WhatsApp chat. This website never takes a payment.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault stops you watching and the team cannot fix it within 5 days of purchase, you can request a refund. The [refund policy](/refund-policy/) lists the conditions.' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'How much internet speed do I need?', a: 'About 10 Mbps per screen for Full HD and 25 Mbps or more per screen for 4K. A cable to the router is steadier than Wi-Fi. The [buffering guide](/blog/fix-iptv-buffering/) covers every check.' },
      { q: 'One channel will not load. What should I do?', a: 'Try two other channels to rule out your connection, restart the app, then [tell us the channel name](/contact/). The [troubleshooting page](/support/troubleshooting/) has more ideas.' },
      { q: 'When can I reach support?', a: 'At any hour. Real people answer WhatsApp messages 24/7 about installation, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[3],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[3].items[0],
  faqCategories[5].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Does the trial cost anything?', a: 'No. Testing FlashlineTV is free and no card details are needed. Your test access arrives in the WhatsApp chat.' },
  { q: 'What should I check during the trial?', a: 'Live channels, the programme guide and picture quality on your own device and connection. List the channels that matter most to you in the form, and read the [plan guide](/blog/choose-iptv-plan/) for other things worth testing.' },
  { q: 'What happens when the trial ends?', a: 'Nothing is charged. If you like it, choose a [plan](/pricing/) and the team activates it.' },
  { q: 'Can I trial on a MAG box?', a: 'Yes. Pick “MAG portal” in the form, then send the MAC address from the label under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'What does one credit buy?', a: 'One credit pays for one month on one client connection. A 12-month single-screen line takes 12 credits, and a 3-month two-screen line takes 6.' },
  { q: 'Who decides what my clients pay?', a: 'You do, based on your own market. The [profit calculator](/reseller/#calculator) gives a quick idea of your margin.' },
  { q: 'How do I get panel access?', a: 'Choose a credit bundle and send the request on WhatsApp. Once payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I look at the panel first?', a: 'Yes. Ask for a demo on WhatsApp and the team will show how lines are created and renewed.' },
  { q: 'Who helps my clients?', a: 'You are their first contact. FlashlineTV backs you, the reseller, on WhatsApp around the clock, and your clients can read the free public [setup guides](/installation/).' },
];
