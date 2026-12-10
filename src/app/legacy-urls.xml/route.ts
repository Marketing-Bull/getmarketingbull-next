/**
 * Temporary sitemap of the old WordPress URLs that Google still shows in search.
 *
 * Every URL here 301s to its new page (host redirect to www, then LEGACY_REDIRECTS in
 * next.config.ts). Google last crawled some of them before the move, so it still ranks the
 * old URL instead of the new one. Submitting this file in Search Console asks Google to
 * recrawl them, see the redirect, and pass the old rankings to the new pages.
 *
 * Not linked from robots.ts on purpose: it is submitted once by hand, then removed in
 * Search Console (and deleted here) once these URLs show "Page with redirect", a few
 * weeks later. The list is the non-www URLs with impressions in Search Console,
 * Jun 14 to Dec 10 2026.
 */
export const dynamic = 'force-static';

const LEGACY_URLS = [
  '/the-ultimate-guide-to-dermatology-marketing-10-creative-ideas-to-boost-your-practice/',
  '/ultimate-guide-to-personal-injury-intake/',
  '/speed-is-key-when-converting-legal-leads-to-clients/',
  '/contact-us/',
  '/about-us/',
  '/careers/',
  '/case-studies/',
  '/privacy-policy/',
  '/resources/',
  '/blog/',
  '/free-consultation/',
  '/tos/',
  '/accessibility-statement/',
  '/webinars/',
  '/team-member/alexander-m-babenchuk/',
  '/team-member/yossi-ben-barouch/',
  '/case_studies/barshay-rizzo-lopez/',
  '/case_studies/metropolitan-orthopedics/',
  '/case_studies/queens-hyperbaric/',
  '/case_studies/cash-4-home-fl/',
  '/case_studies/new-path-title/',
  '/case_studies/blue-star-urgent-care-urgent-care/',
  '/case_studies/tiio-capital-hard-money-loans/',
  '/case_studies/trakcharts-medical-referral-management-software/',
  '/category/industry/legal/',
  '/category/industry/medical/',
];

// The old site lived on the bare domain, so these are listed exactly as Google knows them.
// A sitemap may list another host's URLs when both are in the same Search Console domain
// property (sc-domain:getmarketingbull.com), which they are.
const OLD_HOST = 'https://getmarketingbull.com';

export function GET() {
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...LEGACY_URLS.map((p) => `  <url><loc>${OLD_HOST}${p}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
