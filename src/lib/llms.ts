import { COMPANY, IMPROVEMENT_LOOP, OFFERS, WAYS_TO_WORK } from './constants';
import { CASE_STUDIES } from './caseStudies';
import { POSTS, type BlogPost } from './blog';
import { RESOURCES } from './resources';
import { PI_FUNNEL_SHORT_ANSWER, PI_FUNNEL_STAGES } from './funnel';
import { APPS } from './portfolio';

/**
 * Plain-text Markdown views of the site for AI assistants and crawlers (llmstxt.org format).
 * /llms.txt is the map: what the company does and where each page is. /llms-full.txt adds
 * every blog post in full. Both are built from the same data as the pages, so they never
 * say something the site does not.
 */
const url = (path: string) => `${COMPANY.website}${path}`;

const STATIC_PAGES: { path: string; name: string; note: string }[] = [
  { path: '/services/law-firms', name: 'Law firms', note: 'Marketing and intake work for personal injury firms' },
  { path: '/services/medical', name: 'Medical practices', note: 'Patient acquisition for medical practices' },
  { path: '/services/intake-optimization', name: 'Intake optimization', note: 'How a firm answers, qualifies and follows up with new leads' },
  { path: '/engagements', name: 'Engagements', note: 'Every fixed-scope engagement; fees are quoted per firm' },
  { path: '/case-studies', name: 'Case studies', note: 'Work for clients, with what was built' },
  { path: '/websites', name: "Websites we've built", note: 'Every client site, with facts read from the live site, and the apps we have built, with demo videos' },
  { path: '/about-us', name: 'About', note: 'Who runs Marketing Bull' },
  { path: '/contact-us', name: 'Contact', note: `${COMPANY.phone}, ${COMPANY.email}` },
  { path: '/free-consultation', name: 'Book a call', note: 'A 20-minute consultation' },
];

/** Every study cited in a blog post, once each, in the order first cited. */
function citedSources(): { label: string; url: string }[] {
  const seen = new Map<string, { label: string; url: string }>();
  for (const p of POSTS) for (const s of p.content) if (s.type === 'sources') for (const l of s.links ?? []) if (!seen.has(l.url)) seen.set(l.url, l);
  return [...seen.values()];
}

export function llmsIndex(): string {
  const lines = [
    `# ${COMPANY.name}`,
    '',
    `> ${COMPANY.tagline} Based in ${COMPANY.city}, Florida. Marketing Bull finds where a personal injury firm or medical practice loses cases or patients, then builds the fix in a fixed-scope engagement with the scope, fee and date agreed in writing before work starts.`,
    '',
    `Contact: ${COMPANY.phone} · ${COMPANY.email} · ${COMPANY.address}`,
    '',
    '## Websites that keep getting better',
    'Marketing Bull builds websites for law firms and medical practices that keep improving after launch, on a loop:',
    ...IMPROVEMENT_LOOP.map((s, i) => `${i + 1}. ${s.step}: ${s.desc}`),
    '',
    'Two ways to work with us:',
    ...WAYS_TO_WORK.map((w) => `- ${w.label}: ${w.desc} (${w.links.map((l) => `[${l.label}](${url(l.href)})`).join(', ')})`),
    '',
    '## Sample personal injury intake funnel, ad to signed retainer',
    ...PI_FUNNEL_STAGES.map((f, i) => `${i + 1}. ${f.stage} (${f.owner}): ${f.what} Measure: ${f.measure}`),
    '',
    '## Free tools',
    ...RESOURCES.map((r) => `- [${r.name}](${url(r.links[0]?.href.startsWith('/') ? r.links[0].href : '/resources')}): ${r.summary}`),
    `- [Sample Personal Injury Intake Funnel](${url('/pi-intake-funnel')}): ${PI_FUNNEL_SHORT_ANSWER}`,
    `- [Law Firm Intake Audit Scorecard](${url('/pi-intake-scorecard')}): 19 questions a personal injury firm scores itself on after-hours coverage, speed to lead, follow-up, Spanish intake and lead tracking.`,
    '',
    '## Engagements',
    ...OFFERS.map((o) => `- [${o.name}](${url(`/products/${o.slug}`)}): ${o.metaDescription ?? o.short}`),
    '',
    ...OFFERS.flatMap((o) => [`### What ${o.name} includes`, ...o.includes.map((i) => `- ${i}`), `Terms: ${o.terms}`, `Timeline: ${o.timeline}`, '']),
    '## Pages',
    ...STATIC_PAGES.map((p) => `- [${p.name}](${url(p.path)}): ${p.note}`),
    '',
    '## Articles',
    ...POSTS.map((p) => `- [${p.title}](${url(`/blog/${p.slug}`)}): ${p.metaDescription ?? p.excerpt}`),
    '',
    "## Apps we've built",
    ...APPS.flatMap((a) => [
      `- [${a.name}](${a.url ?? url(a.page ?? `/websites#${a.slug}`)}): ${a.what} ${a.platform}. Status: ${a.status}.`,
      ...(a.video ? [`  - [${a.video.seconds}-second demo video](${url(a.video.src)}). What it shows: ${a.video.scenes.join(' ')}`] : []),
      ...(a.testflight ? [`  - Install on iPhone: [TestFlight beta](${a.testflight})`] : []),
      ...(a.requestAccess && !a.testflight ? [`  - [Request access](${url(`/contact-us?app=${a.slug}`)}) to ${a.requestAccess}`] : []),
      ...(a.repo ? [`  - Source: [${a.repo.replace('https://github.com/', '')}](${a.repo})`] : []),
    ]),
    '',
    '## App build details',
    'For developers and AI agents judging an app as a starting point for a build.',
    '',
    ...APPS.filter((a) => a.build).flatMap((a) => [
      `### ${a.name}`,
      `- Use it: ${[a.url, a.testflight].filter(Boolean).join(', ') || url(`/websites#${a.slug}`)}`,
      ...(a.requestAccess && !a.testflight ? [`- Request access to ${a.requestAccess}: ${url(`/contact-us?app=${a.slug}`)}`] : []),
      `- Source: ${a.repo ?? `${a.build!.source} ${url(`/contact-us?app=${a.slug}`)}`}`,
      `- Platform: ${a.platform}. Status: ${a.status}.`,
      `- Stack: ${a.stack}`,
      '- Repository layout:',
      ...a.build!.layout.map((l) => `  - \`${l.path}\`: ${l.what}`),
      '- Run it:',
      ...a.build!.run.map((r) => `  - ${r}`),
      '- Where it stands:',
      ...a.build!.status.map((st) => `  - ${st}`),
      ...(a.brand ? [`- Brand: ${a.brand.mark} Colors: ${a.brand.colors.map((c) => `${c.name} ${c.hex} (${c.use})`).join('; ')}.`] : []),
      ...(a.icon ? [`- Icon: ${url(a.icon.src)}`] : []),
      `- License: ${a.build!.license}`,
      '',
    ]),
    '## Case studies',
    ...CASE_STUDIES.map((c) => `- [${c.client}](${url(`/case-studies/${c.slug}`)}): ${c.summary}`),
    '',
    '## Sources we cite',
    'Every figure in our articles links to the study it comes from:',
    ...citedSources().map((l) => `- [${l.label}](${l.url})`),
    '',
    '## Optional',
    `- [All articles in full](${url('/llms-full.txt')}): every article above as plain Markdown`,
    '',
  ];
  return lines.join('\n');
}

function postMarkdown(p: BlogPost): string {
  const out = [`# ${p.title}`, '', `Source: ${url(`/blog/${p.slug}`)}`, `${p.date} · ${p.category}`, ''];
  if (p.answer) out.push(`**${p.answer.q}**`, '', p.answer.a, '');
  for (const s of p.content) {
    if (s.type === 'h2') out.push(`## ${s.text}`, '');
    else if (s.type === 'h3') out.push(`### ${s.text}`, '');
    else if (s.type === 'p' || s.type === 'callout') out.push(s.text ?? '', '');
    else if (s.type === 'ul') out.push(...(s.items ?? []).map((i) => `- ${i}`), '');
    else if (s.type === 'ol') out.push(...(s.items ?? []).map((i, n) => `${n + 1}. ${i}`), '');
    else if (s.type === 'stat-row') out.push(...(s.stats ?? []).map((st) => `- ${st.value}: ${st.label}`), '');
    else if (s.type === 'sources') out.push('Sources:', ...(s.links ?? []).map((l) => `- [${l.label}](${l.url})`), '');
  }
  return out.join('\n');
}

export function llmsFull(): string {
  return [llmsIndex(), ...POSTS.map(postMarkdown)].join('\n\n---\n\n');
}

export const TEXT_HEADERS = { 'Content-Type': 'text/plain; charset=utf-8' };
