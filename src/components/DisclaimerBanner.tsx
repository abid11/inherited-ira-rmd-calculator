import { AlertCircle } from 'lucide-react';

interface DisclaimerBannerProps {
  compact?: boolean;
  className?: string;
}

export function DisclaimerBanner({ compact = false, className = '' }: DisclaimerBannerProps) {
  return (
    <div
      role="note"
      aria-label="IRS estimate disclaimer"
      className={`rounded-xl border border-[#E8D5A8] bg-[#FDF8EC] text-[#5C3A06] ${
        compact ? 'px-4 py-3 text-xs' : 'px-4 py-3.5 text-sm sm:px-5'
      } ${className}`}
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#7C4A03]" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong className="font-semibold text-[#472C04]">
            Estimate only — not tax, legal, or financial advice.
          </strong>{' '}
          Calculations use IRS Publication 590-B Table I (Single Life Expectancy) and final
          SECURE Act regulations (TD 10001). Rules for trusts, multiple beneficiaries, and
          special elections can differ—always verify current IRS rules at irs.gov and consult a
          qualified CPA or tax attorney.
        </p>
      </div>
    </div>
  );
}
