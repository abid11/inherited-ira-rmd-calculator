import { ArrowRight } from 'lucide-react';
import { BENEFICIARY_CATEGORIES } from '../utils/rmdEngine';
import { navigateTo } from '../utils/router';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

export function AboutPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-[#E2E8F0] bg-[#F6F7F9] py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#1B4375]">About this calculator</p>
          <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#0F172A]">
            Transparent math for Inherited IRA distributions.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#334155] sm:text-lg">
            Inherited IRA RMD Calculator is an independent, free client-side utility helping
            beneficiaries understand the 10-year rule, annual withdrawal amounts, and IRS Single
            Life Table factors without logins or paywalls.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-12 px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#0F172A]">
              How calculations work
            </h2>
            <p className="text-base leading-relaxed text-[#334155]">
              All calculations execute entirely inside your web browser. Account balances, birth
              dates, and distribution projections never leave your device, and we operate no
              backend database or user accounts.
            </p>
            <p className="text-base leading-relaxed text-[#334155]">
              Our math implements <strong>IRS Publication 590-B, Table I (Single Life Expectancy
              Table, effective 2022+)</strong> alongside the final SECURE Act and SECURE 2.0
              regulations issued under <strong>Treasury Decision (TD) 10001</strong>. For
              non-spouse heirs, the starting factor is selected for the calendar year following
              death and reduced by 1.0 each subsequent year. Surviving spouses keeping an Inherited
              IRA recalculate directly from Table I annually.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-[#0F172A]">
              Supported beneficiary rules
            </h2>
            <div className="mt-5 overflow-x-auto rounded-xl border border-[#E2E8F0]">
              <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F6F7F9] text-xs font-semibold text-[#334155]">
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">EDB Status</th>
                    <th className="px-4 py-3">Primary Deadline</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {BENEFICIARY_CATEGORIES.map((cat) => (
                    <tr key={cat.id}>
                      <td className="px-4 py-3 font-medium text-[#0F172A]">{cat.label}</td>
                      <td className="px-4 py-3 text-[#334155]">{cat.isEdb ? 'Eligible (EDB)' : 'Non-EDB'}</td>
                      <td className="px-4 py-3 text-xs text-[#5A6778]">{cat.deadlineSummary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#0F172A]">
              Independence &amp; disclaimer
            </h2>
            <p className="text-base leading-relaxed text-[#334155]">
              This site is an independent educational resource and is not affiliated with, endorsed
              by, or operated by the Internal Revenue Service (IRS) or the U.S. Department of the
              Treasury. Always verify current rules, life expectancy tables, and tax deadlines
              directly at irs.gov before taking distributions or filing tax returns.
            </p>
            <DisclaimerBanner />
          </div>

          <div className="flex flex-wrap items-center gap-4 border-t border-[#E2E8F0] pt-8">
            <button
              type="button"
              onClick={() => navigateTo('/', { hash: 'calculator' })}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#1B4375] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#14335A]"
            >
              Open calculator
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/contact');
              }}
              className="text-sm font-semibold text-[#1B4375] underline decoration-[#1B4375]/40 underline-offset-4 hover:decoration-[#1B4375]"
            >
              Send feedback or corrections
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
