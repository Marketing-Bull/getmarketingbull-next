import type { Metadata } from 'next';
import Link from 'next/link';
import ContactForm from '@/components/ContactForm';
import { COMPANY } from '@/lib/constants';
import { APP_ACCESS_REQUESTS } from '@/lib/portfolio';
import { pageMeta } from '@/lib/metadata';

export const metadata: Metadata = pageMeta({
  path: '/contact-us',
  title: 'Contact Us',
  description: `Get in touch with Marketing Bull. Call ${COMPANY.phone}, email us, or fill out the form and we'll respond within one business day.`,
});

export default function ContactPage() {
  return (
    <>
      <section className="py-24 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white">
        <div className="container-md max-w-3xl text-center">
          <p className="text-blue-300 font-semibold text-sm uppercase tracking-widest mb-4">Get in Touch</p>
          <h1 className="text-5xl font-bold mb-6">Let&apos;s Talk</h1>
          <p className="text-xl text-slate-300 leading-relaxed">
            Ready to start or still deciding, you&apos;ll hear back within one business day.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container-md max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-8">Contact Information</h2>
                <div className="space-y-6">
                  {[
                    { icon: '📞', label: 'Phone', value: COMPANY.phone, href: `tel:${COMPANY.phoneE164}`, sub: 'Mon–Fri, 9am–6pm ET' },
                    { icon: '✉️', label: 'Email', value: COMPANY.email, href: `mailto:${COMPANY.email}`, sub: 'We respond within one business day' },
                    { icon: '📍', label: 'Office', value: COMPANY.street, href: null, sub: `${COMPANY.city}, ${COMPANY.state} ${COMPANY.zip}` },
                  ].map((item) => (
                    <div key={item.label} className="flex gap-5 p-6 bg-slate-50 rounded-2xl border border-slate-200">
                      <div className="text-2xl" aria-hidden="true">{item.icon}</div>
                      <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1">{item.label}</p>
                        {item.href ? (
                          <a href={item.href} className="text-lg font-semibold text-slate-900 hover:text-blue-600 transition">{item.value}</a>
                        ) : (
                          <p className="text-lg font-semibold text-slate-900">{item.value}</p>
                        )}
                        <p className="text-slate-500 text-sm mt-1">{item.sub}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-sm text-slate-600">
                Worked with us?{' '}
                <a href={COMPANY.googleReview} target="_blank" rel="noopener noreferrer" className="font-semibold text-slate-900 hover:text-red-600 transition">Leave a review on Google →</a>
              </p>

              <div className="bg-slate-50 rounded-2xl border border-slate-200 p-8">
                <h3 className="text-lg font-bold text-slate-900 mb-3">Prefer a conversation?</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">Twenty minutes about your firm or practice. We'll tell you where we'd look first, and whether we're the right fit.</p>
                <Link href="/free-consultation" className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-6 py-3 rounded-full font-semibold text-sm transition hover:-translate-y-0.5">
                  Book a 20-minute call →
                </Link>
              </div>
            </div>

            <div id="send-message" className="bg-white rounded-2xl border border-slate-200 shadow-lg p-8 scroll-mt-28">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Send a Message</h2>
              <p className="text-slate-500 mb-8">We&apos;ll get back to you within one business day.</p>
              <ContactForm appRequests={APP_ACCESS_REQUESTS} />
            </div>
          </div>
        </div>
      </section>
      <section className="bg-slate-100">
        <iframe
          src={`https://maps.google.com/maps?q=${encodeURIComponent(COMPANY.address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
          width="100%"
          height="400"
          style={{ border: 0, display: 'block' }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Marketing Bull office location"
        />
      </section>
    </>
  );
}
