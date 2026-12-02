import type { Metadata } from 'next';
import Link from 'next/link';
import ContactForm from '@/components/ContactForm';
import { pageMeta } from '@/lib/metadata';

export const metadata: Metadata = pageMeta({
  path: '/after-hours-call-test',
  title: 'Free After-Hours Call Test',
  description:
    'We call your law firm or medical practice once after hours, the way a new client or patient would, and send you the result in writing. Free.',
});

const STEPS = [
  {
    title: 'You send the request',
    body: 'Give us your website. We call the main number listed there, so the test hits the line your clients actually dial.',
  },
  {
    title: 'We call after hours',
    body: 'One call on a weeknight or weekend, in the week after you sign up. Your staff are not told it is coming.',
  },
  {
    title: 'You get the result in writing',
    body: 'Rings before an answer, who picked up, what they asked, and whether anyone called back and how long that took.',
  },
];

export default function AfterHoursCallTestPage() {
  return (
    <section className="bg-slate-950 text-white">
      <div className="container-md py-16 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-10 items-start">
        <div className="lg:col-start-1 lg:row-start-1">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400 mb-6">
            Free · Law firms and medical practices
          </p>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-[1.05] mb-6">
            We&apos;ll call your front desk after hours and tell you what happened.
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed">
            About 17.5% of calls to law firms come in outside weekday business hours, according to Market My Market&apos;s review of 30,000 calls. This test shows you what one of those callers gets.
          </p>
        </div>

        <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2 bg-white text-slate-900 rounded-3xl shadow-xl p-8 lg:sticky lg:top-24">
          <h2 className="text-2xl font-black tracking-tight mb-1">Request your free call test</h2>
          <p className="text-slate-500 mb-7 text-sm">No sales call needed to get your result.</p>
          <ContactForm product="Free after-hours call test" source="after-hours-test" submitLabel="Request my free call test" />
        </div>

        <div className="lg:col-start-1 lg:row-start-2">
          <ol className="space-y-7">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-5">
                <span className="text-2xl font-black text-red-500 min-w-[36px]" aria-hidden="true">0{i + 1}</span>
                <div>
                  <h2 className="text-lg font-bold mb-1">{s.title}</h2>
                  <p className="text-slate-400 leading-relaxed">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-sm text-slate-400 leading-relaxed">
            We score the call on a sheet and never record it, because Florida requires every party&apos;s consent to record a call. This is one call. The paid{' '}
            <Link href="/products/intake-gap-audit" className="font-semibold text-white underline decoration-slate-600 underline-offset-4 hover:decoration-red-500">
              Intake Gap Audit
            </Link>{' '}
            adds a business-hours call, a web form and chat test, and a dollar figure on what the gaps cost.
          </p>
        </div>
      </div>
    </section>
  );
}
