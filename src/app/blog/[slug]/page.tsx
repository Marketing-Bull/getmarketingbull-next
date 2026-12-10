import type { Metadata } from 'next';
import { COMPANY } from '@/lib/constants';
import { breadcrumbSchema, personId } from '@/lib/schema';
import { pageMeta } from '@/lib/metadata';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import AnswerBlock from '@/components/AnswerBlock';
import CTASection from '@/components/CTASection';
import { POSTS, CATEGORY_COLORS } from '@/lib/blog';

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) return {};
  return pageMeta({
    path: `/blog/${post.slug}`,
    title: post.seoTitle ?? post.title,
    description: post.metaDescription ?? post.excerpt,
    article: { publishedTime: post.dateISO, modifiedTime: post.updatedISO ?? post.dateISO },
  });
}

/** Byline for every post. Matches the /about-us Person exactly so the @ids line up. */
const BLOG_AUTHOR = 'Alexander M. Babenchuk';

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    ...(post.answer ? { abstract: post.answer.a } : {}),
    datePublished: post.dateISO,
    dateModified: post.updatedISO ?? post.dateISO,
    // Posts have no opengraph-image of their own, so they share the site's.
    image: `${COMPANY.website}/opengraph-image`,
    // Same @id as the Person node on /about-us, so the author and the team member
    // resolve to one entity rather than two people who share a name.
    author: {
      '@type': 'Person',
      '@id': personId(BLOG_AUTHOR),
      name: BLOG_AUTHOR,
      url: `${COMPANY.website}/about-us`,
    },
    publisher: { '@id': `${COMPANY.website}/#organization` },
    url: `${COMPANY.website}/blog/${post.slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([
        { name: 'Home', url: '/' },
        { name: 'Blog', url: '/blog' },
        { name: post.title, url: `/blog/${post.slug}` },
      ])) }} />

      {/* Hero */}
      <section className="relative py-24 bg-slate-950 text-white overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)', backgroundSize: '28px 28px' }}
        />
        <div className="container-md max-w-3xl relative">
          <nav className="text-xs text-slate-400 mb-8" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Home</Link> <span className="mx-1.5">/</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link> <span className="mx-1.5">/</span>
            <span className="text-slate-300">{post.title}</span>
          </nav>
          <div className="flex items-center gap-3 mb-5">
            <span className={`text-xs font-semibold px-3 py-1 rounded-full ${CATEGORY_COLORS[post.category] ?? 'bg-slate-100 text-slate-600'}`}>
              {post.category}
            </span>
            <span className="text-slate-400 text-xs">{post.readTime}</span>
            <span className="text-slate-400 text-xs">{post.date}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-[1.1] mb-6">{post.title}</h1>
          <p className="text-lg text-slate-400 leading-relaxed">{post.excerpt}</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-white">
        <div className="container-md max-w-3xl">
          {post.answer && <AnswerBlock question={post.answer.q} answer={post.answer.a} className="mb-12" />}
          <div className="prose-custom space-y-6">
            {post.content.map((section, i) => {
              if (section.type === 'h2') {
                return <h2 key={i} className="text-2xl font-black tracking-tight text-slate-900 mt-12 mb-4 first:mt-0">{section.text}</h2>;
              }
              if (section.type === 'h3') {
                return <h3 key={i} className="text-lg font-bold text-slate-900 mt-8 mb-3">{section.text}</h3>;
              }
              if (section.type === 'p') {
                return <p key={i} className="text-slate-600 leading-relaxed">{section.text}</p>;
              }
              if (section.type === 'ul') {
                return (
                  <ul key={i} className="space-y-2 my-2">
                    {section.items?.map((item, j) => (
                      <li key={j} className="flex gap-2.5 text-slate-600">
                        <span className="text-red-600 flex-shrink-0 mt-1">·</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                );
              }
              if (section.type === 'ol') {
                return (
                  <ol key={i} className="space-y-3 my-2">
                    {section.items?.map((item, j) => (
                      <li key={j} className="flex gap-3 text-slate-600">
                        <span className="text-red-600 font-bold flex-shrink-0 w-5">{j + 1}.</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ol>
                );
              }
              if (section.type === 'stat-row') {
                return (
                  <div key={i} className="grid grid-cols-3 gap-4 my-10 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                    {section.stats?.map((s, j) => (
                      <div key={j} className="text-center">
                        <div className="text-3xl font-black text-red-600 tracking-tight mb-1">{s.value}</div>
                        <div className="text-slate-500 text-xs leading-snug">{s.label}</div>
                      </div>
                    ))}
                  </div>
                );
              }
              if (section.type === 'sources') {
                return (
                  <div key={i} className="mt-12 pt-6 border-t border-slate-100">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-3">Sources</h2>
                    <ul className="space-y-2 text-sm">
                      {section.links?.map((l) => (
                        <li key={l.url}>
                          <a href={l.url} target="_blank" rel="noopener noreferrer" className="text-slate-600 underline decoration-slate-300 underline-offset-2 hover:text-red-600">{l.label}</a>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              }
              if (section.type === 'callout') {
                return (
                  <div key={i} className="my-10 p-6 bg-red-50 border border-red-100 rounded-2xl">
                    <p className="text-slate-700 leading-relaxed">{section.text}</p>
                    <Link
                      href={section.link?.href ?? '/products/intake-gap-audit'}
                      className="inline-flex items-center gap-2 mt-4 bg-red-600 hover:bg-red-500 text-white px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5"
                    >
                      {section.link?.label ?? 'About the Intake Gap Audit →'}
                    </Link>
                  </div>
                );
              }
              return null;
            })}
          </div>

          {/* Author / share bar */}
          <div className="mt-16 pt-8 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-slate-900">Marketing Bull</p>
              <p className="text-xs text-slate-500">Growth consultancy for law firms and medical practices.</p>
            </div>
            <Link
              href="/free-consultation"
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
            >
              Book a 20-minute call →
            </Link>
          </div>
        </div>
      </section>

      {/* Related posts */}
      <section className="py-16 bg-slate-50 border-t border-slate-100">
        <div className="container-md max-w-5xl">
          <h2 className="text-xl font-black tracking-tight text-slate-900 mb-8">More from the Blog</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {POSTS.filter((p) => p.slug !== slug)
              .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
              .slice(0, 3)
              .map((related) => (
              <Link
                key={related.slug}
                href={`/blog/${related.slug}`}
                className="group block bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
              >
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${CATEGORY_COLORS[related.category] ?? 'bg-slate-100 text-slate-600'}`}>
                  {related.category}
                </span>
                <h3 className="mt-3 text-sm font-bold text-slate-900 leading-snug group-hover:text-red-600 transition-colors line-clamp-3">{related.title}</h3>
                <p className="text-xs text-slate-500 mt-3">{related.date}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Put These Ideas to Work?"
        description="Twenty minutes about your firm or practice. We'll tell you where we'd look first."
        primaryCTA={{ text: 'Book a 20-minute call', href: '/free-consultation' }}
        secondaryCTA={{ text: 'Call 1-833-GET-BULL', href: `tel:${COMPANY.phoneE164}` }}
      />
    </>
  );
}
