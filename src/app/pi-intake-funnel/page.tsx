import type { Metadata } from 'next';
import Link from 'next/link';
import AnswerBlock from '@/components/AnswerBlock';
import Button from '@/components/Button';
import FaqSection from '@/components/FaqSection';
import Reveal from '@/components/Reveal';
import { COMPANY } from '@/lib/constants';
import { PI_FUNNEL_STAGES, PI_FUNNEL_SHORT_ANSWER } from '@/lib/funnel';
import { pageMeta } from '@/lib/metadata';

// A sample funnel built from the free intake SOP (/resources/pi-intake-sop.md). The stages
// are data in lib/funnel.ts so /llms.txt can list them too. No outcome figures: each stage
// names what to measure, and the firm sets its own targets.
export const metadata: Metadata = pageMeta({
  path: '/pi-intake-funnel',
  title: 'Sample Personal Injury Intake Funnel, Ad to Signed Retainer',
  description:
    'A free sample funnel for personal injury firms: the ad, the landing page, a first call within 5 minutes, same-call sign-on and a 14-day follow-up sequence, with what to measure at each step.',
});

const FAQS = [
  { q: 'What is a personal injury intake funnel?', a: PI_FUNNEL_SHORT_ANSWER },
  {
    q: 'Where do personal injury firms lose the most cases?',
    a: 'Usually between the form or call and the first real conversation: no answer after hours, a callback that comes hours later, or follow-up that stops after one voicemail. That is why this funnel puts the first call inside 5 minutes and keeps following up until Day 13.',
  },
  {
    q: 'Do I need GoHighLevel to run this funnel?',
    a: 'No. The follow-up sequence is written with GoHighLevel merge fields because that is what we build in, but any CRM that can send texts and emails on a schedule and create call tasks will run it.',
  },
  {
    q: 'Is the funnel compliant with Florida Bar rules?',
    a: 'It is a template, not legal advice. Your attorneys review every ad, script, text and email before anything goes live, decide which cases the firm accepts, and make sure the fee agreement includes what your state requires. The Florida Bar Ad Audit on our resources page checks ads and landing pages against the Florida rules.',
  },
];

export default function PiIntakeFunnelPage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative bg-slate-950 text-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        <div className="container-md relative py-20 md:py-28">
          <p className="inline-flex items-center gap-2 text-red-400 font-semibold text-xs uppercase tracking-[0.2em] mb-6 border border-red-500/20 bg-red-500/5 px-4 py-1.5 rounded-full">
            For personal injury firms · Free sample funnel
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.05] mb-6 max-w-4xl">
            From the ad to a signed retainer, one step at a time.
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl leading-relaxed">
            The funnel we build for personal injury firms, laid out stage by stage: what happens, who owns it, and the number to watch. Every call script and follow-up message it uses is in the free intake SOP.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button variant="primary" size="lg" href="/resources/pi-intake-sop.md">Download the intake SOP</Button>
            <Button variant="secondary" size="lg" href="/pi-intake-scorecard">Score your intake first</Button>
          </div>
        </div>
      </section>

      {/* ── SHORT ANSWER ── */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-md max-w-4xl">
          <AnswerBlock question="What is a personal injury intake funnel?" answer={PI_FUNNEL_SHORT_ANSWER} />
        </div>
      </section>

      {/* ── STAGES ── */}
      <section className="py-20 md:py-24 bg-slate-50 border-y border-slate-100">
        <div className="container-md">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 mb-12">The seven stages</h2>
          </Reveal>
          <ol className="space-y-5">
            {PI_FUNNEL_STAGES.map((s, i) => (
              <Reveal as="li" key={s.stage} delay={i * 60} className="rounded-2xl bg-white border border-slate-200 p-8">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  <div className="md:col-span-4">
                    <span className="text-xs font-black text-red-600">0{i + 1}</span>
                    <h3 className="mt-1 text-2xl font-black tracking-tight text-slate-900">{s.stage}</h3>
                    <p className="mt-2 text-sm font-semibold text-slate-500">{s.owner}</p>
                  </div>
                  <div className="md:col-span-8">
                    <p className="text-slate-700 leading-relaxed">{s.what}</p>
                    <p className="mt-4 text-sm text-slate-600"><span className="font-bold text-slate-900">Measure: </span>{s.measure}</p>
                    {s.sop && <p className="mt-2 text-sm text-slate-500">In the SOP: {s.sop}</p>}
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
          <p className="mt-8 text-sm text-slate-500 max-w-3xl">
            This is a template, not legal advice. Your attorneys review every ad, script, text and email before it goes live and decide which cases the firm accepts. Send texts only to people who gave consent, and honor every STOP reply.
          </p>
        </div>
      </section>

      {/* ── TWO WAYS ── */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container-md grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-slate-200 p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Do it yourself</p>
            <h2 className="text-2xl font-black tracking-tight text-slate-900">Build it from the SOP.</h2>
            <p className="mt-3 text-slate-600 leading-relaxed">The intake SOP has the call scripts, the qualification score, objection answers and the Day 0 to Day 13 follow-up messages, ready to load into your CRM.</p>
            <Link href="/resources/pi-intake-sop.md" className="mt-5 inline-block text-sm font-semibold text-slate-900 hover:text-red-600 transition">Download the SOP →</Link>
          </div>
          <div className="rounded-2xl border border-slate-900 p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Done for you</p>
            <h2 className="text-2xl font-black tracking-tight text-slate-900">Or we build and run it.</h2>
            <p className="mt-3 text-slate-600 leading-relaxed">We run the ads and landing pages, wire call and form tracking to your CRM, and measure your intake with two scored mystery-shop calls.</p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              <Link href="/products/lead-generation" className="text-sm font-semibold text-slate-900 hover:text-red-600 transition">Lead Generation →</Link>
              <Link href="/products/intake-gap-audit" className="text-sm font-semibold text-slate-900 hover:text-red-600 transition">Intake Gap Audit →</Link>
            </div>
          </div>
        </div>
      </section>

      <FaqSection faqs={FAQS} title="Intake funnel questions" />

      <section className="py-8 bg-white">
        <p className="container-md text-center text-sm text-slate-500">
          {COMPANY.name} · {COMPANY.address} ·{' '}
          <a href={`tel:${COMPANY.phoneE164}`} className="font-semibold text-slate-700 hover:text-red-600">{COMPANY.phone}</a>
        </p>
      </section>
    </>
  );
}
