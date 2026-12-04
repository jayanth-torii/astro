import type { Metadata } from 'next';

/** Single source of truth for brand + SEO. Change the name or URL here only. */
export const SITE = {
  name: 'Jyothishya Loka',
  alternateNames: ['Jyotishya Loka', 'Jyotishyaloka', 'Jyothishyaloka', 'AstroSights'],
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://jyotishyaloka.vercel.app').replace(/\/$/, ''),
  tagline: 'Vedic Astrology, Kundli & Daily Horoscopes',
  description:
    'Jyothishya Loka is your home for Vedic astrology: free Kundli and horoscope matching, daily horoscopes for all 12 zodiac signs, numerology, palm and face reading, live sessions and one-to-one consultations with expert astrologers.',
  locale: 'en_IN',
  logo: '/logo-512.png',
  ogImage: '/og-image.jpg',
  themeColor: '#0b0b0d',
  keywords: [
    'Jyothishya Loka',
    'Jyotishya Loka',
    'Jyotishyaloka',
    'astrology',
    'Vedic astrology',
    'Jyotish',
    'Kundli',
    'free Kundli',
    'Kundli matching',
    'horoscope matching',
    'daily horoscope',
    'zodiac signs',
    'talk to astrologer',
    'online astrologer',
    'numerology',
    'palm reading',
    'face reading',
    'Mangal dosha',
    'Sade Sati',
    'nakshatra',
    'gemstones',
    'rudraksha',
  ],
} as const;

export const absoluteUrl = (path = '/') => `${SITE.url}${path.startsWith('/') ? path : `/${path}`}`;

type PageSeo = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  noIndex?: boolean;
};

/** Per-page metadata with canonical, Open Graph and Twitter cards filled in. */
export function pageMetadata({ title, description, path, keywords, image, noIndex }: PageSeo): Metadata {
  const images = [{ url: image || SITE.ogImage, width: 1200, height: 630, alt: `${title} | ${SITE.name}` }];
  return {
    // absolute: a parent layout's string title stops the root template reaching nested pages.
    title: { absolute: `${title} | ${SITE.name}` },
    description,
    keywords: keywords ? [...keywords, ...SITE.keywords.slice(0, 3)] : undefined,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: SITE.name,
      locale: SITE.locale,
      url: path,
      title: `${title} | ${SITE.name}`,
      description,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE.name}`,
      description,
      images: images.map((i) => i.url),
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}

/** Private / transactional pages: keep out of search results. */
export const noIndexMetadata = (title: string): Metadata => ({
  title: { absolute: `${title} | ${SITE.name}` },
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
});

/** SEO copy for every public route. Keys are route paths. */
export const ROUTES = {
  '/horoscope': {
    title: 'Daily, Weekly & Monthly Horoscope for All Zodiac Signs',
    description:
      'Read free daily, weekly and monthly horoscope predictions for Aries, Taurus, Gemini, Cancer, Leo, Virgo, Libra, Scorpio, Sagittarius, Capricorn, Aquarius and Pisces.',
    keywords: ['daily horoscope', 'weekly horoscope', 'monthly horoscope', 'zodiac predictions'],
  },
  '/kundli-matching': {
    title: 'Free Kundli Matching for Marriage (Ashtakoota Guna Milan)',
    description:
      'Match Kundlis online for free. Check the 36-point Ashtakoota Guna Milan score, Mangal dosha and marriage compatibility from birth details.',
    keywords: ['Kundli matching', 'Guna Milan', 'horoscope matching for marriage', 'Ashtakoota'],
  },
  '/astrologers': {
    title: 'Talk to Expert Astrologers Online',
    description:
      'Consult verified Vedic astrologers, numerologists and tarot readers online by chat for career, marriage, health and finance guidance.',
    keywords: ['talk to astrologer', 'online astrologer', 'astrology consultation'],
  },
  '/astro-shop': {
    title: 'Astro Shop: Gemstones, Rudraksha, Yantras & Bracelets',
    description:
      'Shop authentic gemstones, rudraksha, yantras, pendants and healing bracelets, chosen for money, love, healing and protection.',
    keywords: ['buy gemstones online', 'rudraksha', 'yantra', 'healing bracelets'],
  },
  '/tools': {
    title: 'Free Astrology Tools & Calculators',
    description:
      'Free Vedic astrology calculators: Kundli, moon sign, sun sign, nakshatra, Mangal dosha, Sade Sati, numerology, Lo Shu grid, love compatibility, palm and face reading.',
    keywords: ['astrology calculator', 'free astrology tools', 'Vedic calculators'],
  },
  '/live-sessions': {
    title: 'Live Astrology Sessions',
    description: 'Join live astrology sessions and ask expert astrologers your questions in real time.',
    keywords: ['live astrology', 'astrology live session'],
  },
  '/karma-points': {
    title: 'Karma Points Rewards',
    description: 'Earn and redeem Karma Points on astrology consultations and Astro Shop orders.',
  },
  '/referral': {
    title: 'Refer & Earn',
    description: 'Invite friends and family to Jyothishya Loka and earn reward points on every successful referral.',
  },
  '/tools/kundli': {
    title: 'Free Kundli (Janam Kundali) Generator',
    description: 'Generate your free, detailed Janam Kundali (Vedic birth chart) online from your date, time and place of birth.',
    keywords: ['free Kundli', 'Janam Kundali', 'birth chart', 'online Kundli'],
  },
  '/tools/kundli-matching': {
    title: 'Kundli Matching Calculator',
    description: 'Calculate the Guna Milan score between two birth charts and check marriage compatibility for free.',
    keywords: ['Kundli matching calculator', 'Guna Milan calculator'],
  },
  '/tools/daily-horoscope': {
    title: 'Personal Daily Horoscope',
    description: 'Get a personalised daily horoscope based on your own birth chart, not just your sun sign.',
    keywords: ['today horoscope', 'personalised horoscope'],
  },
  '/tools/age-calculator': {
    title: 'Age Calculator',
    description: 'Find your exact age in years, months and days, and the countdown to your next birthday.',
    keywords: ['age calculator', 'birthday calculator'],
  },
  '/tools/numerology-calculator': {
    title: 'Numerology Calculator: Destiny, Name & Lucky Numbers',
    description: 'Calculate your destiny number, name number and lucky numbers with free numerology.',
    keywords: ['numerology calculator', 'destiny number', 'name numerology', 'lucky number'],
  },
  '/tools/lo-shu-grid': {
    title: 'Lo Shu Grid Calculator',
    description: 'Build your Lo Shu magic square from your date of birth and see your strengths, missing numbers and remedies.',
    keywords: ['Lo Shu grid', 'Lo Shu magic square', 'Chinese numerology'],
  },
  '/tools/sun-sign-calculator': {
    title: 'Sun Sign Calculator',
    description: 'Find your sun sign (zodiac sign) from your date of birth and learn its personality traits.',
    keywords: ['sun sign calculator', 'what is my zodiac sign'],
  },
  '/tools/moon-sign-calculator': {
    title: 'Moon Sign (Rashi) Calculator',
    description: 'Find your Vedic moon sign (Rashi) from your birth details and understand your emotional nature.',
    keywords: ['moon sign calculator', 'Rashi calculator', 'Chandra rashi'],
  },
  '/tools/nakshatra-finder': {
    title: 'Nakshatra Finder: Find Your Birth Star',
    description: 'Find your Janma Nakshatra (birth star), its pada, ruling planet and deity from your birth details.',
    keywords: ['nakshatra finder', 'birth star', 'Janma nakshatra'],
  },
  '/tools/mangal-dosha-calculator': {
    title: 'Mangal Dosha (Manglik) Calculator',
    description: 'Check whether your Kundli has Mangal dosha (Manglik / Kuja dosha) for free.',
    keywords: ['Mangal dosha calculator', 'Manglik check', 'Kuja dosha'],
  },
  '/tools/sade-sati-calculator': {
    title: 'Shani Sade Sati Calculator',
    description: 'Check whether Shani Sade Sati is running in your life, based on your moon sign.',
    keywords: ['Sade Sati calculator', 'Shani Sade Sati', 'Saturn transit'],
  },
  '/tools/ishta-devata-finder': {
    title: 'Ishta Devata Finder',
    description: 'Discover your Ishta Devata (personal deity) from your Vedic birth chart.',
    keywords: ['Ishta Devata', 'personal deity astrology'],
  },
  '/tools/karaka-finder': {
    title: 'Atmakaraka & Darakaraka Finder',
    description: 'Find your Atmakaraka (soul signifier) and Darakaraka (spouse signifier) in your Vedic birth chart.',
    keywords: ['Atmakaraka', 'Darakaraka', 'Jaimini astrology'],
  },
  '/tools/love-compatibility': {
    title: 'Love Compatibility Test',
    description: 'Check love compatibility between two people using names and birth details.',
    keywords: ['love compatibility', 'love calculator', 'relationship compatibility'],
  },
  '/tools/zodiac-compatibility': {
    title: 'Zodiac Sign Compatibility',
    description: 'See how compatible two zodiac signs are in love, friendship and marriage.',
    keywords: ['zodiac compatibility', 'sign compatibility'],
  },
  '/tools/friendship-score': {
    title: 'Friendship Compatibility Score',
    description: 'Calculate the friendship score between you and a friend from your names and birth dates.',
    keywords: ['friendship calculator', 'friendship compatibility'],
  },
  '/tools/flames-calculator': {
    title: 'FLAMES Calculator',
    description: 'Play the classic FLAMES game: Friends, Love, Affection, Marriage, Enemies or Siblings.',
    keywords: ['FLAMES calculator', 'FLAMES game'],
  },
  '/tools/lucky-vehicle-number': {
    title: 'Lucky Vehicle Number Calculator',
    description: 'Find a lucky vehicle registration number for you using numerology.',
    keywords: ['lucky vehicle number', 'car number numerology'],
  },
  '/tools/palm-reading': {
    title: 'AI Palm Reading Online',
    description: 'Scan a photo of your palm for an instant AI palm reading of the lines on your hand.',
    keywords: ['palm reading online', 'palmistry', 'hand reading'],
  },
  '/tools/face-reading': {
    title: 'AI Face Reading Online',
    description: 'Discover your personality traits from a photo of your face with AI face reading.',
    keywords: ['face reading', 'AI face reading', 'personality from face'],
  },
  '/tools/past-life-analysis': {
    title: 'Past Life Analysis',
    description: 'Explore what your birth details suggest about your past life and karma.',
    keywords: ['past life astrology', 'past life reading', 'karma'],
  },
} satisfies Record<string, Omit<PageSeo, 'path'>>;

export type SeoRoute = keyof typeof ROUTES;

export const routeMetadata = (path: SeoRoute): Metadata => pageMetadata({ ...ROUTES[path], path });

/** Pages that need login (see src/middleware.ts). Crawlers are redirected, so they stay out of the sitemap. */
export const LOGIN_GATED_PREFIXES = ['/tools', '/astrologers', '/wallet', '/karma-points', '/live-sessions', '/chat', '/checkout', '/profile'];

/** The 12 sign slugs used by /horoscope/[sign]. Plain data so server code (sitemap, metadata) can read it. */
export const ZODIAC_SIGNS: Record<string, { name: string; dates: string }> = {
  aries: { name: 'Aries', dates: 'Mar 21 - Apr 19' },
  taurus: { name: 'Taurus', dates: 'Apr 20 - May 20' },
  gemini: { name: 'Gemini', dates: 'May 21 - Jun 20' },
  cancer: { name: 'Cancer', dates: 'Jun 21 - Jul 22' },
  leo: { name: 'Leo', dates: 'Jul 23 - Aug 22' },
  virgo: { name: 'Virgo', dates: 'Aug 23 - Sep 22' },
  libra: { name: 'Libra', dates: 'Sep 23 - Oct 22' },
  scorpio: { name: 'Scorpio', dates: 'Oct 23 - Nov 21' },
  sagittarius: { name: 'Sagittarius', dates: 'Nov 22 - Dec 21' },
  capricorn: { name: 'Capricorn', dates: 'Dec 22 - Jan 19' },
  aquarius: { name: 'Aquarius', dates: 'Jan 20 - Feb 18' },
  pisces: { name: 'Pisces', dates: 'Feb 19 - Mar 20' },
};
