/**
 * Websites we have built, shown on /websites. Every fact here was read off the live
 * site (sitemap, structured data, markup) or the client's own copy at the time of
 * the audit recorded in AUDITED (or the entry's own `audited`). No traffic, ranking, or revenue figures: those are
 * the client's to publish, not ours. Re-run the audit before changing a `facts` line.
 */
export type PortfolioCategory = 'Law' | 'Medical & Wellness' | 'Real Estate & Finance' | 'Local Service' | 'Consumer & Technology';

export interface PortfolioSite {
  slug: string;
  name: string;
  /** Public URL, used for the link and the ItemList markup. */
  url: string;
  /** Hostname as shown on the card. */
  domain: string;
  category: PortfolioCategory;
  location: string;
  /** Year the current build went live, when known. */
  launched?: string;
  /** Date this entry's facts were last read from the live site, when later than AUDITED. */
  audited?: string;
  /** One short line on what the business does. */
  what: string;
  /** What is under the hood, as a benefit to the owner. Label is the lens; text is the benefit. */
  facts: { label: FactLabel; text: string }[];
  /** Stack line shown small on the card. */
  stack: string;
  /** Path under /public. 1200x750. */
  image: string;
  /** Slug of the case study on /case-studies that covers this site or the engagement behind it. */
  caseStudy?: string;
  featured?: boolean;
}

export type FactLabel = 'Brand' | 'Found' | 'Local' | 'Rich results' | 'AI search' | 'Speed' | 'Converts' | 'Measured' | 'Owned';

/** Order the lenses appear in on the page and in the legend. */
export const FACT_LABELS: { label: FactLabel; meaning: string }[] = [
  { label: 'Brand', meaning: 'Looks and reads like the business, not a template.' },
  { label: 'Found', meaning: 'Titles, canonicals and a sitemap, so the right pages get indexed.' },
  { label: 'Local', meaning: 'A page for each place and service people search for.' },
  { label: 'Rich results', meaning: 'Structured data that makes a listing eligible for enhanced results.' },
  { label: 'AI search', meaning: 'Clean, server-rendered pages AI assistants can read and cite.' },
  { label: 'Speed', meaning: 'Light pages served from the edge.' },
  { label: 'Converts', meaning: 'Tap-to-call, short forms and booking where visitors decide.' },
  { label: 'Measured', meaning: 'Calls and forms counted in GA4 or Tag Manager.' },
  { label: 'Owned', meaning: 'The client owns the code, domain and hosting.' },
];

export const AUDITED = '2026-10-21';

export const PORTFOLIO: PortfolioSite[] = [
  {
    slug: 'hbotq',
    name: 'HBOTQ · Queens Hyperbaric',
    url: 'https://www.hbotq.com/',
    domain: 'hbotq.com',
    category: 'Medical & Wellness',
    location: 'Woodside, Queens, NY',
    launched: '2026',
    what: 'Physician-led hyperbaric oxygen therapy in Queens.',
    facts: [
      { label: 'Local', text: 'Nine neighborhood pages and eight condition pages.' },
      { label: 'Rich results', text: 'Marked up as a medical business with reviews.' },
      { label: 'AI search', text: 'Plain answers on cost, insurance and sessions.' },
    ],
    stack: 'Next.js on Vercel · 41 pages',
    image: '/work/hbotq.webp',
    caseStudy: 'queens-hyperbaric',
    featured: true,
  },
  {
    slug: 'linder-diaz-law',
    name: 'Linder Diaz Law',
    url: 'https://linderdiazlaw.com/',
    domain: 'linderdiazlaw.com',
    category: 'Law',
    location: 'Hollywood, FL',
    launched: '2026',
    what: 'A boutique personal injury firm in downtown Hollywood, FL.',
    facts: [
      { label: 'Found', text: 'Every page in English and Spanish.' },
      { label: 'Local', text: 'Ten practice-area pages targeted to Hollywood.' },
      { label: 'Speed', text: 'Static pages on Cloudflare with WebP images.' },
    ],
    stack: 'Static site on Cloudflare · 52 pages (EN/ES)',
    image: '/work/linderdiazlaw.webp',
    featured: true,
  },
  {
    slug: 'james-brown-law',
    name: 'James Brown Law',
    url: 'https://jamesbrownlaw.com/',
    domain: 'jamesbrownlaw.com',
    category: 'Law',
    location: 'West Palm Beach, FL',
    launched: '2023',
    audited: '2026-10-24',
    what: 'Real estate, title, foreclosure and estate law for over 20 years.',
    facts: [
      { label: 'AI search', text: '330 articles answering Florida real estate questions.' },
      { label: 'Converts', text: 'Closing-cost calculators and a consult form up front.' },
      { label: 'Measured', text: 'CallRail attributes every call to its source.' },
    ],
    stack: 'WordPress (Elementor) on Cloudflare · 366 pages',
    image: '/work/jamesbrownlaw.webp',
  },
  {
    slug: 'claims-match',
    name: 'Claims Match',
    url: 'https://www.claimsmatch.co/',
    domain: 'claimsmatch.co',
    category: 'Law',
    location: 'National',
    launched: '2026',
    what: 'Open class-action claim deadlines, refunds and recalls.',
    facts: [
      { label: 'Found', text: '173 settlement pages migrated with URLs intact.' },
      { label: 'AI search', text: 'Who qualifies, the deadline and the official link.' },
      { label: 'Speed', text: 'Server-rendered Next.js, cached at the edge.' },
    ],
    stack: 'Next.js on Vercel · 216 pages',
    image: '/work/claimsmatch.webp',
    caseStudy: 'claims-match',
  },
  {
    slug: 'ems-south-florida',
    name: 'EMS South Florida',
    url: 'https://emssouthflorida.com/',
    domain: 'emssouthflorida.com',
    category: 'Medical & Wellness',
    location: 'Palm Beach County, FL',
    launched: '2026',
    audited: '2026-10-24',
    what: 'Supervised whole-body EMS training, explained honestly.',
    facts: [
      { label: 'Local', text: 'A finder for 22 South Florida EMS studios.' },
      { label: 'AI search', text: 'Guides that answer "is EMS right for me?"' },
      { label: 'Brand', text: 'Leads with who should skip it.' },
    ],
    stack: 'Next.js on Vercel · 57 pages',
    image: '/work/emssouthflorida.webp',
    caseStudy: 'ems-south-florida',
  },
  {
    slug: 'wound-care-nyc',
    name: 'Wound Care NYC',
    url: 'https://woundcarenyc.com/',
    domain: 'woundcarenyc.com',
    category: 'Medical & Wellness',
    location: 'Woodside, Queens, NY',
    launched: '2023',
    audited: '2026-10-24',
    what: 'A wound care center for non-healing wounds and ulcers.',
    facts: [
      { label: 'Found', text: 'A page per wound type and per treatment.' },
      { label: 'Converts', text: 'A short patient form in the first screen.' },
      { label: 'Measured', text: 'GA4 and Tag Manager in place.' },
    ],
    stack: 'WordPress (Elementor) on Cloudflare · 26 pages',
    image: '/work/woundcarenyc.webp',
  },
  {
    slug: 'cash4home-fl',
    name: 'Cash4Home FL',
    url: 'https://cash4homefl.com/',
    domain: 'cash4homefl.com',
    category: 'Real Estate & Finance',
    location: 'Palm Beach & Broward, FL',
    launched: '2026',
    audited: '2026-10-24',
    what: 'Cash offers on South Florida houses, as-is.',
    facts: [
      { label: 'Local', text: '56 city pages, plus county and situation pages.' },
      { label: 'Converts', text: 'A three-field offer form in the first screen.' },
      { label: 'Rich results', text: 'FAQ and step-by-step markup of the offer.' },
    ],
    stack: 'Next.js on Vercel · 82 pages',
    image: '/work/cash4homefl.webp',
    caseStudy: 'cash4home-fl',
  },
  {
    slug: 'west-palm-beach-florida-real-estate',
    name: 'West Palm Beach Florida Real Estate',
    url: 'https://westpalmbeachfloridarealestate.com/',
    domain: 'westpalmbeachfloridarealestate.com',
    category: 'Real Estate & Finance',
    location: 'West Palm Beach, FL',
    launched: '2026',
    audited: '2026-10-24',
    what: 'Neighborhood-level home buying and selling in West Palm Beach.',
    facts: [
      { label: 'Local', text: '11 neighborhood guides and 59 condo profiles.' },
      { label: 'Rich results', text: 'Each condo marked up with address and coordinates.' },
      { label: 'Converts', text: 'Property search in the hero.' },
    ],
    stack: 'Static site on Cloudflare · 81 pages',
    image: '/work/westpalmbeachfloridarealestate.webp',
    caseStudy: 'west-palm-beach-florida-real-estate',
  },
  {
    slug: 'south-florida-real-estate-voice',
    name: 'South Florida Real Estate Voice',
    url: 'https://southfloridarealestatevoice.com/',
    domain: 'southfloridarealestatevoice.com',
    category: 'Real Estate & Finance',
    location: 'Miami-Dade, Broward & Palm Beach, FL',
    launched: '2026',
    audited: '2026-10-24',
    what: '56 South Florida new-construction projects, with independent buyer representation.',
    facts: [
      { label: 'Local', text: 'A page per development and per city.' },
      { label: 'Rich results', text: 'The full directory marked up as a list.' },
      { label: 'Speed', text: '51 WebP images, lazy-loaded.' },
    ],
    stack: 'Static site on Vercel · 74 pages',
    image: '/work/southfloridarealestatevoice.webp',
    caseStudy: 'south-florida-real-estate-voice',
  },
  {
    slug: 'zippy-title',
    name: 'ZippyTitle',
    url: 'https://zippytitle.com/',
    domain: 'zippytitle.com',
    category: 'Real Estate & Finance',
    location: 'Florida',
    launched: '2026',
    what: 'Digital title searches, e-closing and title insurance.',
    facts: [
      { label: 'Found', text: 'Two domains, one canonical, no split ranking.' },
      { label: 'Speed', text: 'Under 11 KB of HTML on Cloudflare.' },
      { label: 'Owned', text: 'Content-Security-Policy enforced.' },
    ],
    stack: 'Static site on Cloudflare',
    image: '/work/zippytitle.webp',
    caseStudy: 'zippy-title',
  },
  {
    slug: 'zippy-title-loans',
    name: 'Zippy Title Loans',
    url: 'https://zippytitleloans.com/',
    domain: 'zippytitleloans.com',
    category: 'Real Estate & Finance',
    location: 'Florida',
    launched: '2026',
    what: 'Hard-money loans for Florida real estate investors.',
    facts: [
      { label: 'Converts', text: 'One application path, repeated down the page.' },
      { label: 'Speed', text: 'Under 10 KB of HTML on Cloudflare.' },
      { label: 'Owned', text: 'The client holds the domain and code.' },
    ],
    stack: 'Static site on Cloudflare',
    image: '/work/zippytitleloans.webp',
    caseStudy: 'zippy-title-loans',
  },
  {
    slug: 'new-path-title',
    name: 'New Path Title',
    url: 'https://newpathtitle.com/',
    domain: 'newpathtitle.com',
    category: 'Real Estate & Finance',
    location: 'West Palm Beach, FL',
    launched: '2023',
    audited: '2026-10-24',
    what: 'A Florida title company built for realtors.',
    facts: [
      { label: 'Converts', text: 'Send a contract or deposit escrow from the first screen.' },
      { label: 'AI search', text: '63 articles agents can send their clients.' },
      { label: 'Brand', text: 'Google rating beside the first call to action.' },
    ],
    stack: 'WordPress (Elementor) · 84 pages',
    image: '/work/newpathtitle.webp',
  },
  {
    slug: 'family-compound-builder',
    name: 'Family Compound Builder',
    url: 'https://familycompoundbuilder.com/',
    domain: 'familycompoundbuilder.com',
    category: 'Real Estate & Finance',
    location: 'TX, FL, TN, GA & SC',
    launched: '2026',
    audited: '2026-12-10',
    what: 'Family compounds: separate homes for one extended family around a shared yard and pool.',
    facts: [
      { label: 'Local', text: 'A for-sale page for each of five states.' },
      { label: 'Rich results', text: 'FAQ and article markup on the guides.' },
      { label: 'Converts', text: 'A short interest form that emails each sign-up.' },
    ],
    stack: 'Static site on Vercel · 17 pages',
    image: '/work/familycompoundbuilder.webp',
  },
  {
    slug: 'splendid-limo',
    name: 'Splendid Limo & Transportation',
    url: 'https://splendidlimo.com/',
    domain: 'splendidlimo.com',
    category: 'Local Service',
    location: 'Miami to West Palm Beach, FL',
    launched: '2026',
    what: 'Luxury chauffeured transportation across South Florida.',
    facts: [
      { label: 'Brand', text: '400+ five-star reviews in the first screen.' },
      { label: 'Rich results', text: 'Marked up as a limousine service.' },
      { label: 'Speed', text: '35 KB of HTML, lazy-loaded fleet images.' },
    ],
    stack: 'Static site on Vercel · 8 pages',
    image: '/work/splendidlimo.webp',
    caseStudy: 'splendid-limo',
  },
  {
    slug: 'junk-removal-service-usa',
    name: 'Junk Removal Service USA',
    url: 'https://www.junkremovalserviceusa.com/',
    domain: 'junkremovalserviceusa.com',
    category: 'Local Service',
    location: 'Miami-Dade, Broward & Palm Beach, FL',
    launched: '2026',
    what: 'Same-day junk removal and light demolition in three counties.',
    facts: [
      { label: 'Local', text: '106 pages: every city, service and drop-off.' },
      { label: 'Converts', text: 'The quote is a phone call, not a form.' },
      { label: 'Owned', text: 'Content-Security-Policy enforced.' },
    ],
    stack: 'Next.js on Vercel · 106 pages',
    image: '/work/junkremovalserviceusa.webp',
    caseStudy: 'junk-removal-service-usa',
  },
  {
    slug: 'millers-marketing-group',
    name: "Miller's Marketing Group",
    url: 'https://www.millersmarketinggroup.com/',
    domain: 'millersmarketinggroup.com',
    category: 'Consumer & Technology',
    location: 'Florida',
    launched: '2026',
    audited: '2026-10-24',
    what: 'Networking events for Florida personal injury professionals.',
    facts: [
      { label: 'Rich results', text: 'Events marked up the way Google lists them.' },
      { label: 'Converts', text: 'Register or inquire in two short forms.' },
      { label: 'Measured', text: 'GA4 in place.' },
    ],
    stack: 'Static site on Vercel',
    image: '/work/millersmarketinggroup.webp',
    caseStudy: 'millers-marketing-group',
  },
  {
    slug: 'kiss-selfcare',
    name: 'Kiss Selfcare',
    url: 'https://kiss.care/',
    domain: 'kiss.care',
    category: 'Consumer & Technology',
    location: 'USA',
    launched: '2026',
    audited: '2026-10-24',
    what: 'Plant-based, pharmacist-formulated skincare.',
    facts: [
      { label: 'Brand', text: 'A short domain and 30 product images.' },
      { label: 'Found', text: 'A page per product, plus ingredients and FAQ.' },
      { label: 'Speed', text: '21 KB of HTML on Cloudflare.' },
    ],
    stack: 'Static site on Cloudflare · 15 pages',
    image: '/work/kiss.care.webp',
    caseStudy: 'kiss-selfcare',
  },
  {
    slug: 'hello-viki',
    name: 'Hello Viki AI',
    url: 'https://helloviki.com/',
    domain: 'helloviki.com',
    category: 'Consumer & Technology',
    location: 'USA',
    launched: '2026',
    what: 'AI-powered remote assistants for medical and legal practices.',
    facts: [
      { label: 'Found', text: 'Two domains, one canonical.' },
      { label: 'Converts', text: 'A free trial for clients, careers pages for assistants.' },
      { label: 'Measured', text: 'Google Tag Manager in place.' },
    ],
    stack: 'Static site on Cloudflare · 15 pages',
    image: '/work/helloviki.webp',
    caseStudy: 'hello-viki',
  },
  {
    slug: 'titleleap',
    name: 'TitleLeap',
    url: 'https://titleleap.com/',
    domain: 'titleleap.com',
    category: 'Consumer & Technology',
    location: 'Florida',
    launched: '2022',
    audited: '2026-10-24',
    what: 'Software for local title agents.',
    facts: [
      { label: 'Converts', text: 'One page, one action: schedule a demo.' },
      { label: 'Brand', text: 'Positioned against "big box title".' },
      { label: 'Measured', text: 'Google Tag Manager in place.' },
    ],
    stack: 'WordPress (Elementor) on Cloudflare · one-page site',
    image: '/work/titleleap.webp',
  },
  {
    slug: 'trakcharts',
    name: 'TrakCharts by GreenBills',
    url: 'https://trakcharts.com/',
    domain: 'trakcharts.com',
    category: 'Consumer & Technology',
    location: 'Florida',
    launched: '2021',
    audited: '2026-10-24',
    what: 'Personal injury case tracking for attorneys, providers and patients.',
    facts: [
      { label: 'Brand', text: 'An explainer video in the first screen.' },
      { label: 'Found', text: 'A section for each of the three audiences.' },
      { label: 'Measured', text: 'Google Tag Manager in place.' },
    ],
    stack: 'WordPress (Elementor) on Cloudflare · 5 pages',
    image: '/work/trakcharts.webp',
  },
  {
    slug: 'rock-the-treatment-mobile',
    name: 'Rock The Treatment · mobile store',
    url: 'https://m.rockthetreatment.com/',
    domain: 'm.rockthetreatment.com',
    category: 'Consumer & Technology',
    location: 'USA',
    launched: '2026',
    audited: '2026-10-24',
    what: 'A mobile storefront for chemo and radiation care packages.',
    facts: [
      { label: 'Speed', text: 'A 10 KB page beside a 556 KB WordPress store.' },
      { label: 'Found', text: 'Canonicals point at the main shop.' },
      { label: 'Measured', text: 'Google Tag Manager in place.' },
    ],
    stack: 'Static minisite on Vercel',
    image: '/work/m.rockthetreatment.webp',
    caseStudy: 'rock-the-treatment-mobile',
  },
  {
    slug: 'moreland-mendez',
    name: 'Moreland & Mendez, P.A.',
    url: 'https://mandmpa.com/',
    domain: 'mandmpa.com',
    category: 'Law',
    location: 'Maitland, FL',
    launched: '2024',
    audited: '2026-10-31',
    what: 'A multi-practice law firm in Maitland, FL.',
    facts: [
      { label: 'Converts', text: 'Order title and price a closing from the homepage.' },
      { label: 'Rich results', text: 'Organization markup with the office address.' },
      { label: 'Measured', text: 'GA4 in place.' },
    ],
    stack: 'WordPress on Cloudflare · 7 pages',
    image: '/work/mandmpa.webp',
  },
  {
    slug: 'mosaic-diagnostic-imaging',
    name: 'Mosaic Diagnostic Imaging',
    url: 'https://mosaicdiagnostics.com/',
    domain: 'mosaicdiagnostics.com',
    category: 'Medical & Wellness',
    location: 'New York City & Long Island',
    launched: '2025',
    audited: '2026-10-31',
    what: 'Open MRI and imaging at seven NYC and Long Island centers.',
    facts: [
      { label: 'Local', text: 'A page per location, plus a map file.' },
      { label: 'Found', text: 'A full Spanish edition; five languages tagged.' },
      { label: 'Converts', text: 'Booking for patients, a referral portal for doctors.' },
    ],
    stack: 'WordPress',
    image: '/work/mosaicdiagnostics.webp',
  },
  {
    slug: 'mosaic-open-mri',
    name: 'Mosaic Open MRI',
    url: 'https://mosaicopenmri.com/',
    domain: 'mosaicopenmri.com',
    category: 'Medical & Wellness',
    location: 'Delaware',
    launched: '2025',
    audited: '2026-10-31',
    what: 'MRI, ultrasound and X-ray at four Delaware centers.',
    facts: [
      { label: 'Local', text: 'A page per location and per service.' },
      { label: 'Converts', text: 'A booking page linked from the first screen.' },
      { label: 'Found', text: 'Sitemap, canonicals and alt text on every image.' },
    ],
    stack: 'WordPress · 26 pages',
    image: '/work/mosaicopenmri.webp',
  },
  {
    slug: 'clear-kayaking-adventures',
    name: 'Clear Kayaking Adventures',
    url: 'https://clear-kayaking-adventures.vercel.app/',
    domain: 'clear-kayaking-adventures.vercel.app',
    category: 'Local Service',
    location: 'Jupiter, FL',
    launched: '2026',
    audited: '2026-10-31',
    what: 'Clear kayak eco tours in Jupiter, Florida.',
    facts: [
      { label: 'Converts', text: 'FareHarbor booking behind every Book Now button.' },
      { label: 'Rich results', text: 'Tours, FAQs and reviews in structured data.' },
      { label: 'Owned', text: 'The owner edits tours in a built-in CMS.' },
    ],
    stack: 'Next.js on Vercel · 7 pages',
    image: '/work/clearkayakingadventures.webp',
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = ['Law', 'Medical & Wellness', 'Real Estate & Finance', 'Local Service', 'Consumer & Technology'];

/**
 * Earlier sites we built that are no longer live in the form we delivered: the business
 * closed, moved on, or another team has since rebuilt the site. Shown from our own
 * screenshots, with only the services listed in our project records. No outbound link and
 * no ItemList markup, because the URL no longer shows our work.
 */
export interface ArchivedSite {
  slug: string;
  name: string;
  category: PortfolioCategory;
  location?: string;
  what: string;
  /** What we delivered, from the project record. */
  services: string[];
  /** Path under /public. 1200x750, taken from our own screenshot of the delivered site. */
  image: string;
  /** Why the live URL is not linked. */
  status: string;
}

export const ARCHIVE: ArchivedSite[] = [
  {
    slug: 'metropolitan-orthopedics',
    name: 'Metropolitan Orthopedics',
    category: 'Medical & Wellness',
    location: 'New York City',
    what: 'An orthopedic practice for spine, sports and joint pain. Brand built from scratch.',
    services: ['Brand identity: logo and color palette', 'Website design', 'Social media setup and content, including Reels'],
    image: '/work/archive/metropolitanortho.webp',
    status: 'No longer online',
  },
  {
    slug: 'blue-star-urgent-care',
    name: 'Blue Star Urgent Care',
    category: 'Medical & Wellness',
    what: 'An urgent care center treating injuries, illnesses and allergies, with vaccinations, physical exams and occupational medicine.',
    services: ['Website design', 'Integration with the Athena EMR and online scheduling', 'Marketing materials, including the brochure'],
    image: '/work/archive/bluestarurgentcare.webp',
    status: 'Since rebuilt by another team',
  },
  {
    slug: 'sanders-law-group',
    name: 'Sanders Law Group',
    category: 'Law',
    what: 'A law firm with a free-consultation offer up front and a page for each practice area and attorney.',
    services: ['Website design', 'Search engine optimization and content marketing'],
    image: '/work/archive/sanderslawgroup.webp',
    status: 'Since rebuilt by another team',
  },
  {
    slug: 'greenbills',
    name: 'GreenBills',
    category: 'Consumer & Technology',
    what: 'Billing and collections software and services for PIP, no-fault and workers\u2019 compensation providers.',
    services: ['Website design', 'Sales brochure'],
    image: '/work/archive/greenbills.webp',
    status: 'No longer online',
  },
  {
    slug: '1-guy-with-a-vac',
    name: '1 Guy With A Vac',
    category: 'Local Service',
    location: 'Gainesville, FL',
    what: 'Fabric steam cleaning for sofas, chairs, rugs and carpets, booked online.',
    services: ['Website design', 'Social media management', 'Google Maps optimization', 'Reputation management', 'Lead generation and management'],
    image: '/work/archive/1guywithavac.webp',
    status: 'No longer online',
  },
  {
    slug: 'lady-lee-salon',
    name: 'Lady Lee Salon',
    category: 'Local Service',
    what: 'A hair salon with a looks gallery, tap-to-call and appointment booking, in English and Spanish.',
    services: ['Website design', 'Accounting outsourcing'],
    image: '/work/archive/ladyleesalon.webp',
    status: 'No longer online',
  },
  {
    slug: 'el-cafe-mediterraneo',
    name: 'El Café Mediterráneo',
    category: 'Local Service',
    location: 'Puerto Rico',
    what: 'A modern Mediterranean restaurant serving food fresh off a charcoal grill, with pickup and delivery ordering online.',
    services: [
      'Website and menu design',
      'Online ordering through DoorDash, and pickup through Orderspoon and Clover',
      'Google Maps listing with menu and photos, reviews, and submission to map aggregators',
      'Social media management',
      'Staff hiring',
    ],
    image: '/work/archive/elcafepr.webp',
    status: 'No longer online',
  },
];

/**
 * Apps we have built, shown under "Apps we've built" on /websites. Facts come from each
 * repository's README and code as of 2026-10-24 (Kids Activities Helper, EMS Coach and
 * Calisthenics as of 2026-12-11); native apps that
 * are not in a public store link to their source instead of a live URL.
 */
export interface AppProject {
  slug: string;
  name: string;
  /** Where to use it. Omitted for apps with no public build. */
  url?: string;
  /** Public source repository. Omitted when the source is private (RingDash). */
  repo?: string;
  /** Public TestFlight invite (testflight.apple.com/join/…), when one exists. */
  testflight?: string;
  /** For apps with no public build: what a visitor can ask for, e.g. "the Recoup TestFlight beta".
   *  Renders a "Request access" link to /contact-us?app=<slug>, which prefills the message. */
  requestAccess?: string;
  platform: string;
  /** How it ships today, shown as a badge. */
  status: string;
  launched: string;
  what: string;
  facts: string[];
  stack: string;
  /** Its own page on this site (/recoup, /keyvault), when it has one. */
  page?: string;
  /** Path under /public. Phone captures are 540x1169, desktop captures 1200x750. */
  image?: { src: string; width: number; height: number; frame: 'phone' | 'desktop' };
  /** Up to 3 extra screenshots, shown as thumbnails under the main image on /websites. */
  gallery?: { src: string; width: number; height: number; alt: string; caption?: string }[];
  /** A short vertical (9:16) demo video, served from public/work/apps/videos/ (720x1280 H.264,
   *  poster 360x640). It takes the picture's place when the app has no screenshot. `scenes` is what
   *  the video shows, in order, written from its on-screen text, so readers and crawlers that
   *  cannot watch it get the same content (it also feeds the VideoObject markup and /llms.txt). */
  video?: { src: string; poster: string; seconds: number; uploaded: string; scenes: string[] };
  /** The app's own icon, square, from its repository's brand folder (192x192 WebP in public/work/apps/icons/). */
  icon?: { src: string; alt: string };
  /** Brand name and colours from the app's brand guide, for anyone (or any agent) building on it. */
  brand?: { mark: string; colors: { name: string; hex: string; use: string }[] };
  /**
   * What a developer or an AI agent needs to judge the app as a starting point for a build: where the
   * code lives, how it is laid out, how to run it, where it stands and under what license. Shown in a
   * "For developers and AI agents" panel on /websites and listed in /llms.txt.
   */
  build?: {
    /** Who can read the source. A private repository is not linked; visitors ask for access instead. */
    source: string;
    layout: { path: string; what: string }[];
    run: string[];
    status: string[];
    license: string;
  };
}

export const APPS: AppProject[] = [
  {
    slug: 'ringdash',
    name: 'RingDash',
    page: '/ringdash',
    platform: 'Web app, installable',
    status: 'In development',
    launched: '2026',
    what: 'Call tracking and a callback queue for personal injury firms.',
    facts: [
      'Ring groups that ring every phone at once.',
      'Missed calls become a callback queue with push alerts.',
      'Reports on answer rate, spam and callback speed.',
    ],
    stack: 'Python · FastAPI, Postgres, Twilio',
    image: { src: '/work/apps/ringdash/overview.webp', width: 1054, height: 749, frame: 'desktop' },
    gallery: [
      { src: '/work/apps/ringdash/calls.webp', width: 1054, height: 689, alt: 'RingDash All Calls table with filters' },
      { src: '/work/apps/ringdash/clients.webp', width: 1054, height: 689, alt: 'RingDash clients and tracking numbers' },
      { src: '/work/apps/ringdash/mobile-overview.webp', width: 406, height: 636, alt: 'RingDash overview on a phone' },
    ],
  },
  {
    slug: 'markdown-editor',
    name: 'Markdown Editor',
    url: 'https://md.getmarketingbull.com/',
    repo: 'https://github.com/Marketing-Bull/md-preview-pwa',
    platform: 'Browser app, installable',
    status: 'Live',
    launched: '2026',
    what: 'An offline-first Markdown, HTML and Mermaid editor. No accounts, no tracking.',
    facts: [
      'Live preview, Mermaid diagrams and JSON validation.',
      'Export to PDF or HTML, or share as a link.',
      'Saves to the browser only; installs and works offline.',
    ],
    stack: 'React + Vite on Cloudflare · PWA',
    image: { src: '/work/apps/md-editor.webp', width: 1200, height: 750, frame: 'desktop' },
  },
  {
    slug: 'recoup',
    name: 'Recoup',
    repo: 'https://github.com/Marketing-Bull/amb-recoup',
    page: '/recoup',
    testflight: 'https://testflight.apple.com/join/QGcGHjQe',
    platform: 'iPhone, iPad and Mac',
    status: 'TestFlight beta',
    launched: '2026',
    what: 'Track billable hours, miles and expenses, and recoup them.',
    facts: [
      'One SwiftUI app for iPhone, iPad and Mac.',
      'Syncs through your own iCloud; no server.',
      'Dashboard, receipt photos and CSV export.',
    ],
    stack: 'Swift · SwiftUI, SwiftData, CloudKit',
    image: { src: '/work/apps/recoup/dashboard.webp', width: 540, height: 1169, frame: 'phone' },
    gallery: [
      { src: '/work/apps/recoup/time.webp', width: 540, height: 1169, caption: 'Time', alt: 'Recoup Time list with hours and billable amounts per entry' },
      { src: '/work/apps/recoup/mileage.webp', width: 540, height: 1169, caption: 'Mileage', alt: 'Recoup Mileage list with trips, miles and deductible value' },
      { src: '/work/apps/recoup/expenses.webp', width: 540, height: 1169, caption: 'Expenses', alt: 'Recoup Expenses list with categories, amounts and billable flags' },
      { src: '/work/apps/recoup/clients.webp', width: 540, height: 1169, caption: 'Clients', alt: 'Recoup Clients list with hourly rates' },
      { src: '/work/apps/recoup/log-trip.webp', width: 540, height: 1169, caption: 'Log a trip', alt: 'Recoup Log Trip form with repeat-a-recent-trip shortcut and round-trip toggle' },
    ],
  },
  {
    slug: 'keyvault',
    name: 'KeyVault',
    repo: 'https://github.com/Marketing-Bull/KeyVault',
    page: '/keyvault',
    requestAccess: 'a KeyVault build for Mac',
    platform: 'Mac',
    status: 'Source available',
    launched: '2026',
    what: 'A native Mac vault for API keys and developer secrets.',
    facts: [
      'AES-256-GCM per field, unlocked with Touch ID.',
      'Templates for API keys, OAuth and AWS IAM.',
      'Auto-locks, clears the clipboard and flags expiring keys.',
    ],
    stack: 'Swift · SwiftUI, SwiftData, CryptoKit',
    image: { src: '/work/apps/keyvault.webp', width: 1200, height: 750, frame: 'desktop' },
  },
  {
    slug: 'story-spark',
    name: 'Story Spark',
    url: 'https://kids-reading-3rd-grade.vercel.app/',
    repo: 'https://github.com/ababen/kids-reading-3rd-grade',
    platform: 'Browser app, desktop and phone',
    status: 'Live',
    launched: '2026',
    what: 'Reading practice for elementary readers, with comprehension questions.',
    facts: [
      'Hints highlight the paragraph that holds the answer.',
      'A grown-up corner groups results by skill.',
      'Saves on the device; no child accounts.',
    ],
    stack: 'HTML, CSS and JavaScript · Vercel, Upstash Redis',
    image: { src: '/work/apps/story-spark/home.webp', width: 1200, height: 750, frame: 'desktop' },
    gallery: [
      { src: '/work/apps/story-spark/reading.webp', width: 1200, height: 750, alt: 'Story Spark reading screen with a story about a dragon' },
      { src: '/work/apps/story-spark/mobile-home.webp', width: 540, height: 1169, alt: 'Story Spark home screen on a phone' },
      { src: '/work/apps/story-spark/mobile-reading.webp', width: 540, height: 1169, alt: 'Story Spark reading screen on a phone' },
    ],
    video: {
      src: '/work/apps/videos/story-spark.mp4',
      poster: '/work/apps/videos/story-spark.webp',
      seconds: 24,
      uploaded: '2026-12-11',
      scenes: [
        '"Your kid can read the words…" over the opening of a story, The dragon who stole lunch.',
        '"Reading turns into a little adventure": the Story Spark home screen.',
        '"Short stories, then 4 clue checks": a question about why the dragon took the sandwich, with three answers.',
        '"It highlights the clue": the paragraph that holds the answer lights up.',
        '"See which skills to practice next": the grown-up table of results by skill, first try and with help.',
        'End card: Story Spark, short reading adventures for kids that play in the browser.',
      ],
    },
  },
  {
    slug: 'dino-defenders',
    name: 'Dino Defenders',
    url: 'https://dino-defenders.vercel.app/',
    platform: 'Browser game, desktop and phone',
    status: 'Live',
    launched: '2026',
    what: 'A tower-defense game for practicing multiplication and division.',
    facts: [
      'Sixteen waves, with bosses at 8 and 16.',
      'Questions pause the game; wrong answers cost nothing.',
      'Visual hints for every times-table fact.',
    ],
    stack: 'HTML, CSS and JavaScript modules · no build step',
    image: { src: '/work/apps/dino-defenders/board.webp', width: 1200, height: 750, frame: 'desktop' },
    gallery: [
      { src: '/work/apps/dino-defenders/question.webp', width: 1200, height: 750, alt: 'Dino Defenders multiplication question: 3 × 2' },
      { src: '/work/apps/dino-defenders/mobile-board.webp', width: 540, height: 1169, alt: 'Dino Defenders game board on a phone' },
      { src: '/work/apps/dino-defenders/mobile-question.webp', width: 540, height: 1169, alt: 'Dino Defenders question on a phone' },
    ],
    video: {
      src: '/work/apps/videos/dino-defenders.mp4',
      poster: '/work/apps/videos/dino-defenders.webp',
      seconds: 23,
      uploaded: '2026-12-11',
      scenes: [
        '"Does your kid groan at times tables?" over 7 × 8 = ?',
        '"Every right answer earns gems": a multiplication question with four answers.',
        '"Gems build dinos that guard the eggs": the jungle board with dino defenders on the path.',
        '"Stuck? The hint shows why": 5 × 3 drawn as five groups of three.',
        '"Not into dinos? Unicorns or robots": the same game with the unicorn theme.',
        'End card: Dino Defenders, times tables practice in the browser with no sign-up.',
      ],
    },
  },
  {
    slug: 'kids-activities-helper',
    name: 'Kids Activities Helper',
    url: 'https://kids-activity-picker-sigma.vercel.app/',
    platform: 'Browser app, phone and iPad first',
    status: 'Live',
    launched: '2026',
    what: 'Kids pick the weekend plan from real places and events around Palm Beach Gardens.',
    facts: [
      '40 places with drive time and cost, filtered by free, rainy day or under 15 minutes.',
      'Events read from town, library and venue calendars, with new ones every Monday.',
      'Everything the kids pick lands in one family plan.',
    ],
    stack: 'HTML and JavaScript · Python calendar feeds on GitHub Actions',
    video: {
      src: '/work/apps/videos/kids-activities-helper.mp4',
      poster: '/work/apps/videos/kids-activities-helper.webp',
      seconds: 25,
      uploaded: '2026-12-11',
      scenes: [
        '"Parents, stop googling this" over a search box.',
        '"Let your kids plan it instead": the app asks what we are doing this weekend in Palm Beach Gardens.',
        '"One tap and it\'s in the plan": DuBois Park Lagoon is stamped into the family plan.',
        '"Filter by free, rainy day or under 15 min": the Places to go filters.',
        '"New events every Monday": the weekend page again.',
        'End card: Kids Activities Helper, Palm Beach Gardens and around, plays in the browser.',
      ],
    },
  },
  {
    slug: 'ems-workout-app',
    name: 'EMS Coach',
    url: 'https://www.emscoach.app/',
    requestAccess: 'the EMS Coach TestFlight beta for iPhone and iPad',
    platform: 'iPhone and iPad (TestFlight), web app',
    status: 'TestFlight beta',
    launched: '2026',
    what: 'A guided EMS workout for people who own an EMS suit and train without a trainer.',
    facts: [
      'Counts the 4-second squeeze and 4-second release out loud, with a timer bar.',
      'A 3D body lights up the muscle pads working in each move.',
      'Sessions stop at 20 minutes, and a safety check comes before the first one.',
    ],
    stack: 'HTML and JavaScript · three.js, ElevenLabs voice · Expo iPhone app',
    icon: { src: '/work/apps/icons/ems-coach.webp', alt: 'EMS Coach app icon, a coach in a winner pose inside a timer ring' },
    brand: {
      mark: 'Guide: the coach in a winner pose (coral) inside a timer ring. Wordmark "EMS" in coral, "Coach" in ink, Nunito Black.',
      colors: [
        { name: 'Coral', hex: '#FF3B4E', use: 'Squeeze (4 seconds on), main buttons' },
        { name: 'Mint', hex: '#33DCBC', use: 'Release (4 seconds off)' },
        { name: 'Night plum', hex: '#0D0B14', use: 'Dark background, icon base' },
        { name: 'Mist', hex: '#F4F3F8', use: 'Light background' },
      ],
    },
    build: {
      source: 'Private repository. Ask for access.',
      layout: [
        { path: 'index.html', what: 'The whole web app in one file (HTML, CSS and JavaScript). Installable, works offline.' },
        { path: 'sw.js', what: 'Service worker that saves the app, 3D engine, fonts and voice lines on the device.' },
        { path: 'voice.json, videos.json', what: 'Lists of the recorded voice lines and the optional studio clips.' },
        { path: 'native/', what: 'Expo (SDK 58, React Native) app for iPhone and iPad. It opens the web app full screen and adds keep-awake, sound on silent mode and a rest-day reminder.' },
        { path: 'brand/', what: 'Logo, app icons and brand guide.' },
        { path: 'docs/PLAN.md', what: 'Product plan: session rules, screens, roadmap, safety and open questions.' },
      ],
      run: [
        'Web app: python3 -m http.server 8000 in the repo root, then open http://localhost:8000',
        'iPhone app: cd native && npm ci, then npx eas-cli build --platform ios (Expo EAS)',
      ],
      status: [
        'Web app live at emscoach.app, static files on Vercel with no build step.',
        'iPhone and iPad app in TestFlight, version 1.0.0.',
      ],
      license: 'All rights reserved, Marketing Bull, LLC. No open-source license.',
    },
    video: {
      src: '/work/apps/videos/ems.mp4',
      poster: '/work/apps/videos/ems.webp',
      seconds: 22,
      uploaded: '2026-12-11',
      scenes: [
        '"Got an EMS suit, but no trainer?" over a 3D figure doing a squat.',
        '"It times every impulse": a countdown during a 4-second squeeze.',
        '"The body lights up the pads that are working": chest, arms and legs glow.',
        '"Always 20 minutes or less": the whole workout, every time.',
        '"Safety first": check with your doctor before using EMS if you have a pacemaker or implanted device, are pregnant, or have epilepsy or seizures.',
        'End card: EMS session player, guided EMS sessions for training on your own.',
      ],
    },
  },
  {
    slug: 'calisthenics-app',
    name: 'Calisthenics',
    testflight: 'https://testflight.apple.com/join/A7u18gPB',
    platform: 'iPhone (TestFlight), browser prototype',
    status: 'TestFlight beta',
    launched: '2026',
    what: 'A free home workout coach that starts with three moves and no equipment, and grows as you add gear.',
    facts: [
      'Starts with squats, Superman back raises and knee push-ups. Pull-ups appear once you say you have a bar.',
      'Pick your workout days and your level. Workouts and the streak save on the phone, with no account.',
      'The browser prototype has a voice coach and a camera rep check. Both are coming to the iPhone app next.',
    ],
    stack: 'Expo and React Native, TypeScript, SQLite · prototype in JavaScript, MediaPipe Pose',
    icon: { src: '/work/apps/icons/calisthenics.webp', alt: 'Calisthenics app icon, three stacked stones' },
    brand: {
      mark: 'Balance: three stacked stones. The app name is not final, so the mark carries no name or letter.',
      colors: [
        { name: 'Stone Coral', hex: '#FF7A59', use: 'Bottom stone, warm highlights' },
        { name: 'Sun', hex: '#FFD066', use: 'Top stone, small accents' },
        { name: 'Cream', hex: '#FFF8F0', use: 'App background, splash' },
        { name: 'Action coral', hex: '#E8431F', use: 'Main buttons' },
      ],
    },
    build: {
      source: 'Private repository. Ask for access.',
      layout: [
        { path: 'app/', what: 'Expo (SDK 58) iPhone app: React Native, TypeScript, Expo Router, SQLite.' },
        { path: 'content/', what: 'Every exercise and program as JSON with schemas. Moves are added or removed without code changes.' },
        { path: 'prototype/', what: 'Web prototype in plain JavaScript and canvas: Learn the moves, the hands-free workout player and the Exercise Studio.' },
        { path: 'tools/', what: 'Content checker and bundler, prototype build and tests.' },
        { path: 'brand/', what: 'Balance logo, app icons and App Store screenshots.' },
        { path: 'docs/PLAN.md', what: 'Build plan: scope by version, screens, exercise model, form check, voice, privacy and milestones.' },
      ],
      run: [
        'Content and prototype: npm install && npm run build, then serve prototype/workout with python3 -m http.server 8000',
        'iPhone app: cd app && npm ci && npm start (Expo dev server); npm run check runs the tests',
        'Builds and updates run on Expo EAS from GitHub Actions.',
      ],
      status: [
        'iPhone app in TestFlight: welcome questions, the Today screen, settings and saved workouts.',
        'The hands-free player with the voice coach is the next milestone.',
        'No account and no network calls. Everything stays on the phone.',
      ],
      license: 'All rights reserved, Marketing Bull, LLC. No open-source license.',
    },
    video: {
      src: '/work/apps/videos/calisthenics.mp4',
      poster: '/work/apps/videos/calisthenics.webp',
      seconds: 22,
      uploaded: '2026-12-11',
      scenes: [
        '"Want to work out at home, but no idea where to start?"',
        '"It shows you the move first": the bottom of a squat, thighs level with the floor, chest up.',
        '"Then hit start": today\'s home workout.',
        '"So you can put the phone down": a pull-up with the spoken cue "Drive elbows down to your ribs."',
        'End card: Learn the moves, a free guided home workout coach for squats, push-ups and pull-ups.',
      ],
    },
  },
];

/** Prefilled contact-form messages for "Request access" links, keyed by app slug. */
export const APP_ACCESS_REQUESTS: Record<string, string> = Object.fromEntries(
  APPS.filter((a) => a.requestAccess && !a.testflight).map((a) => [a.slug, `I'd like access to ${a.requestAccess}.`]),
);
