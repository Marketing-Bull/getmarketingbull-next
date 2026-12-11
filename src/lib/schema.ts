import { COMPANY, type Offer } from './constants';

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${COMPANY.website}/#organization`,
  name: COMPANY.legalName,
  alternateName: COMPANY.name,
  url: COMPANY.website,
  logo: `${COMPANY.website}/logo.png`,
  telephone: COMPANY.phoneFormatted,
  email: COMPANY.email,
  description: COMPANY.tagline,
  address: {
    '@type': 'PostalAddress',
    streetAddress: COMPANY.street,
    addressLocality: COMPANY.city,
    addressRegion: COMPANY.state,
    postalCode: COMPANY.zip,
    addressCountry: 'US',
  },
  areaServed: ['Florida', 'United States'],
  sameAs: [...Object.values(COMPANY.social), COMPANY.googleProfile],
};

export function offerSchema(offer: Offer) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: offer.name,
    description: offer.short,
    provider: { '@id': `${COMPANY.website}/#organization` },
    url: `${COMPANY.website}/products/${offer.slug}`,
    areaServed: ['Florida', 'United States'],
    // No Offer/price node: pricing is quoted per engagement and not published,
    // so emitting a price here would contradict the page.
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

/**
 * BreadcrumbList for the three sections that have a real hierarchy. The product and
 * case-study pages already render a visual breadcrumb; this is the markup behind it,
 * so keep the two in step — a trail that disagrees with the page is worse than none.
 */
export function breadcrumbSchema(trail: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${COMPANY.website}${item.url}`,
    })),
  };
}

/**
 * A case study is an Article about the engagement, not a Review or a Product: the
 * subject is the client's outcome, and the claims are ours. `about` names the client
 * as the organization the piece concerns without asserting they endorse anything.
 */
export function caseStudySchema(cs: {
  slug: string;
  client: string;
  industry: string;
  location: string;
  summary: string;
  published: string;
}) {
  const url = `${COMPANY.website}/case-studies/${cs.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${cs.client} case study`,
    description: cs.summary,
    url,
    datePublished: cs.published,
    // The page's own file-based OG image (case-studies/[slug]/opengraph-image.tsx).
    image: `${url}/opengraph-image`,
    author: { '@type': 'Organization', '@id': `${COMPANY.website}/#organization`, name: COMPANY.legalName },
    publisher: { '@id': `${COMPANY.website}/#organization` },
    about: {
      '@type': 'Organization',
      name: cs.client,
      description: `${cs.industry}, ${cs.location}`,
    },
  };
}

/**
 * Person nodes for the team. This is the E-E-A-T signal for a consultancy whose
 * pitch is that the people on the first call do the work, so the names on the page
 * should be legible as entities rather than plain text.
 */
export function personId(name: string): string {
  return `${COMPANY.website}/about-us#${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
}

export function personSchema(person: { name: string; role: string; bio: string; photo: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': personId(person.name),
    name: person.name,
    jobTitle: person.role,
    description: person.bio,
    image: `${COMPANY.website}${person.photo}`,
    worksFor: { '@id': `${COMPANY.website}/#organization` },
    url: `${COMPANY.website}/about-us`,
  };
}

/**
 * The /websites gallery: a CollectionPage whose main entity is an ItemList of the
 * client sites. Each item is a WebSite we built (creator), not one we own, so no
 * publisher or sameAs is claimed for the client.
 */
export function portfolioSchema(sites: { name: string; url: string; what: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${COMPANY.website}/websites`,
    url: `${COMPANY.website}/websites`,
    name: 'Websites built by Marketing Bull',
    isPartOf: { '@id': `${COMPANY.website}/#organization` },
    mainEntity: {
      '@type': 'ItemList',
      itemListOrder: 'https://schema.org/ItemListUnordered',
      numberOfItems: sites.length,
      itemListElement: sites.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'WebSite',
          name: s.name,
          url: s.url,
          description: s.what,
          creator: { '@id': `${COMPANY.website}/#organization` },
        },
      })),
    },
  };
}

/** VideoObject markup for the app demo videos on /websites. Only apps with a video are listed. */
export function appVideoSchema(apps: { slug: string; name: string; what: string; video?: { src: string; poster: string; seconds: number; uploaded: string; scenes: string[] } }[]) {
  return apps
    .filter((a) => a.video)
    .map((a) => ({
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      '@id': `${COMPANY.website}/websites#${a.slug}-video`,
      name: `${a.name} demo`,
      description: `${a.what} ${a.video!.scenes.join(' ')}`,
      thumbnailUrl: `${COMPANY.website}${a.video!.poster}`,
      contentUrl: `${COMPANY.website}${a.video!.src}`,
      uploadDate: a.video!.uploaded,
      duration: `PT${a.video!.seconds}S`,
      creator: { '@id': `${COMPANY.website}/#organization` },
    }));
}
