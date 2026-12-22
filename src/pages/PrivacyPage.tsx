import { Check } from 'lucide-react';
import { ConsentValue } from '../components/CookieBanner';
import { navigateTo } from '../utils/router';

interface PrivacyPageProps {
  consentValue: ConsentValue;
  onUpdateConsent: (choice: 'accepted' | 'declined') => void;
}

export function PrivacyPage({ consentValue, onUpdateConsent }: PrivacyPageProps) {
  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold text-[#1B4375]">Legal &amp; Privacy</p>
        <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-tight text-[#0F172A]">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-[#5A6778]">Last updated: December 2026</p>

        <div className="mt-10 space-y-9 text-base leading-[1.75] text-[#1E293B]">
          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              1. Client-side calculations only
            </h2>
            <p>
              Inherited IRA RMD Calculator operates strictly inside your web browser. We do not
              collect, transmit, store, or sell account balances, birth dates, inheritance years,
              or RMD schedules you enter. There are no accounts, logins, or backend databases.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              2. Browser local storage
            </h2>
            <p>
              We use browser <code className="rounded bg-[#F6F7F9] px-1.5 py-0.5 font-mono text-sm">localStorage</code> solely
              to save your cookie consent decision under the key{' '}
              <code className="font-mono text-sm">iirm_cookie_consent</code> so the banner stays
              dismissed across visits.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              3. Advertising preparation &amp; cookies
            </h2>
            <p>
              This website displays clearly labelled, reserved advertisement placeholder slots to
              prevent layout shifts in preparation for potential future advertising.{' '}
              <strong>
                No Google AdSense publisher ID, ad scripts, or third-party tracking cookies are
                currently loaded.
              </strong>
            </p>
            <p>
              If advertising scripts are ever enabled later, this Privacy Policy will be updated
              prior to launch with complete details on third-party cookies and consent controls.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              4. External resources
            </h2>
            <p>
              Our content references official external websites such as irs.gov. External sites
              and your email provider operate under their own privacy terms.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              5. Your cookie consent preference
            </h2>
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F6F7F9] p-5">
              <p className="text-sm text-[#334155]">
                Current status:{' '}
                <strong className="font-semibold text-[#0F172A]">
                  {consentValue === 'accepted'
                    ? 'Accepted'
                    : consentValue === 'declined'
                      ? 'Declined'
                      : 'Not yet selected'}
                </strong>
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onUpdateConsent('accepted')}
                  className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                    consentValue === 'accepted'
                      ? 'bg-[#1B4375] text-white'
                      : 'border border-[#CBD5E1] bg-white text-[#0F172A] hover:border-[#1B4375]'
                  }`}
                >
                  {consentValue === 'accepted' && <Check className="h-4 w-4" aria-hidden="true" />}
                  Accept cookies
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateConsent('declined')}
                  className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                    consentValue === 'declined'
                      ? 'bg-[#0F172A] text-white'
                      : 'border border-[#CBD5E1] bg-white text-[#0F172A] hover:border-[#0F172A]'
                  }`}
                >
                  {consentValue === 'declined' && <Check className="h-4 w-4" aria-hidden="true" />}
                  Decline cookies
                </button>
              </div>
            </div>
          </section>

          <section className="space-y-3 border-t border-[#E2E8F0] pt-8">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">6. Contact</h2>
            <p>
              For privacy questions or feedback, email{' '}
              <a
                href="mailto:m.huzaifa1abid@gmail.com"
                className="font-medium text-[#1B4375] underline underline-offset-4 hover:text-[#14335A]"
              >
                m.huzaifa1abid@gmail.com
              </a>{' '}
              or visit our{' '}
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/contact');
                }}
                className="font-medium text-[#1B4375] underline underline-offset-4 hover:text-[#14335A]"
              >
                Contact page
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
