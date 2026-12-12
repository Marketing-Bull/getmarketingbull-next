/**
 * GA4 measurement id. Not a secret — it ships in client JS on every page and is
 * visible in any browser's network tab. Hardcoded so measurement works on deploy
 * with no configuration; override per-environment with NEXT_PUBLIC_GA_ID. `||`, not
 * `??`: an env var that exists but is empty must fall back, not yield an empty id.
 *
 * This id is only used by the direct gtag snippet in layout.tsx, which is rendered
 * only while NEXT_PUBLIC_GTM_ID is unset. Setting a GTM container id switches the
 * snippet off; GA4 then has to live as a tag inside the container.
 */
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-D5G7PCS5K0';

/**
 * Calendly page for the 20-minute call, embedded on /free-consultation. Public, like the GA id.
 * NEXT_PUBLIC_BOOKING_URL overrides it; set it to a single space to show the request form instead.
 * Its origin must be in frame-src (next.config.ts).
 */
export const BOOKING_URL = (process.env.NEXT_PUBLIC_BOOKING_URL ?? 'https://calendly.com/getmarketingbull/20-minute-call').trim();

/** Ahrefs Web Analytics site key. Public: it ships in every page, like the GA id. */
export const AHREFS_ANALYTICS_KEY = '6woMTP64U6laeFae0BJsHQ';

export const COMPANY = {
  name: 'Marketing Bull',
  legalName: 'Marketing Bull, LLC',
  tagline: 'Growth consultancy for law firms and medical practices.',
  phone: '1-833-GET-BULL',
  phoneFormatted: '1-833-438-2855',
  /** The only form any `tel:` href should use. */
  phoneE164: '+18334382855',
  email: 'hello@getmarketingbull.com',
  street: '319 Clematis Street, Suite 300',
  address: '319 Clematis Street, Suite 300, West Palm Beach, FL 33401',
  city: 'West Palm Beach',
  state: 'FL',
  zip: '33401',
  country: 'USA',
  website: 'https://www.getmarketingbull.com',
  social: {
    linkedin: 'https://www.linkedin.com/company/marketing-bull',
    instagram: 'https://www.instagram.com/getmarketingbull',
    facebook: 'https://www.facebook.com/getmarketingbull',
    twitter: 'https://x.com/getmarketingbull',
  },
  /** Google Business Profile. `googleProfile` is the listing itself (organizationSchema sameAs);
   *  `googleReview` opens the "write a review" dialog on it (footer, /contact-us). */
  googleProfile: 'https://g.page/r/CSH-JcpAfv1QEBM',
  googleReview: 'https://g.page/r/CSH-JcpAfv1QEBM/review',
  /** Not linked anywhere while the app is down; the footer button was removed in Oct 2026. */
  goleadsUrl: 'https://app.goleadsconnect.com',
  bookingUrl: '/free-consultation',
};

/**
 * A2P 10DLC (TCR) opt-in language. Both strings are registered with the carrier campaign
 * word for word — the checkbox label on every lead form and the confirmation text sent
 * after a submission with the box checked. Changing either means re-submitting the campaign.
 * The label gained "Message frequency varies." and the confirmation "Msg frequency varies." on
 * Dec 11, 2026, before the Twilio submission; the campaign must quote both texts exactly.
 */
export const SMS_CONSENT_LABEL =
  'By checking this box, I agree to receive SMS notifications and promotional messages from Marketing Bull, LLC. Message frequency varies. Message & data rates may apply. Reply STOP to unsubscribe, HELP for help.';
export const SMS_OPT_IN_CONFIRMATION =
  'You have successfully opted in to receive SMS notifications and promotional messages from Marketing Bull, LLC. Msg frequency varies. Msg & data rates may apply. Reply STOP to unsubscribe, HELP for help.';

export type OfferSlug = 'website-in-14-days' | 'intake-gap-audit' | 'ai-content-engine' | 'lead-generation';

export interface Offer {
  slug: OfferSlug;
  step: string;
  name: string;
  headline: string;
  short: string;
  /** Meta description when `short` (on-page copy) runs past 160 chars. Falls back to `short`. */
  metaDescription?: string;
  /** Commercial shape of the engagement — commitment and what's bundled. No figures; we quote per firm. */
  terms: string;
  timeline: string;
  bestFor: string;
  problem: string;
  /**
   * Citations for figures in `problem`, in footnote order: `problem` marks them ¹ ², and the
   * product page lists them under the paragraph. Every figure in `problem` needs one.
   */
  problemSources?: { label: string; url: string }[];
  includes: string[];
  /** Areas the engagement grades, shown as a numbered list on the product page. */
  gradedAreas?: { name: string; question: string }[];
  notIncluded: string[];
  process: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
  ctaLabel: string;
  accent: string;
}

export const OFFERS: Offer[] = [
  {
    slug: 'website-in-14-days',
    step: 'Get found',
    name: 'Website in 14 Days',
    headline: 'A law firm or medical website built to convert, live in 14 days, with the scope and price fixed before we start.',
    short:
      'A conversion-built site on a modern stack. Fixed scope, fixed price, fixed deadline. You own the code, the domain, and the data.',
    terms: 'Half at kickoff, half at launch. Includes 12 months of hosting.',
    timeline: '14 business days from kickoff',
    bestFor: 'Firms and practices whose current site is slow, dated, or controlled by a vendor rather than the firm.',
    problem:
      'Prospects Google you before they call you. If the site loads slowly, looks like 2016, or buries the phone number, they call the next firm in the results. Most agency sites also lock you in. You don\'t own the code, and leaving means starting over.',
    includes: [
      'Up to 10 pages: home, practice areas or services, about, team, results, contact, plus legal pages',
      'Built on Next.js, with sub-second load times and no plugins for attackers to exploit',
      'Conversion layout: sticky call button, click-to-call on mobile, short intake form on every page',
      'Local SEO foundation: schema markup, Google Business Profile alignment, Google / Apple / Bing Maps listings',
      'Copy written for your practice area from a structured intake questionnaire. You review it and we revise.',
      'ADA-conscious build (WCAG 2.1 AA targets) and mobile-first responsive design',
      'Lead form wired to your CRM or inbox, with SMS-consent language for compliance',
      '12 months of hosting and SSL, plus a 30-minute handoff call',
      'You own everything: repo, domain, hosting account, content',
    ],
    notIncluded: [
      'Ongoing content or blog writing (see AI Content & Search Engine)',
      'Paid ads management (see Lead Generation)',
      'Custom web applications, client portals, or e-commerce',
      'Professional photography (we use licensed stock or your existing photos)',
    ],
    process: [
      { title: 'Day 1: Kickoff', desc: 'You complete a 20-minute intake questionnaire and share brand assets. We confirm the sitemap.' },
      { title: 'Days 2–8: Build', desc: 'We build all pages, write copy, and configure SEO and tracking. You get a private preview link on day 8.' },
      { title: 'Days 9–12: Revise', desc: 'One structured revision round. You mark up the preview, we apply every change.' },
      { title: 'Days 13–14: Launch', desc: 'DNS cutover, redirects from your old URLs, Search Console submission, handoff call.' },
    ],
    faqs: [
      { q: 'What if I need more than 10 pages?', a: 'Additional pages are quoted per page before we start, so the scope and the fee are settled before anything begins and neither moves mid-project.' },
      { q: 'Do I really own the site?', a: 'Yes. The code lives in a GitHub repository under your account and hosting is in your name. If you ever leave, you take everything.' },
      { q: 'What happens after the 12 months of hosting?', a: 'Hosting renews at a modest monthly rate, or you move it anywhere you like. It\'s a standard Next.js project and the account is in your name.' },
      { q: 'Can you migrate my existing blog posts?', a: 'Up to 10 existing posts come across as part of the build. Beyond that we quote per post before we start.' },
    ],
    ctaLabel: 'Start my website',
    accent: 'red',
  },
  {
    slug: 'intake-gap-audit',
    step: 'Get signed',
    name: 'Intake Gap Audit',
    headline: 'Find out exactly how many cases your intake is losing, and what each one costs you.',
    short:
      'Two mystery-shop calls, a full audit against our PI & medical intake checklist, and an ROI report that puts a dollar figure on the leak.',
    terms: 'Paid upfront, and credited in full toward any engagement you start within 60 days.',
    timeline: '5 business days',
    bestFor: 'Firms spending on lead generation who suspect the problem isn\'t the leads.',
    problem:
      'Only a quarter of law firms reply to a web lead within five minutes, and 26% never reply at all.¹ And about 17.5% of calls to law firms come in outside weekday 9 to 5.² You\'re paying for leads and losing them at the front desk, and nobody inside the firm can see it happening.',
    problemSources: [
      {
        label: 'Hennessey Digital, 2025 Lead Form Response Time Study (1,333 U.S. law firms, Q1 2025)',
        url: 'https://hennessey.com/2025-lead-form-response-time-study',
      },
      {
        label: 'Market My Market, "What Does Your Firm Lose by Being \'9 to 5\'?" (30,000 calls to its law-firm clients over six months)',
        url: 'https://www.marketmymarket.com/legal-marketing/what-does-your-firm-lose-by-being-9-to-5/',
      },
    ],
    includes: [
      'Two mystery-shop calls scored on a timestamped scorecard: one during business hours, one after hours',
      'Web form and chat response test with timestamps',
      'Full audit against the Marketing Bull Intake Checklist, with a grade from A to F on each of the 10 areas listed below',
      'CRM and intake workflow review, if you give us read-only access',
      'Intake ROI Report: a personalized "cost of lost opportunity" estimate using your lead volume and average case value',
      'Prioritized fix list: what to change first, what it costs, and what it\'s worth',
      '45-minute readout call to walk through the scorecards and report',
    ],
    gradedAreas: [
      { name: 'Speed to lead', question: 'How fast does your team respond to a new call, form or chat?' },
      { name: 'Call answer rate', question: 'What share of calls does a person actually answer?' },
      { name: 'After-hours handling', question: 'What happens to a call that comes in after 5 pm or on a weekend?' },
      { name: 'Sign-up rate', question: 'Of the calls that connect, how many become signed clients?' },
      { name: 'Follow-up', question: 'What happens to a lead that doesn\'t sign on the first call?' },
      { name: 'Call review', question: 'Does anyone at the firm listen back to intake calls and correct them?' },
      { name: 'CRM and lead tracking', question: 'Can you trace every lead from its first contact to a signed case?' },
      { name: 'Staff training and scripts', question: 'Does every intake specialist know what to say and ask?' },
      { name: 'Referral tracking', question: 'Do you know which referral sources send cases worth taking?' },
      { name: 'Marketing attribution', question: 'Can you tell which ads produce signed cases, and which only produce calls?' },
    ],
    notIncluded: [
      'Implementation of the fixes (that\'s a separate engagement, and this audit is credited toward it)',
      'Staff training',
      'Ongoing monitoring',
    ],
    process: [
      { title: 'Day 1: Setup', desc: 'You tell us your lead sources and average case value. We schedule the mystery shops without telling your staff, and the first one runs the same day.' },
      { title: 'Days 1–3: Test', desc: 'We call during business hours and after hours, submit forms, and use your chat like a real prospect would. Every response is timestamped and scored.' },
      { title: 'Day 4: Score', desc: 'We score every touchpoint against the checklist and build your ROI model.' },
      { title: 'Day 5: Readout', desc: 'You get the report, the scorecards, and a call to walk through what to fix first.' },
    ],
    faqs: [
      { q: 'Will my staff know they\'re being tested?', a: 'Not unless you tell them. Our tester calls exactly like a prospect would and scores the interaction on a timestamped scorecard. We don\'t record calls, because Florida is an all-party consent state.' },
      { q: 'Is the audit fee refundable?', a: 'No, but it\'s credited in full toward any Marketing Bull engagement you start within 60 days. If you act on the findings, the audit pays for itself.' },
      { q: 'We don\'t have a CRM. Can you still audit us?', a: 'Yes. The mystery shops and ROI report don\'t depend on a CRM. We\'ll note it as a gap.' },
    ],
    ctaLabel: 'Book my audit',
    accent: 'blue',
  },
  {
    slug: 'ai-content-engine',
    step: 'Get called',
    name: 'AI Content & Search Engine',
    headline: 'Show up in Google and in AI answers every week, without writing a word.',
    short:
      'A managed content system that publishes search- and AI-optimized content to your site every week, tracks where you appear in ChatGPT, Perplexity, and Google AI Overviews, and reports it monthly.',
    metaDescription:
      'Managed content that publishes search- and AI-optimized pages weekly, tracks where you appear in ChatGPT, Perplexity and AI Overviews, and reports it monthly.',
    terms: 'Monthly. 3-month minimum, then month-to-month, cancel with 30 days notice.',
    timeline: 'First content live within 10 business days',
    bestFor: 'Firms and practices that want to compound organic visibility without hiring a writer or an SEO agency.',
    problem:
      'Prospects are asking ChatGPT and Google "best personal injury lawyer near me" and getting an answer with three names in it. If you\'re not one of them, you don\'t exist. Traditional SEO agencies sell you a blog nobody reads; AI-generated spam gets your site penalized. What wins now is the middle path: expert-reviewed, structured, locally specific content at volume.',
    includes: [
      '4 long-form articles per month (1,200–2,000 words), built on your practice areas and the questions prospects actually ask',
      'Every article structured for both Google (E-E-A-T, schema, internal linking) and AI engines (citable answers, entity clarity)',
      'Attorney or physician review. Nothing publishes without a human in your firm approving it',
      'Weekly Google Business Profile posts',
      'Monthly AI visibility report: where you appear in ChatGPT, Perplexity, Gemini, and Google AI Overviews for your target queries',
      'Monthly search report from Ahrefs: rankings, traffic, and the pages driving calls',
      'Quarterly content strategy review and topic plan',
      'Published directly to your site on WordPress, Next.js, or most other CMS platforms',
    ],
    notIncluded: [
      'Website build or redesign (see Website in 14 Days)',
      'Paid ads (see Lead Generation)',
      'Link-buying or private blog networks, which put your domain at risk',
      'Social media management beyond Google Business Profile',
    ],
    process: [
      { title: 'Week 1: Foundation', desc: 'Keyword and AI-query research, competitor gap analysis, 90-day topic plan. You approve the plan.' },
      { title: 'Week 2: First publish', desc: 'First article and GBP posts go through your review and go live. Tracking baselines are recorded.' },
      { title: 'Monthly: Publish & report', desc: 'Four articles, four GBP posts, one report showing rankings and AI visibility movement.' },
      { title: 'Quarterly: Strategy', desc: 'We review what moved the needle and rebalance the next 90 days of topics.' },
    ],
    faqs: [
      { q: 'Is this AI-written content?', a: 'It\'s AI-drafted, structured by our system, and reviewed by a human in your firm before it publishes. Google penalizes unreviewed AI spam, not AI-assisted content that\'s accurate and useful. The review step is what keeps you on the right side of that line.' },
      { q: 'How long until we see results?', a: 'Google Business Profile changes and AI citations can move within 30–60 days. Organic rankings for competitive terms typically take 90–180 days to compound. The 3-month minimum exists because anything shorter can\'t show you a real trend.' },
      { q: 'Do we keep the content if we cancel?', a: 'Yes. Everything published on your site is yours.' },
      { q: 'Can you write about our specific case results?', a: 'Yes, within Florida Bar advertising rules. We flag anything that needs a disclaimer or that can\'t be claimed.' },
    ],
    ctaLabel: 'Start publishing',
    accent: 'emerald',
  },
  {
    slug: 'lead-generation',
    step: 'Get in front',
    name: 'Lead Generation',
    headline: 'Paid search and social run end to end: the ads, the pages they land on, and the tracking that shows which clicks became cases.',
    short:
      'Google and Meta ads managed as one system: campaigns, the landing pages behind them, and call and form tracking wired to your CRM so every lead carries the campaign that produced it.',
    metaDescription:
      'Google and Meta ads run as one system: campaigns, their landing pages, and call and form tracking wired to your CRM so every lead carries its source campaign.',
    terms: 'Monthly. 3-month minimum, then month-to-month, cancel with 30 days notice. Ad spend is paid directly to the platforms, never through us.',
    timeline: 'First campaigns live within 10 business days',
    bestFor: 'Firms and practices that need case or patient volume now, and want to know which ads produced it.',
    problem:
      'Most ad reporting stops at the click. You get impressions, cost per click, maybe form fills, and no idea which campaign produced a signed case or a booked patient. Meanwhile the calls those ads generate go untracked entirely, so the keyword doing the most work can look like it does none. Budget then follows the numbers that are easy to measure instead of the ones that matter.',
    includes: [
      'Campaign build and management on Google Ads, Meta, or both, depending on which your market responds to',
      'Keyword, audience and competitor research specific to your practice areas and service area',
      'Conversion-built landing pages for each campaign, matched to the ad that sent the visitor',
      'Call tracking with dynamic number insertion, so phone leads are attributed to the campaign and keyword behind them',
      'Lead routing into your CRM with source, campaign and keyword attached to every record',
      'Weekly search-term, placement and bid review, so spend stops reaching the wrong searches',
      'Ad and landing page testing, with changes made on evidence rather than opinion',
      'Monthly report tying spend to leads, and leads to signed matters or booked appointments wherever your CRM records the outcome',
      'Florida Bar advertising-rule review on legal ad copy, and platform policy review on medical',
    ],
    notIncluded: [
      'Ad spend itself. You pay the platforms directly and the accounts stay in your name',
      'Website work beyond the campaign landing pages (see Website in 14 Days)',
      'Organic search and content (see AI Content & Search Engine)',
      'Answering the phone. Ads create the call, and what happens next is intake, which the Intake Gap Audit covers',
      'Tracking pixels on anything behind a patient login or portal',
    ],
    process: [
      { title: 'Week 1: Foundation', desc: 'Accounts built or accessed in your name, conversion and call tracking installed, research into the searches and audiences that convert in your market.' },
      { title: 'Week 2: Launch', desc: 'First campaigns and landing pages go live against an agreed budget. Baselines are recorded so later changes can be measured against something.' },
      { title: 'Weekly: Manage', desc: 'Search terms, placements, bids and creative reviewed. Waste cut, winners scaled, and every change logged with the reason for it.' },
      { title: 'Monthly: Report', desc: 'Spend, leads, cost per lead, and cost per signed case or booked patient where your CRM records the outcome. Next month is planned against that.' },
    ],
    faqs: [
      { q: 'Do you mark up our ad spend?', a: 'No. You pay Google and Meta directly, the accounts are created in your name, and you keep them if you leave. We are paid for managing the work, not for how much of your budget we place.' },
      { q: 'Should we run Google Ads or Meta?', a: 'It depends on whether people search for what you do or need to be shown it. Personal injury and most medical specialties have real search demand, so paid search usually leads and Meta handles retargeting and awareness. We will tell you on the first call which we think fits, and running one rather than both is a perfectly good answer.' },
      { q: 'How do you track phone calls?', a: 'Dynamic number insertion: the number shown on your site changes with how the visitor arrived, so a call can be tied to the campaign and keyword that produced it. The numbers forward to your real line and your staff answer normally. We do not record calls, because Florida is an all-party consent state.' },
      { q: 'Can you work with our existing ad accounts?', a: 'Yes, and we prefer it, because the account history is worth keeping. We take a documented snapshot of what is running before changing anything, so you can see exactly what moved and why.' },
      { q: 'What about ads for a medical practice?', a: 'Platform policy limits how health-related audiences can be targeted, and we do not place tracking pixels on anything behind a patient login or portal. Campaigns are built around what someone is actively searching for, not around inferences about their condition.' },
    ],
    ctaLabel: 'Start my campaigns',
    accent: 'amber',
  },
];

const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

/**
 * How many engagements there are, as a word ("four"), so copy that counts them
 * can't drift from OFFERS. Pass `true` for sentence case ("Four").
 */
export function offerCountWord(capitalize = false): string {
  const w = NUMBER_WORDS[OFFERS.length] ?? String(OFFERS.length);
  return capitalize ? w.charAt(0).toUpperCase() + w.slice(1) : w;
}

/** Every engagement name as one English list: "A, B, C, and D". */
export function offerNameList(): string {
  const names = OFFERS.map((o) => o.name);
  return names.length < 3 ? names.join(' and ') : `${names.slice(0, -1).join(', ')}, and ${names[names.length - 1]}`;
}

export const NAV_LINKS = [
  {
    label: 'How We Help',
    href: '/engagements',
    submenu: OFFERS.map((o) => ({ label: o.name, href: `/products/${o.slug}` })),
  },
  {
    label: 'Who We Serve',
    href: '/services',
    submenu: [
      { label: 'Law Firms', href: '/services/law-firms' },
      { label: 'Medical Practices', href: '/services/medical' },
      { label: 'Intake Optimization', href: '/services/intake-optimization' },
    ],
  },
  {
    label: 'About',
    href: '/about-us',
    submenu: [
      { label: 'Our Team', href: '/about-us' },
      { label: 'Case Studies', href: '/case-studies' },
      { label: "Websites We've Built", href: '/websites' },
      { label: 'Resources', href: '/resources' },
      { label: 'Blog', href: '/blog' },
    ],
  },
  { label: 'Start a Conversation', href: '/free-consultation', cta: true },
];

/**
 * Footer link columns, grouped by what a visitor came to do: find their industry, pick a
 * service, try a free tool, read a guide, or check who we are. Link text names the topic of the
 * page it points to ("Law firm marketing", not "For Law Firms") because footer anchors are a
 * sitewide internal-link signal. Guides are blog slugs; the footer drops any slug not in POSTS.
 */
export const FOOTER_NAV: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: 'Who we serve',
    links: [
      { label: 'Law firm marketing', href: '/services/law-firms' },
      { label: 'Medical practice marketing', href: '/services/medical' },
      { label: 'Intake optimization', href: '/services/intake-optimization' },
    ],
  },
  {
    title: 'How we help',
    links: [
      ...OFFERS.map((o) => ({ label: o.name, href: `/products/${o.slug}` })),
      { label: 'All engagements', href: '/engagements' },
    ],
  },
  {
    title: 'Free tools',
    links: [
      { label: 'AI website audit', href: '/ai-website-audit' },
      { label: 'PI intake scorecard', href: '/pi-intake-scorecard' },
      { label: 'Florida Bar ad audit', href: '/resources#fl-bar-ad-audit' },
      { label: 'RingDash call tracking', href: '/ringdash' },
      { label: 'All free resources', href: '/resources' },
    ],
  },
  {
    title: 'Guides',
    links: [
      { label: 'Personal injury intake guide', href: '/blog/ultimate-guide-to-personal-injury-intake' },
      { label: 'Speed to lead for law firms', href: '/blog/speed-is-key-when-converting-legal-leads-to-clients' },
      { label: 'Launching an AI-built law firm site', href: '/blog/launching-an-ai-built-law-firm-website' },
      { label: 'Patient recall systems', href: '/blog/patient-recall-system-reactivated-lapsed-patients' },
      { label: 'All articles', href: '/blog' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About and team', href: '/about-us' },
      { label: 'Case studies', href: '/case-studies' },
      { label: "Websites we've built", href: '/websites' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact-us' },
    ],
  },
];

/** Our open-source apps. Off-topic for law and medical search, so they sit in the footer's bottom row. */
export const FOOTER_APPS = [
  { label: 'Recoup', href: '/recoup' },
  { label: 'KeyVault', href: '/keyvault' },
  { label: 'Markdown Editor', href: 'https://md.getmarketingbull.com' },
];

export const TESTIMONIALS = [
  { name: 'Todd D. Muhlstock, Esq.', company: 'WeSueThem.com', quote: "I have personally referred this team to colleagues and clients because I knew I could trust the results. They don't just generate leads — they make sure you close them.", rating: 5 },
  { name: 'Angela McMullin', company: '3D Dental', quote: 'Alexander is the best! He goes above and beyond to make sure his clients are happy and getting results.', rating: 5 },
  { name: 'Laura Cole, Esq.', company: 'Attorney at Law', quote: 'Marketing Bull is excellent!!', rating: 5 },
  { name: 'Vinay Gaonkar', company: 'GreenBills', quote: 'Excellent results on leads and client conversions.', rating: 5 },
];

/**
 * Product name sent by the done-for-you form under the AI Website Audit report. It is not an
 * entry in OFFERS (no product page), so /api/lead allows it by name.
 */
export const AUDIT_FINISH_PRODUCT = 'Finish my AI-built site';

export function getOffer(slug: string): Offer | undefined {
  return OFFERS.find((o) => o.slug === slug);
}

/**
 * How a site we build keeps improving after launch. Each step restates what the Website in
 * 14 Days and AI Content & Search Engine offers above already include; change those first.
 * Shown on the home page and in /llms.txt.
 */
export const IMPROVEMENT_LOOP: { step: string; desc: string }[] = [
  { step: 'Measure', desc: 'Every site we build ships with tracking set up, is submitted to Google Search Console, and sends its leads to your CRM, so each change has a number to move.' },
  { step: 'Find', desc: 'Each month we read where you rank in Google, where ChatGPT, Perplexity, Gemini and AI Overviews mention you, and which pages bring calls.' },
  { step: 'Fix and publish', desc: 'New pages go up every week and fixes ship as reviewed code changes. Nothing goes live until someone at your firm approves it.' },
  { step: 'Repeat', desc: 'Each quarter we drop the topics that did not move calls or rankings and plan the next 90 days.' },
];

/** The two ways to work with us, in the words the founder uses: tinker with AI, or done for you. */
export const WAYS_TO_WORK: { label: string; title: string; desc: string; links: { href: string; label: string }[] }[] = [
  {
    label: 'Do it yourself',
    title: 'Tinker with AI.',
    desc: 'Our free tools score your website and your intake. The AI Website Audit also writes the prompt you paste back into Lovable, Bolt or v0 to fix what it finds.',
    links: [
      { href: '/ai-website-audit', label: 'Run the AI Website Audit' },
      { href: '/pi-intake-scorecard', label: 'Score your intake' },
    ],
  },
  {
    label: 'Done for you',
    title: 'Or we get it done.',
    desc: 'We build the site in 14 days, then run the loop for you every month: new pages, fixes, and a report on rankings, AI mentions and calls.',
    links: [
      { href: '/products/website-in-14-days', label: 'Website in 14 Days' },
      { href: '/products/ai-content-engine', label: 'AI Content & Search Engine' },
    ],
  },
];
