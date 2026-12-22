import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

const CONTACT_EMAIL = 'm.huzaifa1abid@gmail.com';

export function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState('Inherited IRA RMD Calculator feedback');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject.trim() || 'Inherited IRA RMD Calculator inquiry',
  )}&body=${encodeURIComponent(message.trim())}`;

  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold text-[#1B4375]">Contact</p>
        <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#0F172A]">
          Get in touch
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#334155] sm:text-lg">
          Have feedback on the IRS Single Life Table lookup, spotted a scenario edge case, or want
          to suggest a new Inherited IRA guide? Reach out directly by email.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#F6F7F9] p-6 md:col-span-5">
            <Mail className="h-6 w-6 text-[#1B4375]" aria-hidden="true" />
            <h2 className="mt-4 text-lg font-semibold text-[#0F172A]">Direct email</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5A6778]">
              This calculator has no backend server. Use the email address below to open your
              preferred email app directly.
            </p>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-5 block break-all font-mono text-sm font-semibold text-[#1B4375] underline underline-offset-4 hover:text-[#14335A]"
            >
              {CONTACT_EMAIL}
            </a>

            <div className="mt-5 flex flex-col gap-2.5">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#1B4375] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#14335A]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Open email app
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-[#EEF3F9] hover:text-[#1B4375]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#1B4375]" aria-hidden="true" />
                    Email copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy email address
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 md:col-span-7">
            <h2 className="text-lg font-semibold text-[#0F172A]">Compose a message</h2>
            <p className="mt-1 text-xs text-[#5A6778]">
              Draft your subject and message below, then launch your email app addressed to{' '}
              {CONTACT_EMAIL}.
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-[#0F172A]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#1B4375] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#0F172A]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share feedback, IRS rule questions, or suggestions..."
                  className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#5A6778] focus:border-[#1B4375] focus:outline-none"
                />
              </div>

              <a
                href={mailtoHref}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Send via email client
              </a>
            </div>
          </div>
        </div>

        <DisclaimerBanner className="mt-10" />
      </div>
    </div>
  );
}
