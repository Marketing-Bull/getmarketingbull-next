import type { Metadata } from 'next';
import Link from 'next/link';
import CTASection from '@/components/CTASection';
import { COMPANY } from '@/lib/constants';
import { APPS, ARCHIVE, AUDITED, FACT_LABELS, PORTFOLIO, PORTFOLIO_CATEGORIES, type FactLabel } from '@/lib/portfolio';
import { pageMeta } from '@/lib/metadata';
import ZoomImage from '@/components/ZoomImage';
import { AppVideoPlayer, AppVideoScenes } from '@/components/AppVideo';
import { appVideoSchema, breadcrumbSchema, portfolioSchema } from '@/lib/schema';

export const metadata: Metadata = pageMeta({
  path: '/websites',
  title: "Websites We've Built",
  description:
    'Every website and app Marketing Bull has built, with what is under the hood of each one: brand, search, local pages, structured data, speed, conversion and measurement, explained as what it does for the owner.',
});

const LABEL_STYLE: Record<FactLabel, string> = {
  Brand: 'bg-rose-50 text-rose-700 border-rose-100',
  Found: 'bg-blue-50 text-blue-700 border-blue-100',
  Local: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  'Rich results': 'bg-amber-50 text-amber-800 border-amber-100',
  'AI search': 'bg-violet-50 text-violet-700 border-violet-100',
  Speed: 'bg-cyan-50 text-cyan-700 border-cyan-100',
  Converts: 'bg-red-50 text-red-700 border-red-100',
  Measured: 'bg-slate-100 text-slate-700 border-slate-200',
  Owned: 'bg-stone-100 text-stone-700 border-stone-200',
};

const MEANING = Object.fromEntries(FACT_LABELS.map((f) => [f.label, f.meaning])) as Record<FactLabel, string>;

const auditedLabel = new Date(`${AUDITED}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });

export default function WebsitesPage() {
  const totalPages = PORTFOLIO.reduce((n, s) => {
    const m = s.stack.match(/(\d+) pages/);
    return n + (m ? Number(m[1]) : 0);
  }, 0);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema(PORTFOLIO)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appVideoSchema(APPS)) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: "Websites We've Built", url: '/websites' },
          ])),
        }}
      />

      <section className="relative py-16 md:py-20 bg-slate-950 text-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        <div className="container-md max-w-4xl relative">
          <nav className="text-xs text-slate-400 mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-slate-300">Websites We&apos;ve Built</span>
          </nav>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400 mb-6">Our work</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight mb-6 leading-[1.05]">The websites we&apos;ve built.</h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed">
            {PORTFOLIO.length} live sites, {(Math.floor(totalPages / 100) * 100).toLocaleString('en-US')}+ pages and {APPS.length} apps. Click through: the work is the best proof.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-6 border-b border-slate-100 md:sticky md:top-16 z-20 backdrop-blur supports-[backdrop-filter]:bg-slate-50/90">
        <div className="container-md flex flex-nowrap md:flex-wrap gap-2 items-center overflow-x-auto [scrollbar-width:none]">
          <span className="shrink-0 text-xs font-semibold uppercase tracking-widest text-slate-500 mr-2">Jump to</span>
          {PORTFOLIO_CATEGORIES.map((c) => (
            <a key={c} href={`#${slugify(c)}`} className="shrink-0 text-sm font-semibold text-slate-700 hover:text-red-600 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 transition">
              {c} <span className="text-slate-500 font-normal">({PORTFOLIO.filter((s) => s.category === c).length})</span>
            </a>
          ))}
          <a href="#earlier-work" className="shrink-0 text-sm font-semibold text-slate-700 hover:text-red-600 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 transition">
            Earlier work <span className="text-slate-500 font-normal">({ARCHIVE.length})</span>
          </a>
          <a href="#apps" className="shrink-0 text-sm font-semibold text-slate-700 hover:text-red-600 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 transition">
            Apps <span className="text-slate-500 font-normal">({APPS.length})</span>
          </a>
        </div>
      </section>

      {PORTFOLIO_CATEGORIES.map((category) => {
        const sites = PORTFOLIO.filter((s) => s.category === category);
        return (
          <section key={category} id={slugify(category)} className="py-16 md:py-20 bg-white scroll-mt-32">
            <div className="container-md">
              <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900 mb-10">{category}</h2>
              <div className="space-y-8">
                {sites.map((s, i) => {
                  // The first screenshot is the mobile LCP: load it eagerly and first.
                  const lcp = category === PORTFOLIO_CATEGORIES[0] && i === 0;
                  return (
                  <article key={s.slug} id={s.slug} className="grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-3xl border border-slate-200 p-6 md:p-8 scroll-mt-32">
                    <div className="lg:col-span-5">
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="group block rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-sm">
                        <img
                          src={s.image}
                          alt={`${s.name} homepage`}
                          width={1200}
                          height={750}
                          loading={lcp ? undefined : 'lazy'}
                          fetchPriority={lcp ? 'high' : undefined}
                          decoding="async"
                          className="w-full h-auto group-hover:scale-[1.02] transition-transform duration-500"
                        />
                      </a>
                      <p className="mt-3 text-xs text-slate-500">{s.stack}{s.launched && ` · launched ${s.launched}`}</p>
                    </div>
                    <div className="lg:col-span-7">
                      <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">{s.category} · {s.location}</p>
                      <h3 className="mt-2 text-2xl md:text-3xl font-black tracking-tight text-slate-900">
                        <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-red-600 transition">{s.name}</a>
                      </h3>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-block mt-1 text-sm font-semibold text-blue-700 hover:underline">{s.domain} ↗</a>
                      <p className="mt-4 text-slate-700 leading-relaxed">{s.what}</p>
                      {s.caseStudy && (
                        <Link href={`/case-studies/${s.caseStudy}`} className="mt-3 inline-block text-sm font-semibold text-slate-900 hover:text-red-600 transition">Read the case study →</Link>
                      )}
                      <ul className="mt-5 space-y-3">
                        {s.facts.map((f) => (
                          <li key={f.label + f.text.slice(0, 24)} className="flex gap-3 items-start">
                            <span title={MEANING[f.label]} className={`shrink-0 mt-0.5 inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold cursor-help ${LABEL_STYLE[f.label]}`}>{f.label}</span>
                            <span className="text-sm text-slate-700 leading-relaxed">{f.text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}

      <section id="earlier-work" className="py-16 md:py-20 bg-slate-50 border-t border-slate-100 scroll-mt-32">
        <div className="container-md">
          <p className="text-xs font-bold uppercase tracking-widest text-red-600 mb-3">Earlier work</p>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900 mb-4">No longer online as we built them.</h2>
          <p className="text-slate-600 max-w-2xl leading-relaxed mb-10">Shown from our screenshots of the delivered site.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {ARCHIVE.map((s) => (
              <article key={s.slug} id={s.slug} className="flex flex-col rounded-3xl border border-slate-200 bg-white overflow-hidden scroll-mt-32">
                <ZoomImage
                  src={s.image}
                  alt={`${s.name} homepage as we delivered it`}
                  width={1200}
                  height={750}
                  caption={`${s.name}, as we delivered it`}
                  className="w-full h-auto"
                  buttonClassName="w-full border-b border-slate-200 bg-slate-100"
                />
                <div className="flex flex-col flex-1 p-6">
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">{s.category}{s.location && ` · ${s.location}`}</p>
                  <h3 className="mt-2 text-xl font-black tracking-tight text-slate-900">{s.name}</h3>
                  <p className="mt-3 text-sm text-slate-700 leading-relaxed">{s.what}</p>
                  <p className="mt-3 text-sm text-slate-500 leading-relaxed"><span className="font-semibold text-slate-900">We did:</span> {s.services.join(' · ')}</p>
                  <p className="mt-auto pt-5 text-xs text-slate-500">{s.status}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="apps" className="py-16 md:py-20 bg-slate-950 text-white scroll-mt-32">
        <div className="container-md">
          <p className="text-xs font-bold uppercase tracking-widest text-red-400 mb-3">Apps</p>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4">Apps we&apos;ve built.</h2>
          <p className="text-slate-400 max-w-2xl leading-relaxed mb-10">Web apps and native apps for iPhone, iPad and Mac. Some are open source, and the newest come with a short demo video.</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {APPS.map((a) => (
              <article key={a.slug} id={a.slug} className="flex flex-col rounded-3xl border border-slate-800 bg-slate-900 overflow-hidden scroll-mt-32">
                <div className="aspect-[16/10] bg-slate-800/60 border-b border-slate-800 flex items-center justify-center overflow-hidden">
                  {a.image ? (() => {
                    const phone = a.image.frame === 'phone';
                    const cls = phone
                      ? 'h-full w-auto rounded-t-[1.75rem] border-[6px] border-b-0 border-slate-950 shadow-2xl'
                      : 'w-full h-full object-cover object-top';
                    const box = phone ? 'h-[88%] mt-[12%]' : 'w-full h-full';
                    const alt = phone ? `${a.name} on a phone` : `${a.name} screenshot`;
                    // With a details page, the picture goes there; without one, it opens full size.
                    return a.page ? (
                      <Link href={a.page} className={`block ${box} hover:opacity-90 transition`} aria-label={`About ${a.name}`}>
                        <img src={a.image.src} alt={alt} width={a.image.width} height={a.image.height} loading="lazy" decoding="async" className={cls} />
                      </Link>
                    ) : (
                      <ZoomImage src={a.image.src} alt={alt} width={a.image.width} height={a.image.height} className={cls} buttonClassName={box} />
                    );
                  })() : a.video ? (
                    <AppVideoPlayer
                      name={a.name}
                      video={a.video}
                      className="h-[90%] w-auto aspect-[9/16] rounded-2xl border-[5px] border-slate-950 bg-slate-950 shadow-2xl"
                    />
                  ) : (
                    <div className="text-center px-6">
                      <p className="text-3xl md:text-4xl font-black tracking-tight">{a.name}</p>
                      <p className="mt-2 text-sm text-slate-400">{a.platform}</p>
                    </div>
                  )}
                </div>
                {a.gallery && (
                  <div className="grid grid-cols-3 gap-px bg-slate-800 border-b border-slate-800">
                    {a.gallery.slice(0, 3).map((g) => {
                      const cls = 'w-full h-full object-cover object-top hover:opacity-90 transition';
                      return a.page ? (
                        <Link key={g.src} href={a.page} className="block h-24 sm:h-28 overflow-hidden bg-slate-900">
                          <img src={g.src} alt={g.alt} width={g.width} height={g.height} loading="lazy" decoding="async" className={cls} />
                        </Link>
                      ) : (
                        <ZoomImage key={g.src} src={g.src} alt={g.alt} width={g.width} height={g.height} caption={g.caption} className={cls} buttonClassName="h-24 sm:h-28 w-full overflow-hidden bg-slate-900" />
                      );
                    })}
                  </div>
                )}
                <div className="flex flex-col flex-1 p-6 md:p-8">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-full border border-slate-700 px-2.5 py-0.5 font-semibold text-slate-300">{a.platform}</span>
                    <span className={`rounded-full px-2.5 py-0.5 font-semibold ${a.status === 'Live' ? 'bg-emerald-500/15 text-emerald-300' : 'bg-amber-500/15 text-amber-300'}`}>{a.status}</span>
                  </div>
                  <div className="mt-4 flex items-center gap-4">
                    {a.icon && (
                      <img src={a.icon.src} alt={a.icon.alt} width={56} height={56} loading="lazy" decoding="async" className="h-14 w-14 shrink-0 rounded-[22%] border border-slate-800" />
                    )}
                    <h3 className="text-2xl font-black tracking-tight">
                      {a.page ? (
                        <Link href={a.page} className="hover:text-red-400 transition">{a.name}</Link>
                      ) : a.url ? (
                        <a href={a.url} target="_blank" rel="noopener noreferrer" className="hover:text-red-400 transition">{a.name}</a>
                      ) : (
                        a.name
                      )}
                    </h3>
                  </div>
                  <p className="mt-3 text-slate-300 leading-relaxed">{a.what}</p>
                  <ul className="mt-5 space-y-2.5">
                    {a.facts.map((f) => (
                      <li key={f.slice(0, 32)} className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" aria-hidden="true" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  {a.video && (a.image ? (
                    // The screenshot holds the picture spot, so the demo video sits here beside its scene list.
                    <div className="mt-6 flex gap-5 items-start">
                      <AppVideoPlayer
                        name={a.name}
                        video={a.video}
                        className="w-28 sm:w-32 shrink-0 aspect-[9/16] rounded-xl border border-slate-800 bg-slate-950"
                      />
                      <AppVideoScenes name={a.name} video={a.video} className="pt-1" />
                    </div>
                  ) : (
                    <AppVideoScenes name={a.name} video={a.video} className="mt-6" />
                  ))}
                  {a.build && (
                    <details className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/60 p-4 text-sm text-slate-300">
                      <summary className="cursor-pointer font-semibold text-white">For developers and AI agents</summary>
                      <dl className="mt-4 space-y-4">
                        <div>
                          <dt className="text-xs font-bold uppercase tracking-widest text-slate-400">Source</dt>
                          <dd className="mt-1">{a.repo ? <a href={a.repo} target="_blank" rel="noopener noreferrer" className="text-white underline hover:text-red-400">{a.repo.replace('https://github.com/', 'github.com/')}</a> : a.build.source}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-bold uppercase tracking-widest text-slate-400">Stack</dt>
                          <dd className="mt-1">{a.stack}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-bold uppercase tracking-widest text-slate-400">Repository layout</dt>
                          <dd className="mt-1">
                            <ul className="space-y-1.5">
                              {a.build.layout.map((l) => (
                                <li key={l.path}><code className="text-white">{l.path}</code> {l.what}</li>
                              ))}
                            </ul>
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-bold uppercase tracking-widest text-slate-400">Run it</dt>
                          <dd className="mt-1">
                            <ul className="space-y-1.5">
                              {a.build.run.map((r) => <li key={r}>{r}</li>)}
                            </ul>
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-bold uppercase tracking-widest text-slate-400">Where it stands</dt>
                          <dd className="mt-1">
                            <ul className="space-y-1.5">
                              {a.build.status.map((st) => <li key={st}>{st}</li>)}
                            </ul>
                          </dd>
                        </div>
                        {a.brand && (
                          <div>
                            <dt className="text-xs font-bold uppercase tracking-widest text-slate-400">Brand</dt>
                            <dd className="mt-1">
                              <p>{a.brand.mark}</p>
                              <ul className="mt-2 flex flex-wrap gap-2">
                                {a.brand.colors.map((c) => (
                                  <li key={c.hex} className="flex items-center gap-2 rounded-full border border-slate-800 px-2.5 py-1 text-xs" title={c.use}>
                                    <span className="h-3 w-3 rounded-full border border-slate-700" style={{ backgroundColor: c.hex }} aria-hidden="true" />
                                    {c.name} <code>{c.hex}</code>
                                  </li>
                                ))}
                              </ul>
                            </dd>
                          </div>
                        )}
                        <div>
                          <dt className="text-xs font-bold uppercase tracking-widest text-slate-400">License</dt>
                          <dd className="mt-1">{a.build.license}</dd>
                        </div>
                      </dl>
                    </details>
                  )}
                  <div className="mt-auto pt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                    {a.url && (
                      <a href={a.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-white hover:text-red-400 transition">Open the app ↗</a>
                    )}
                    {a.page && (
                      <Link href={a.page} className="font-semibold text-white hover:text-red-400 transition">About {a.name} →</Link>
                    )}
                    {a.testflight ? (
                      <a href={a.testflight} target="_blank" rel="noopener noreferrer" className="font-semibold text-white hover:text-red-400 transition">Join the TestFlight beta ↗</a>
                    ) : a.requestAccess ? (
                      <Link href={`/contact-us?app=${a.slug}#send-message`} className="font-semibold text-white hover:text-red-400 transition">Request access →</Link>
                    ) : null}
                    {a.repo && (
                      <a href={a.repo} target="_blank" rel="noopener noreferrer" className="font-semibold text-slate-300 hover:text-red-400 transition">Source on GitHub ↗</a>
                    )}
                    <span className="text-xs text-slate-400">{a.stack} · {a.launched}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-slate-50 border-t border-slate-100">
        <div className="container-md grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="text-xs font-bold uppercase tracking-widest text-red-600 mb-3">What they have in common</p>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900">The same foundation under every new build.</h2>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { t: 'Code, not a page builder', b: 'New builds are Next.js or static HTML on Vercel or Cloudflare. Nothing to patch.' },
              { t: 'Search-ready on day one', b: 'Titles, canonicals, sitemap and share images on every page.' },
              { t: 'Honest structured data', b: 'Schema markup for only what the page says.' },
              { t: 'A page per place and service', b: 'Written for that search, not stamped from a template.' },
              { t: 'Conversion up front', b: 'Tap-to-call, short forms and proof in the first screen.' },
              { t: 'You own it', b: 'Your domain, code and hosting. Leaving never means starting over.' },
            ].map((x) => (
              <div key={x.t} className="rounded-2xl bg-white border border-slate-200 p-6">
                <h3 className="font-bold text-slate-900 mb-2">{x.t}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{x.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 bg-white border-t border-slate-100">
        <div className="container-md max-w-3xl text-center">
          <p className="text-slate-500 text-sm">
            Facts read from each live site in {auditedLabel}. Rankings and traffic are the clients&apos; to share.
            Want yours here? <Link href="/products/website-in-14-days" className="font-semibold text-slate-900 hover:text-red-600">See Website in 14 Days</Link>.
          </p>
        </div>
      </section>

      <CTASection
        title="Want a site like these?"
        description="Fixed scope, fixed price, live in 14 days."
        primaryCTA={{ text: 'Book a 20-minute call', href: '/free-consultation' }}
        secondaryCTA={{ text: 'Call 1-833-GET-BULL', href: `tel:${COMPANY.phoneE164}` }}
      />
    </>
  );
}

function slugify(s: string) {
  return s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
