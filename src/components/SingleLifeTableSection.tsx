import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import { IRS_SINGLE_LIFE_TABLE } from '../utils/rmdEngine';

interface SingleLifeTableSectionProps {
  highlightAge: number;
}

const ALL_ENTRIES = Object.entries(IRS_SINGLE_LIFE_TABLE).map(([ageStr, factor]) => ({
  age: Number(ageStr),
  factor,
}));

export function SingleLifeTableSection({ highlightAge }: SingleLifeTableSectionProps) {
  const [ageSearch, setAgeSearch] = useState('');
  const [expanded, setExpanded] = useState(false);

  const filteredEntries = useMemo(() => {
    const trimmed = ageSearch.trim();
    if (!trimmed) {
      if (expanded) return ALL_ENTRIES;
      // Compact default view focused on the user's age bracket (12 rows around highlightAge)
      const start = Math.max(0, Math.min(highlightAge - 4, 120 - 15));
      const end = Math.min(120, start + 15);
      return ALL_ENTRIES.filter((entry) => entry.age >= start && entry.age <= end);
    }
    return ALL_ENTRIES.filter((entry) => String(entry.age).includes(trimmed));
  }, [ageSearch, expanded, highlightAge]);

  return (
    <section
      id="single-life-table"
      className="border-t border-[#E2E8F0] bg-white py-16 sm:py-24"
      aria-labelledby="single-life-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#1B4375]">
              Verify current IRS rules · IRS Publication 590-B, Appendix B
            </p>
            <h2
              id="single-life-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
            >
              IRS Single Life Table (Table I)
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5A6778] sm:text-base">
              Effective for distribution years beginning January 1, 2022 and later. Your active
              starting lookup age (<strong className="font-semibold text-[#0F172A]">Age {highlightAge}</strong>) is highlighted below. Always confirm current factors directly at irs.gov.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-44">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A6778]"
                aria-hidden="true"
              />
              <input
                type="text"
                inputMode="numeric"
                value={ageSearch}
                onChange={(e) => setAgeSearch(e.target.value.replace(/[^0-9]/g, ''))}
                placeholder="Find age..."
                aria-label="Filter Single Life Table by age"
                className="w-full rounded-lg border border-[#CBD5E1] bg-white py-2 pl-9 pr-3 text-sm text-[#0F172A] placeholder:text-[#5A6778] focus:border-[#1B4375] focus:outline-none"
              />
            </div>

            {!ageSearch && (
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] whitespace-nowrap transition-colors hover:bg-[#F6F7F9]"
              >
                {expanded ? (
                  <>
                    Show compact view
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    Show all ages (0–120+)
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
          {filteredEntries.map((entry) => {
            const isHighlighted = entry.age === highlightAge;
            return (
              <div
                key={entry.age}
                className={`rounded-xl border px-3.5 py-3 transition-colors ${
                  isHighlighted
                    ? 'border-[#1B4375] bg-[#EEF3F9]'
                    : 'border-[#E2E8F0] bg-[#F6F7F9]'
                }`}
              >
                <p
                  className={`text-xs font-medium ${
                    isHighlighted ? 'text-[#1B4375]' : 'text-[#5A6778]'
                  }`}
                >
                  {entry.age === 120 ? 'Age 120+' : `Age ${entry.age}`}
                </p>
                <p
                  className={`mt-1 font-mono text-lg font-semibold tabular-nums ${
                    isHighlighted ? 'text-[#14335A]' : 'text-[#0F172A]'
                  }`}
                >
                  {entry.factor.toFixed(1)}
                </p>
              </div>
            );
          })}
        </div>

        {filteredEntries.length === 0 && (
          <p className="mt-6 text-sm text-[#5A6778]">No age matched “{ageSearch}”. Enter 0–120.</p>
        )}

        <p className="mt-6 text-xs leading-relaxed text-[#5A6778]">
          Source reference: IRS Publication 590-B, Appendix B, Table I (Single Life Expectancy —
          For Use by Beneficiaries). Verify current IRS regulations and updates before filing.
        </p>
      </div>
    </section>
  );
}
