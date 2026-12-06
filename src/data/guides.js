import { devices } from './devices';

/**
 * Setup guides, one per supported device.
 * Steps stay app-neutral on purpose: the FlashlineTV team says which sign-in
 * type applies to each customer (Xtream Codes, M3U playlist or MAG portal)
 * and which player app currently suits their hardware.
 */

const loginStep = {
  title: 'Enter your FlashlineTV sign-in',
  body: 'Use the [login type](/support/getting-started/#what-you-receive) we sent you, either Xtream Codes (server address, username, password) or an M3U playlist link. Type each field with care, because logins are case-sensitive and an extra space after the password is the most frequent reason for a “login failed” message.',
};

const firstLoadStep = {
  title: 'Let the first sync finish, then pick favourites',
  body: 'The first time you sign in, the app downloads the channel list and the programme guide, which may take a minute or two. When it ends, open any group, start a channel and star the ones you watch daily so they appear at the top.',
};

const sharedRequirements = [
  'A live FlashlineTV plan or free trial, plus the sign-in details sent to you on WhatsApp',
  'A stable internet connection (on a TV, a network cable is steadier than Wi-Fi)',
  'A little free storage on the device for one player app',
];

const sharedFixes = [
  {
    q: 'The app says my login is wrong',
    a: 'Enter the details by hand instead of pasting. Look out for capital letters and for a zero typed as the letter O, and check that the server address begins with “http://” and finishes with its port number. If it is still refused, send a screenshot through the [contact page](/contact/).',
  },
  {
    q: 'Channels stall or buffer',
    a: 'Restart the device and the router, use a cable if you can, and pause large downloads on the same network. Also confirm you are inside the screen limit of [your plan](/pricing/). The [buffering guide](/blog/fix-iptv-buffering/) walks through every check in order.',
  },
  {
    q: 'The TV guide shows nothing',
    a: 'Guide data sometimes lands a few minutes after the first sign-in. If it stays empty, look for “Refresh EPG” or “Update guide” in the app settings. More ideas are in the [guide troubleshooting tips](/support/troubleshooting/#empty-guide) and on the [troubleshooting page](/support/troubleshooting/).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick turns almost any TV with an HDMI port into a FlashlineTV screen. Download one player from the Amazon Appstore, enter your [login](/support/getting-started/#what-you-receive) once, and your channel list is waiting each time the TV starts.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition TV signed in to an Amazon account'],
    steps: [
      { title: 'Choose Find, then Search', body: 'From the Fire TV home screen, move to Find and select Search. Alternatively, hold the microphone button and say the name of the player our team suggested.' },
      { title: 'Install the player', body: 'Open the app page, press Get or Download, and wait until the button turns to Open. Unsure which player to choose? [Message us](/contact/) before installing anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player stutters or shuts itself', a: 'Go to Settings → Applications → Manage Installed Applications, select the player and choose Clear cache, then Force stop. Restart through Settings → My Fire TV → Restart. A stick that is almost full is the usual culprit, so delete apps you do not use.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, plus Chromecast with Google TV and NVIDIA Shield, install players straight from Google Play. Once you are signed in, FlashlineTV behaves like a built-in TV app, and the same login also works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Open Google Play', body: 'On Google TV, go to the Apps tab and choose Search for apps. On older Android TV models, launch the Google Play Store from the row of apps.' },
      { title: 'Install the player', body: 'Search for the player our team named (or see the [getting started page](/support/getting-started/)), press Install and then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app freezes on its start screen', a: 'Open Settings → Apps, pick the player and clear its cache and data. Restart through Settings → System → Restart and sign in again.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen and have their own store with several IPTV players. Some let you type your FlashlineTV details on the TV, while others show a device code that you activate on the player’s website. The route for [LG TVs](/installation/lg-tv/) is very similar.',
    requirements: ['A Samsung Smart TV (Tizen) connected to the internet and signed in to a Samsung account'],
    steps: [
      { title: 'Go to Apps in Smart Hub', body: 'Press Home on your remote, move to Apps and use the magnifier to look for the player our team named.' },
      { title: 'Install, then launch', body: 'Select Install, then Open. If the app shows a device ID or MAC address rather than a sign-in screen, write it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps that use a device code, visit the player’s website on a phone or computer, enter the code, and add your FlashlineTV M3U link or Xtream details there. Other apps accept the sign-in directly on the TV. You can also send the code to the [FlashlineTV team](/contact/) to have it checked.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'I cannot find the player in the store', a: 'App lists differ by country and model year. Ask us for an alternative that runs on your set, or plug a [Firestick](/installation/firestick/) into an HDMI input as an easy workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs use webOS and the LG Content Store. Install a player from there and FlashlineTV plays right on the TV with no extra box. The steps are close to those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store, which some models simply call Apps.' },
      { title: 'Download the player', body: 'Search for the player we suggested, select Install, and start it from the home bar once it is ready.' },
      { title: 'Register the TV or sign in', body: 'If the app displays a MAC address or device key, register it on the player’s website together with your FlashlineTV playlist. Otherwise, type your login on the TV itself.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Fast sport looks choppy', a: 'Switch off TruMotion (motion smoothing) in the picture settings and use a network cable if you can. The [buffering guide](/blog/fix-iptv-buffering/) explains why a wired link is steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, FlashlineTV runs inside an App Store player controlled with the Siri Remote, which makes one of the tidiest living-room setups. Guides for the other devices are collected on the [setup guides page](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K running an up-to-date tvOS'],
    steps: [
      { title: 'Launch the App Store', body: 'From the home screen, open the App Store and choose Search.' },
      { title: 'Get the player', body: 'Look up the player we named, select Get, and open it when the download finishes.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not start after a tvOS update', a: 'Hold the TV button and choose Restart, or use Settings → System → Restart. If that does not help, remove the app and install it again, and [tell us](/contact/) if it keeps happening.' },
    ],
  },
  mag: {
    intro:
      'A MAG box does not need an app at all. It loads FlashlineTV from a portal that recognises the box by its MAC address. We attach the box to your plan and send a [portal address](/support/getting-started/#what-you-receive) for you to enter in the settings.',
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address on the label under the box (normally beginning 00:1A:79)'],
    steps: [
      { title: 'Send us the MAC address', body: 'Copy the MAC address from the label and send it to FlashlineTV [on WhatsApp](/contact/). We link it to your plan and reply with your portal URL.' },
      { title: 'Find the portal settings', body: 'On the box, go to Settings → System settings → Servers → Portals.' },
      { title: 'Enter the portal', body: 'Name Portal 1 “FlashlineTV”, type the portal URL exactly as we sent it and press OK to save.' },
      { title: 'Restart the box', body: 'Select Restart portal, or unplug the box for ten seconds. Your FlashlineTV channel list loads while it starts.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” appears at start-up', a: 'Compare the MAC address you sent with the label one character at a time, check the portal URL for typing mistakes and restart. [Login types explained](/support/getting-started/#what-you-receive) describes how portal logins work.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, FlashlineTV goes with you on iPhone and iPad, from the kitchen to the garden to a hotel room abroad. At home it pairs nicely with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad running a recent iOS or iPadOS'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: show it on the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Center and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: 'Open Settings → Mobile Data (Cellular) and allow the player to use data. Live TV uses a lot, so the [buffering guide](/blog/fix-iptv-buffering/) includes ways to keep usage down.' },
    ],
  },
  android: {
    intro: 'Google Play has plenty of IPTV players for Android phones and tablets, so FlashlineTV can come along wherever you have a [steady connection](/blog/fix-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Get a player', body: 'Open Google Play, search for the player we suggested and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If your player supports Chromecast, tap the cast icon while a channel plays to send it to your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen turns off', a: 'Go to Settings → Apps → your player → Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC you can use a dedicated IPTV player from the Microsoft Store, or open your playlist in a media player such as VLC. The [Mac guide](/installation/mac/) is almost the same.',
    requirements: ['A PC with Windows 10 or Windows 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Open the playlist', body: 'In an IPTV player, sign in as described in the next step. In VLC, choose Media → Open Network Stream, paste your [M3U link](/support/getting-started/#what-you-receive) and press Play.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, press Ctrl + L to see the whole playlist. A dedicated IPTV player adds groups, favourites and the programme guide.' },
    ],
    troubleshooting: [
      { q: 'VLC only plays a single channel', a: 'Open View → Playlist (Ctrl + L) to list all channels and switch between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch FlashlineTV in a native Mac App Store player or open the playlist in VLC, much like on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac running a recent macOS'],
    steps: [
      { title: 'Choose a player', body: 'Install the player we suggested from the Mac App Store, or download VLC from its official website.' },
      { title: 'Open the playlist', body: 'In an IPTV player, type your FlashlineTV login. In VLC, choose File → Open Network, paste your [M3U link](/support/getting-started/#what-you-receive) and click Open.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, go to Window → Playlist to list every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS blocks the app from opening', a: 'Apps from outside the App Store may need approval in System Settings → Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if you are unsure.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player app suits ${d.short}?`,
          a: 'Player apps change often, so the [Flashline TV team](/contact/) recommends one that runs well on your exact model at the moment. Ask on WhatsApp whenever you like.',
        },
        {
          q: `Does one plan cover ${d.short} and my other devices?`,
          a: 'Yes. Install the player on all the devices you own. How many may play at once depends on the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
