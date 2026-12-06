/** Marketing content blocks. Every claim in this file must stay accurate for FlashlineTV. */

/**
 * Content areas (homepage grid + /channels/).
 * No per-area channel counts: only the confirmed totals are published.
 */
export const categoryTabs = [
  { id: 'all', label: 'All areas' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Films & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, league by league', text: 'Weekly rounds, continental cups and international windows, each fixture visible in the guide before kick-off.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NHL, NBA, MLB and NFL', text: 'Sports networks plus game-by-game channels, so one fixture is easy to spot in a crowded night of action.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Racing and fight nights', text: 'Grand prix weekends, paddock coverage, boxing cards and MMA events grouped together for the dates they run.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A wide film library', text: 'Recent releases, older favourites and genre shelves across 200,000+ titles, each with artwork, a rating and a synopsis.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Whole series on demand', text: 'Seasons and episodes are laid out in order, so you can begin at the pilot or pick up exactly where you stopped.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'Separate 4K shelves', text: 'Ultra HD channels and titles have their own groups, with Full HD alternatives beside them for slower lines and older screens.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News around the clock', text: 'National and international news channels on air all day, from the morning bulletin to live coverage of a breaking story.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'Big networks and their regional stations sorted by city, each one showing what is on now and what follows.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentary, music and lifestyle', text: 'Travel, food, reality, nature and music channels for the evenings without a big fixture.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Channels for kids', text: 'Cartoon and children’s channels sit in their own groups, and most player apps let you keep them apart from adult sections.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Family film nights', text: 'Animated features and family-friendly films on demand, ready for a weekend afternoon on the sofa.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'TV in the languages you speak', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, so a bilingual home can watch in both languages.' },
];

export const steps = [
  { n: 1, title: 'Choose screens and months', text: 'Pick 1, 2 or 3 screens and a 3, 6 or 12-month term on the [pricing page](/pricing/), or ask for a [free trial](/free-trial/) first.', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Message us on WhatsApp', text: 'Your choice opens as a ready-written chat. Once payment is agreed, your [Xtream, M3U or MAG details](/support/getting-started/#what-you-receive) arrive in the same conversation.', href: '/order/', cta: 'Use the order form' },
  { n: 3, title: 'Sign in and press play', text: 'Follow the [install guide for your device](/installation/), enter your login and the channel list loads. If you hit a snag, the team is online.', href: '/installation/', cta: 'Browse the guides' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

/**
 * Real player screenshots supplied by the owner (D:/iptv img/tv): app title bar
 * cropped, upscaled to 1920px wide and served without re-compression.
 * Captions describe only what is visible; channels come from all over the world.
 */
export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Live sports' },
  { id: 'live', label: 'Live TV & news' },
  { id: 'vod', label: '4K movies & series' },
];

const S = (name) => `/images/player/${name}.webp`;

/** Size of each processed screenshot. */
const SIZE = {
  'fl-series-wall': [1920, 952], 'fl-anime-shelf': [1920, 951], 'fl-family-shelf': [1920, 951],
  'fl-gridiron-night': [1920, 951], 'fl-hoops-final': [1920, 946], 'fl-diamond-live': [1920, 946],
  'fl-aerial-bulletin': [1920, 950], 'fl-sky-studio': [1920, 946], 'fl-paddock-talk': [1920, 946],
  'fl-ucl-night': [1920, 952], 'fl-ucl-day': [1920, 950], 'fl-drama-preview': [1920, 918],
  'fl-morning-show': [1920, 980], 'fl-saturday-feature': [1920, 971], 'fl-ice-hockey': [1920, 968],
  'fl-news-desk': [1920, 974],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

export const screens = [
  { id: 'gridiron', cat: 'sport', tag: 'Football', image: S('fl-gridiron-night'), title: 'Game day under the lights', text: 'A college football play at the line of scrimmage, with a group of sports channels and their kick-off times beside it.' },
  { id: 'series-wall', cat: 'vod', tag: '4K series', image: S('fl-series-wall'), title: 'A shelf of 4K series', text: 'An Ultra HD series section with poster art, year and score on every tile and a long list of groups on the left.' },
  { id: 'ice-hockey', cat: 'sport', tag: 'Hockey', image: S('fl-ice-hockey'), title: 'Ice hockey with the timeline below', text: 'A live hockey game in the player, a sports group on the side and the programme timeline running along the bottom.' },
  { id: 'diamond', cat: 'sport', tag: 'Baseball', image: S('fl-diamond-live'), title: 'One channel for every ball game', text: 'A baseball package where each game has its own channel named after the teams, with a batter mid-swing in the preview.' },
  { id: 'morning', cat: 'live', tag: 'Networks', image: S('fl-morning-show'), title: 'Local stations, city by city', text: 'Regional stations of a major network listed by city, a breakfast show on screen and the guide showing what comes next.' },
  { id: 'hoops', cat: 'sport', tag: 'Basketball', image: S('fl-hoops-final'), title: 'Basketball, game by game', text: 'Separate channels for each matchup, with the player showing the end screen after a summer-league game.' },
  { id: 'anime', cat: 'vod', tag: 'Anime', image: S('fl-anime-shelf'), title: 'An anime library on demand', text: 'A poster grid of anime series, mixing long-running names with newer seasons, each dated and scored.' },
  { id: 'ucl-night', cat: 'sport', tag: 'Soccer', image: S('fl-ucl-night'), title: 'Club football on replay', text: 'A replay channel for European club matches, with the clock and scoreline in the corner of the picture.' },
  { id: 'drama', cat: 'live', tag: 'Premium', image: S('fl-drama-preview'), title: 'Premium drama channels', text: 'A premium entertainment group with a period drama playing in the preview and sister channels listed beside it.' },
  { id: 'family-shelf', cat: 'vod', tag: 'Family', image: S('fl-family-shelf'), title: 'Family and animated series', text: 'A family section sorted by date added, with artwork for live-action and animated shows across the grid.' },
  { id: 'paddock', cat: 'sport', tag: 'Motorsport', image: S('fl-paddock-talk'), title: 'Race weekend from the paddock', text: 'A motorsport group with channels in several languages, here showing a trackside interview before the race.' },
  { id: 'aerial', cat: 'live', tag: 'World news', image: S('fl-aerial-bulletin'), title: 'International news bulletins', text: 'A news group of all-day channels, each listing its current programme next to the live picture.' },
  { id: 'saturday', cat: 'live', tag: 'Local TV', image: S('fl-saturday-feature'), title: 'Weekend features on regional TV', text: 'A regional station airing a Saturday feature from a country store, with upcoming shows lined up in the guide.' },
  { id: 'ucl-day', cat: 'sport', tag: 'Soccer', image: S('fl-ucl-day'), title: 'Full-match replays', text: 'Another club football replay, with an afternoon match in progress and the score at the top of the screen.' },
  { id: 'studio', cat: 'sport', tag: 'Sports TV', image: S('fl-sky-studio'), title: 'Numbered sports channels', text: 'A premium sports package listed channel by channel, with a studio analysis show on air in the player.' },
  { id: 'news-desk', cat: 'live', tag: 'News', image: S('fl-news-desk'), title: 'News networks by city', text: 'A group of local news channels from US cities, a live bulletin playing and a timeline guide under the player.' },
];

/** Headline numbers (confirmed facts only; see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'films & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'guide included' },
  { icon: 'screens', value: '1–3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'help on WhatsApp' },
  { icon: 'globe', value: 'USA · CA · EU', label: 'home markets' },
];

export const features = [
  { icon: 'spark', title: 'Crisp 4K when you can', text: 'Many channels and titles stream in 4K Ultra HD and the rest in Full HD. The result also depends on the source, your device and [your internet line](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'An electronic programme guide', text: 'The [EPG](/support/troubleshooting/#empty-guide) loads in supported apps, so you can read tonight’s schedule instead of hopping between channels.' },
  { icon: 'devices', title: 'Nothing new to buy', text: 'Install a player app on a [device you already own](/devices/): Fire TV, Smart TV, Apple TV, MAG, phone, tablet or computer.' },
  { icon: 'doc', title: 'Xtream, M3U or MAG', text: 'Pick the sign-in your app likes best. [Login types explained](/support/getting-started/#what-you-receive) shows which one fits which player.' },
  { icon: 'grid', title: 'A tidy, grouped line-up', text: 'Sport, news, films, kids and world TV are grouped by type and country, which keeps the [channel line-up](/channels/) simple to browse.' },
  { icon: 'screens', title: 'One, two or three screens', text: 'Choose how many devices stream together. Install the app on as many as you like; your [plan’s screen count](/pricing/) is what plays at once.' },
  { icon: 'chat', title: 'People, not a ticket queue', text: 'Message the [help team](/support/) at any hour. A person looks at your actual setup and answers with a fix.' },
  { icon: 'gift', title: 'A free trial on request', text: 'Ask for a [free trial](/free-trial/) and judge the picture on your own TV and connection before you pay.' },
];

/** Short reassurances shown with the plans. */
export const promises = [
  { icon: 'gift', title: 'Try it before paying', text: 'A [free trial](/free-trial/) lets you watch FlashlineTV on your own screen first.' },
  { icon: 'plans', title: 'Best-value plans, in plain sight', text: '[Every plan](/pricing/) shows its total, its length and its screens. No contract and no add-ons.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault blocks playback and support cannot fix it, the [refund policy](/refund-policy/) covers the first 5 days.' },
  { icon: 'globe', title: 'Built for three regions', text: 'Made for viewers in the USA, Canada and Europe, with channels collected from every part of the world.' },
];
