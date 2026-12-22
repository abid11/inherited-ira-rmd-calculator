import { RmdCalculationResult, formatUSD } from '../utils/rmdEngine';

interface RmdScheduleChartProps {
  result: RmdCalculationResult;
}

export function RmdScheduleChart({ result }: RmdScheduleChartProps) {
  const maxVal = Math.max(
    ...result.schedule.map((row) => Math.max(row.rmdAmount, row.beginningBalance)),
    1,
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-[#0F172A]">
            Projected yearly distributions
          </h3>
          <p className="mt-0.5 text-xs text-[#5A6778]">
            Annual RMD or final liquidation amount vs. beginning balance
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-[#334155]">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-sm bg-[#1B4375]" aria-hidden="true" />
            Annual RMD
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-sm bg-[#0F172A]" aria-hidden="true" />
            Final year payout
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-sm bg-[#DCE4EE]" aria-hidden="true" />
            Beginning balance
          </span>
        </div>
      </div>

      <div className="space-y-3.5">
        {result.schedule.map((row) => {
          const balWidth =
            row.beginningBalance > 0 ? Math.max((row.beginningBalance / maxVal) * 100, 1.5) : 0;
          const rmdWidth = row.rmdAmount > 0 ? Math.max((row.rmdAmount / maxVal) * 100, 1.5) : 0;

          return (
            <div key={row.year} className="space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs sm:text-sm">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono font-semibold text-[#0F172A] tabular-nums">
                    {row.year}
                  </span>
                  <span className="text-xs text-[#5A6778]">
                    Yr {row.yearNumber} · Age {row.beneficiaryAge}
                  </span>
                </div>
                <span className="font-mono text-xs font-semibold text-[#0F172A] tabular-nums sm:text-sm">
                  {row.rmdAmount > 0 ? formatUSD(row.rmdAmount) : '$0 required'}
                </span>
              </div>

              <div className="relative h-3.5 w-full overflow-hidden rounded-md bg-[#F1F5F9]">
                <div
                  className="absolute inset-y-0 left-0 rounded-md bg-[#DCE4EE] transition-[width] duration-200 ease-out"
                  style={{ width: `${balWidth}%` }}
                  aria-hidden="true"
                />
                {row.rmdAmount > 0 && (
                  <div
                    className={`absolute inset-y-0 left-0 rounded-md transition-[width] duration-200 ease-out ${
                      row.isFinalLiquidation ? 'bg-[#0F172A]' : 'bg-[#1B4375]'
                    }`}
                    style={{ width: `${rmdWidth}%` }}
                    aria-hidden="true"
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
