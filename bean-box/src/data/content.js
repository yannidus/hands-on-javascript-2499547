export const NAV = [
  { href: '#machine', label: 'The Bean Box' },
  { href: '/story.html', label: 'Our Story', page: true },
  { href: '#coffee', label: 'Our Coffee' },
  { href: '#menu', label: 'Menu' },
  { href: '#locations', label: 'Locations' },
  { href: '#partner', label: 'Partner' },
];

export const IMAGES = {
  render: {
    src: '/img/bean-kiosk-render',
    alt: 'The Bean Box kiosk in deep green and gold: an illuminated sign, a white barista arm beside the touchscreen, a glass hopper full of coffee beans and the words Grown in Rwanda',
  },
  concept: {
    src: '/img/bean-kiosk-concept',
    alt: 'Front view of The Bean Box: the barista arm places a cup on the pickup shelf beside the menu screen',
  },
  espresso: {
    src: '/img/bean-cup-espresso',
    alt: 'A green Bean Box cup under an espresso spout, with roasted coffee beans on the drip tray',
  },
  autumn: {
    src: '/img/bean-cup-autumn',
    alt: 'A Bean Box takeaway cup on a wooden table among autumn leaves',
    position: 'center 55%',
  },
  cherries: {
    src: '/img/cherries',
    alt: '',
  },
  cupBeans: {
    src: '/img/brand-cup-beans',
    alt: 'A white Bean Box espresso cup on a bed of roasted coffee beans, beside a tamper and portafilter',
    position: 'center 60%',
  },
  espressoPour: {
    src: '/img/brand-espresso-pour',
    alt: 'Espresso pouring from a machine into a white Bean Box cup',
    position: '62% 50%',
  },
  highlands: {
    src: '/img/highlands',
    alt: '',
  },
  farm: {
    src: '/img/rwanda-farm',
    alt: 'Red and green coffee cherries ripening on a hillside farm, with mountains behind',
    label: 'Rwanda farm photo',
    position: 'center 62%',
  },
};

export const GALLERY = [
  { ...IMAGES.render, caption: 'The Bean Box: a full coffee bar behind glass.' },
  // Add back once /img/bean-kiosk-concept is supplied:
  // { ...IMAGES.concept, caption: 'The arm places each finished cup on the pickup shelf.' },
  { ...IMAGES.espressoPour, caption: 'A fresh shot, poured into a Bean Box cup.' },
  { ...IMAGES.espresso, caption: 'Pulled to order, straight into a Bean Box takeaway cup.' },
  { ...IMAGES.autumn, caption: 'Take it with you, wherever the day goes.' },
];

export const MACHINE_FEATURES = [
  { icon: 'robot', title: 'The Bean Box barista', text: 'Grind, brew and hand-off, fully automated.' },
  { icon: 'cup', title: 'Fresh every cup', text: 'Made to order, never pre-poured.' },
  { icon: 'box', title: 'Small footprint', text: 'A full coffee bar in one compact unit.' },
];

export const MACHINE_CHIPS = ['Self-serve', 'Fresh brew', 'Touch to order', 'Contactless'];

/** Drinks on the menu. Names only. */
export const MENU = ['Espresso', 'Americano', 'Cappuccino', 'Café Latte', 'Flat White', 'Mocha', 'Hot Chocolate'];

export const WHY = [
  { icon: 'bean', title: 'Premium Rwandan coffee', text: 'We serve Question Coffee, supporting women coffee growers in Rwanda.' },
  { icon: 'robot', title: 'Fully automated', text: 'Grinding, brewing and serving run on their own.' },
  { icon: 'touch', title: 'Self-service', text: 'Guests order on the touchscreen in a few taps.' },
  { icon: 'contactless', title: 'Contactless payments', text: 'Tap a card or phone to pay. No cash to handle.' },
  { icon: 'target', title: 'Consistent quality', text: 'The same recipe, the same precision, every cup.' },
  { icon: 'box', title: 'Compact design', text: 'A complete coffee bar in a single unit.' },
];

const venue = (slug, name, line, alt, position) => ({
  name,
  line,
  src: `/img/venue-${slug}`,
  alt,
  label: `${name} photo`,
  position,
});

export const VENUES = [
  venue(
    'mall',
    'Shopping Malls',
    'A striking attraction that turns foot traffic into sales.',
    'Shoppers on several levels of a busy shopping mall atrium',
    'center 55%'
  ),
  venue(
    'airport',
    'Airports',
    'Fast, contactless coffee for travellers on a schedule.',
    'Travellers with suitcases walking through a bright airport terminal beside floor-to-ceiling windows',
    'center 62%'
  ),
  venue(
    'university',
    'Universities',
    'Great coffee between lectures, open late for study sessions.',
    'Students studying on wide wooden steps and at tables in a university atrium',
    'center 58%'
  ),
  venue(
    'stadium',
    'Stadiums & Arenas',
    'Hot coffee for fans and event crowds, served fast so nobody misses the action.',
    'A stadium lit up at night, with the city skyline behind the field',
    'center 52%'
  ),
  venue(
    'hotel',
    'Hotels',
    'Fresh coffee for guests at any hour, with no extra staff.',
    'A bright hotel lobby with lounge chairs, potted palms and polished marble floors',
    'center 50%'
  ),
  venue(
    'office',
    'Offices',
    'Café-quality coffee for your team without leaving the floor.',
    'A bright office building lobby with lounge chairs and a marble reception desk',
    'center 60%'
  ),
];

export const INQUIRY_TYPES = [
  {
    value: 'buy',
    title: 'Buy The Bean Box',
    text: 'Own a Bean Box outright.',
    submit: 'Request pricing',
  },
  {
    value: 'lease',
    title: 'Lease or rent',
    text: 'Flexible terms, lower upfront cost.',
    submit: 'Request lease options',
  },
  {
    value: 'host',
    title: 'Host one at my venue',
    text: 'We place and run it; you share revenue.',
    submit: 'Check if my venue qualifies',
  },
  {
    value: 'partner',
    title: 'Partner or distribute',
    text: 'Bring The Bean Box to your region.',
    submit: 'Start the conversation',
  },
];

export const LEASE_TERMS = ['Under 12 months', '12 months', '24 months', '36 months or more', 'Not sure yet'];
export const FOOT_TRAFFIC = ['Under 200 people', '200–500 people', '500–1,000 people', '1,000–5,000 people', 'More than 5,000 people'];

/** The four steps shown in the strip under the hero. */
export const STEPS = [
  { icon: 'touch', label: 'Order on screen' },
  { icon: 'contactless', label: 'Pay contactless' },
  { icon: 'robot', label: 'Watch it brew' },
  { icon: 'cup', label: 'Take your cup' },
];

/** Origin story tabs. Keep to verified facts: the origin details live in config.origin. */
export const ORIGIN_TABS = [
  {
    id: 'farm',
    label: 'The growers',
    title: 'Grown in Rwanda',
    text: 'Our coffee comes from Question Coffee, which provides a retail market for the women coffee growers enrolled in Sustainable Growers Rwanda trainings.',
    image: IMAGES.farm,
    showFacts: true,
  },
  {
    id: 'grinder',
    label: 'The grinder',
    title: 'Ground when you order',
    text: 'Whole beans wait in the hopper. Nothing is ground until you tap your order.',
    image: IMAGES.espresso,
  },
  {
    id: 'cup',
    label: 'The cup',
    title: 'Brewed fresh for you',
    text: 'Made to order, never pre-poured, and handed to you by The Bean Box barista.',
    image: IMAGES.autumn,
  },
];

/** Question Coffee: only facts supplied by Question Coffee / The Bean Box. */
export const QUESTION_COFFEE = {
  mission:
    'Question Coffee is a social enterprise, with a mission to provide a retail market for the women coffee growers enrolled in Sustainable Growers Rwanda trainings.',
  more: 'It also serves as a training space for coffee professionals, and a place for visitors to explore the world of coffee in Rwanda.',
  impact: [
    { title: 'To the cooperative', text: 'A share of every purchase goes directly to the cooperative, for their coffee beans.' },
    {
      title: 'Into training',
      text: 'The rest is reinvested into professional training and trading programs for women coffee farmers.',
    },
  ],
};

/** Partnership programmes (from The Bean Box partner materials). `type` preselects the inquiry form option. */
export const PROGRAMS = [
  {
    id: 'owner',
    icon: 'person',
    name: 'The Bean Box Owner',
    designedFor:
      'Individuals or businesses looking to own and operate a single Bean Box Coffee Barista. The ideal "Business in a Box" for entrepreneurs who want an automated coffee business with minimal operational complexity.',
    investment: 'One Bean Box Coffee Barista.',
    type: 'buy',
  },
  {
    id: 'dealer',
    icon: 'network',
    name: 'The Bean Box Dealer',
    designedFor:
      'Entrepreneurs who wish to build a local Bean Box business by operating multiple units within an exclusive city or metropolitan territory.',
    investment: 'Minimum purchase of two Bean Box Coffee Baristas.',
    type: 'partner',
  },
  {
    id: 'entrepreneur',
    icon: 'globe',
    name: 'The Bean Box Entrepreneur',
    designedFor:
      'Experienced entrepreneurs and investors seeking to build and manage a large-scale Bean Box operation across a major geographic territory.',
    investment: 'Minimum purchase of five Bean Box Coffee Baristas.',
    type: 'partner',
  },
];

/** Story page chapters. */
export const STORY = [
  {
    n: '01',
    title: 'A story rooted in Rwanda',
    text: [
      'Known as the land of a thousand hills, Rwanda has a remarkable relationship with coffee. Across its rolling landscapes, generations of farmers have tended coffee trees and the cherries that become some of the world\'s most cherished coffee.',
      'In places like Rukara, Kayonza, and Rusenge, Nyaruguru, this journey begins at around 1,750 metres above sea level. A small, ruby-red cherry ripens beneath the African sun. It is carefully harvested, depulped, fermented and washed, then patiently dried and sorted. What remains is a green bean carrying the character of the land and the care of the hands that nurtured it.',
    ],
    image: { src: '/img/highlands', alt: 'Green hills of Rwanda in the morning mist', position: 'center 35%' },
  },
  {
    n: '02',
    title: 'The women behind every bean',
    text: [
      'As the morning light spreads across the hills, women move through the coffee farms, selecting only the cherries that are ready. For them, coffee is a livelihood, a source of dignity and a pathway to independence.',
      'They are farmers, entrepreneurs, mothers and community leaders, custodians of a heritage passed down through generations.',
    ],
    image: { src: '/img/story-women-picking', alt: 'A hand picking ripe red coffee cherries from the branch', position: '40% 55%' },
  },
  {
    n: '03',
    title: 'From growing coffee to growing possibilities',
    text: [
      'In 2013, Sustainable Growers Rwanda began empowering women coffee farmers through training in agriculture, coffee processing and business development. The idea was simple: give women the knowledge, resources and opportunities to become successful entrepreneurs.',
      'Since then, more than 76,000 women have enrolled in the programme. In the first months of training, the value of their crops rose by more than 40%. That means children in school, access to healthcare, growing businesses and jobs for other women.',
    ],
    quote: 'A coffee bean is small, but the opportunities it creates are not.',
    stats: [['2013', 'Programme founded'], ['76,000+', 'Women enrolled'], ['40%+', 'Rise in crop value']],
    image: { src: '/img/rwanda-farm', alt: 'Red and green coffee cherries ripening on a hillside farm', position: 'center 62%' },
  },
  {
    n: '04',
    title: 'Two cooperatives. Hundreds of women. One shared ambition.',
    text: [
      'Two of the first cooperatives in the programme were Nyampinga and TUK.',
      'In Rusenge, Nyaruguru, 223 women came together under the name Nyampinga, meaning \u201cBeautiful Women\u201d. Through determination and collective effort, they more than doubled their yield per tree in three years and established their own washing station.',
      'In Rukara, Kayonza, the 157 women of the TUK cooperative showed the power of strong leadership. Their work in cooperative governance has helped guide others, and their former president now advises other cooperatives.',
      'These are not simply coffee producers. They are women building businesses, strengthening communities and creating a legacy for generations to come.',
    ],
    quote: 'Their coffee comes together in Question Everything, the blend served in every Bean Box cup.',
    stats: [['223', 'Women of Nyampinga'], ['157', 'Women of TUK'], ['2×', 'Yield per tree in three years']],
    image: { src: '/img/cherries', alt: 'Coffee cherries ripening on the branch' },
  },
  {
    n: '05',
    title: 'Where tradition meets the future',
    stats: [['~90 s', 'From order to fresh cup']],
    text: [
      'For generations, coffee has brought people together. We believe that tradition deserves an equally exciting future.',
      'That is why we created The Bean Box. Through robotics and technology, our machines grind, brew and serve a freshly prepared cup in approximately 90 seconds. Whether you are rushing to catch a flight, heading to work or simply taking a moment for yourself, exceptional coffee should always be within reach.',
      'Our technology may be futuristic, but the heart of every cup remains deeply human. Behind every serving is a farmer who nurtured a coffee tree, a woman who harvested its cherries, a cooperative that created opportunity and a community whose story deserves to travel.',
    ],
    image: { src: '/img/bean-kiosk-render', alt: 'The Bean Box coffee kiosk', contain: true },
  },
  {
    n: '06',
    title: 'Every cup gives back',
    stats: [['5%', 'Of every cup goes back to women growers']],
    text: [
      'The people who make great coffee possible should share in the opportunities it creates. That is why 5% of the sale price of every Bean Box cup goes back to women coffee growers in Rwanda.',
      'For us, this is a commitment to recognising their work, supporting their livelihoods and making sure the value of their effort reaches the communities behind our coffee.',
    ],
    image: { src: '/img/bean-cup-espresso', alt: 'A Bean Box cup under an espresso spout' },
  },
  {
    n: '07',
    title: 'A story worth sharing',
    text: [
      'Every Bean Box machine carries a QR code. With a simple scan, you can travel beyond the machine and into the hills of Rwanda, discover the cooperatives behind every harvest and learn about the women who grow our coffee.',
    ],
    quote: 'Scan. Discover. Connect.',
    image: { src: '/img/bean-cup-autumn', alt: 'A Bean Box takeaway cup on a wooden table', position: 'center 55%' },
  },
];
