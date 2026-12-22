import { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
} from 'lucide-react';
import {
  BENEFICIARY_CATEGORIES,
  BeneficiaryCategory,
  DeathRbdStatus,
  IraType,
  ageTurningInYear,
  calculateInheritedIraRmd,
  estimateDobFromAge,
  formatPlainNumber,
  formatUSD,
  parseCurrencyInput,
} from '../utils/rmdEngine';
import { BLOG_ARTICLES } from '../data/blog';
import { navigateTo } from '../utils/router';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { RmdScheduleChart } from '../components/RmdScheduleChart';
import { SingleLifeTableSection } from '../components/SingleLifeTableSection';

const BALANCE_PRESETS = [
  { label: '$100k', value: 100_000 },
  { label: '$250k', value: 250_000 },
  { label: '$500k', value: 500_000 },
  { label: '$1M', value: 1_000_000 },
];

const DEATH_YEAR_OPTIONS = Array.from({ length: 12 }, (_, i) => 2026 - i); // 2026 down to 2015

export function HomePage() {
  const [balance, setBalance] = useState<number>(250_000);
  const [balanceText, setBalanceText] = useState<string>('250,000');

  const [inheritedYear, setInheritedYear] = useState<number>(2023);
  const [distributionYear, setDistributionYear] = useState<number>(2026);

  const [beneficiaryDob, setBeneficiaryDob] = useState<string>('1976-06-15');
  const [beneficiaryAge, setBeneficiaryAge] = useState<number>(50);

  const [iraType, setIraType] = useState<IraType>('traditional');
  const [deathRbdStatus, setDeathRbdStatus] = useState<DeathRbdStatus>('after_rbd');
  const [beneficiaryCategory, setBeneficiaryCategory] =
    useState<BeneficiaryCategory>('non_edb');

  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);
  const [annualGrowthRate, setAnnualGrowthRate] = useState<number>(0);
  const [ownerAgeAtDeath, setOwnerAgeAtDeath] = useState<string>('');

  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);

  const handleBalanceChange = (raw: string) => {
    setBalanceText(raw);
    setBalance(Math.round(parseCurrencyInput(raw)));
  };

  const handleBalanceBlur = () => {
    setBalanceText(balance === 0 ? '0' : formatPlainNumber(balance));
  };

  const handlePresetClick = (value: number) => {
    setBalance(value);
    setBalanceText(formatPlainNumber(value));
  };

  const handleInheritedYearChange = (nextYear: number) => {
    setInheritedYear(nextYear);
    if (distributionYear <= nextYear) {
      setDistributionYear(nextYear + 1);
    }
  };

  const handleDobChange = (dobValue: string) => {
    setBeneficiaryDob(dobValue);
    const derived = ageTurningInYear(dobValue, distributionYear);
    if (derived !== null) {
      setBeneficiaryAge(derived);
    }
  };

  const handleAgeChange = (raw: string) => {
    const parsed = Number.parseInt(raw, 10);
    if (!Number.isFinite(parsed)) {
      setBeneficiaryAge(0);
      return;
    }
    const safeAge = Math.min(Math.max(parsed, 0), 120);
    setBeneficiaryAge(safeAge);
    setBeneficiaryDob(estimateDobFromAge(safeAge, distributionYear));
  };

  const handleDistributionYearChange = (nextYear: number) => {
    setDistributionYear(nextYear);
    const derived = ageTurningInYear(beneficiaryDob, nextYear);
    if (derived !== null) {
      setBeneficiaryAge(derived);
    }
  };

  const parsedOwnerAge =
    ownerAgeAtDeath.trim() === ''
      ? null
      : Number.parseInt(ownerAgeAtDeath, 10);

  const result = useMemo(
    () =>
      calculateInheritedIraRmd({
        balance,
        inheritedYear,
        distributionYear,
        beneficiaryAgeInDistributionYear: beneficiaryAge,
        iraType,
        deathRbdStatus,
        beneficiaryCategory,
        annualGrowthRate,
        ownerAgeAtDeath: Number.isFinite(parsedOwnerAge as number) ? parsedOwnerAge : null,
      }),
    [
      balance,
      inheritedYear,
      distributionYear,
      beneficiaryAge,
      iraType,
      deathRbdStatus,
      beneficiaryCategory,
      annualGrowthRate,
      parsedOwnerAge,
    ],
  );

  const activeCategoryInfo = BENEFICIARY_CATEGORIES.find(
    (c) => c.id === beneficiaryCategory,
  )!;

  const scrollToCalculator = () => {
    const el = document.getElementById('calculator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopySummary = async () => {
    const lines = [
      `Inherited IRA RMD Estimate — ${distributionYear}`,
      `Rule: ${result.ruleHeadline}`,
      `Prior Dec 31 Balance: ${formatUSD(balance)}`,
      `Inherited Year (Year of Death): ${inheritedYear}`,
      `Beneficiary Category: ${activeCategoryInfo.label}`,
      `Account Type: ${iraType === 'roth' ? 'Inherited Roth IRA' : 'Traditional / SEP / SIMPLE IRA'}`,
      `Beneficiary Age (${distributionYear}): ${beneficiaryAge}`,
      `Estimated ${distributionYear} RMD: ${formatUSD(result.selectedYearRmd)}`,
      `Annual Deadline: ${result.selectedYearDeadline}`,
      `Final Liquidation Deadline: ${result.finalDeadlineLabel}`,
      ...(result.selectedYearFactor !== null
        ? [`IRS Single Life Factor Used: ${result.selectedYearFactor.toFixed(1)}`]
        : []),
      '',
      'Estimate only — verify current IRS rules (irs.gov / Pub. 590-B). Not tax advice.',
    ];

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setCopiedSummary(false);
    }
  };

  const featuredGuides = [BLOG_ARTICLES[0], BLOG_ARTICLES[1], BLOG_ARTICLES[2]];

  return (
    <div>
      {/* Hero Section — huge headline, generous whitespace, single primary CTA */}
      <section className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24 lg:px-8 lg:pb-32 lg:pt-28">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#1B4375]">
              IRS Publication 590-B · Final TD 10001 10-Year Rule
            </p>
            <h1 className="mt-5 font-display text-[clamp(2.5rem,5.2vw,4.25rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#0F172A]">
              Inherited IRA RMD calculator and 10-year schedule.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#334155] sm:text-lg">
              Estimate your yearly Required Minimum Distribution, check whether the 10-year rule
              requires annual withdrawals, see your exact December 31 deadlines, and look up IRS
              Single Life Table factors instantly.
            </p>
            <div className="mt-10">
              <button
                type="button"
                onClick={scrollToCalculator}
                className="inline-flex min-h-12 items-center gap-2.5 rounded-lg bg-[#1B4375] px-7 py-3.5 text-base font-semibold text-white transition-colors duration-150 hover:bg-[#14335A]"
              >
                Calculate your RMD
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Calculator Section */}
      <section
        id="calculator"
        className="scroll-mt-20 bg-[#F6F7F9] py-14 sm:py-20"
        aria-labelledby="calculator-heading"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2
              id="calculator-heading"
              className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
            >
              Estimate your yearly RMD &amp; deadline
            </h2>
            <p className="mt-1.5 text-sm text-[#5A6778]">
              Calculations run privately in your browser using IRS Table I (2022+ factors).
            </p>
          </div>

          <DisclaimerBanner className="mt-6" />

          <div className="mt-6 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Inputs Column */}
              <div className="border-b border-[#E2E8F0] p-5 sm:p-8 lg:col-span-6 lg:border-b-0 lg:border-r">
                <div className="space-y-6">
                  {/* Account Balance */}
                  <div>
                    <label
                      htmlFor="ira-balance-input"
                      className="block text-sm font-semibold text-[#0F172A]"
                    >
                      Prior Dec 31 account balance
                    </label>
                    <p className="mt-0.5 text-xs text-[#5A6778]">
                      Fair market value on December 31 of the year before your withdrawal
                    </p>
                    <div className="relative mt-2 flex items-center">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3.5 font-mono text-sm font-medium text-[#5A6778]"
                      >
                        $
                      </span>
                      <input
                        id="ira-balance-input"
                        type="text"
                        inputMode="decimal"
                        autoComplete="off"
                        value={balanceText}
                        onChange={(e) => handleBalanceChange(e.target.value)}
                        onBlur={handleBalanceBlur}
                        className="w-full rounded-xl border border-[#CBD5E1] bg-white py-3 pl-8 pr-4 font-mono text-xl font-semibold text-[#0F172A] tabular-nums focus:border-[#1B4375] focus:outline-none"
                      />
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {BALANCE_PRESETS.map((preset) => (
                        <button
                          key={preset.value}
                          type="button"
                          onClick={() => handlePresetClick(preset.value)}
                          className={`min-h-8 rounded-lg border px-2.5 py-1 font-mono text-xs font-medium whitespace-nowrap transition-colors ${
                            balance === preset.value
                              ? 'border-[#1B4375] bg-[#EEF3F9] text-[#1B4375]'
                              : 'border-[#E2E8F0] bg-[#F6F7F9] text-[#334155] hover:border-[#1B4375] hover:text-[#1B4375]'
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Inherited Year & Distribution Year */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inherited-year-select"
                        className="block text-sm font-semibold text-[#0F172A]"
                      >
                        Inherited year (death year)
                      </label>
                      <select
                        id="inherited-year-select"
                        value={inheritedYear}
                        onChange={(e) => handleInheritedYearChange(Number(e.target.value))}
                        className="mt-2 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm font-medium text-[#0F172A] focus:border-[#1B4375] focus:outline-none"
                      >
                        {DEATH_YEAR_OPTIONS.map((yr) => (
                          <option key={yr} value={yr}>
                            {yr}
                            {yr < 2020 ? ' (pre-SECURE)' : ''}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="distribution-year-select"
                        className="block text-sm font-semibold text-[#0F172A]"
                      >
                        Calculation year
                      </label>
                      <select
                        id="distribution-year-select"
                        value={distributionYear}
                        onChange={(e) => handleDistributionYearChange(Number(e.target.value))}
                        className="mt-2 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm font-medium text-[#0F172A] focus:border-[#1B4375] focus:outline-none"
                      >
                        {Array.from({ length: 12 }, (_, idx) => inheritedYear + 1 + idx).map(
                          (yr) => (
                            <option key={yr} value={yr}>
                              {yr} (Year {yr - inheritedYear})
                            </option>
                          ),
                        )}
                      </select>
                    </div>
                  </div>

                  {/* Beneficiary DOB & Age synced */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="beneficiary-dob-input"
                        className="block text-sm font-semibold text-[#0F172A]"
                      >
                        Beneficiary DOB
                      </label>
                      <input
                        id="beneficiary-dob-input"
                        type="date"
                        value={beneficiaryDob}
                        onChange={(e) => handleDobChange(e.target.value)}
                        className="mt-2 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#1B4375] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="beneficiary-age-input"
                        className="block text-sm font-semibold text-[#0F172A]"
                      >
                        Age turning in {distributionYear}
                      </label>
                      <input
                        id="beneficiary-age-input"
                        type="number"
                        min={0}
                        max={120}
                        value={beneficiaryAge}
                        onChange={(e) => handleAgeChange(e.target.value)}
                        className="mt-2 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2.5 font-mono text-sm font-semibold text-[#0F172A] tabular-nums focus:border-[#1B4375] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Account Type & Owner RBD Status */}
                  <div className="space-y-4">
                    <div>
                      <span className="block text-sm font-semibold text-[#0F172A]">
                        Account type
                      </span>
                      <div className="mt-2 grid grid-cols-2 gap-2 rounded-lg bg-[#F6F7F9] p-1">
                        <button
                          type="button"
                          onClick={() => setIraType('traditional')}
                          className={`min-h-10 rounded-md px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                            iraType === 'traditional'
                              ? 'bg-white text-[#0F172A] shadow-sm'
                              : 'text-[#5A6778] hover:text-[#0F172A]'
                          }`}
                        >
                          Traditional / SEP
                        </button>
                        <button
                          type="button"
                          onClick={() => setIraType('roth')}
                          className={`min-h-10 rounded-md px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                            iraType === 'roth'
                              ? 'bg-white text-[#0F172A] shadow-sm'
                              : 'text-[#5A6778] hover:text-[#0F172A]'
                          }`}
                        >
                          Inherited Roth IRA
                        </button>
                      </div>
                    </div>

                    <div>
                      <span className="block text-sm font-semibold text-[#0F172A]">
                        Original owner’s RBD status at death
                      </span>
                      {iraType === 'roth' ? (
                        <p className="mt-2 rounded-lg border border-[#E2E8F0] bg-[#F6F7F9] px-3 py-2.5 text-xs text-[#334155]">
                          Inherited Roth IRAs are always treated as if the owner died{' '}
                          <strong>before</strong> their Required Beginning Date (no annual RMDs in
                          years 1–9).
                        </p>
                      ) : (
                        <div className="mt-2 grid grid-cols-2 gap-2 rounded-lg bg-[#F6F7F9] p-1">
                          <button
                            type="button"
                            onClick={() => setDeathRbdStatus('before_rbd')}
                            className={`min-h-10 rounded-md px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                              deathRbdStatus === 'before_rbd'
                                ? 'bg-white text-[#0F172A] shadow-sm'
                                : 'text-[#5A6778] hover:text-[#0F172A]'
                            }`}
                          >
                            Died before RBD
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeathRbdStatus('after_rbd')}
                            className={`min-h-10 rounded-md px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                              deathRbdStatus === 'after_rbd'
                                ? 'bg-white text-[#0F172A] shadow-sm'
                                : 'text-[#5A6778] hover:text-[#0F172A]'
                            }`}
                          >
                            Died on/after RBD
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Beneficiary Category */}
                  <div>
                    <label
                      htmlFor="beneficiary-category-select"
                      className="block text-sm font-semibold text-[#0F172A]"
                    >
                      Beneficiary category
                    </label>
                    <select
                      id="beneficiary-category-select"
                      value={beneficiaryCategory}
                      onChange={(e) =>
                        setBeneficiaryCategory(e.target.value as BeneficiaryCategory)
                      }
                      className="mt-2 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm font-medium text-[#0F172A] focus:border-[#1B4375] focus:outline-none"
                    >
                      {BENEFICIARY_CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.label}
                        </option>
                      ))}
                    </select>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5A6778]">
                      {activeCategoryInfo.summary}
                    </p>
                  </div>

                  {/* Optional Projection & Owner Age */}
                  <div className="border-t border-[#E2E8F0] pt-4">
                    <button
                      type="button"
                      onClick={() => setShowAdvanced((prev) => !prev)}
                      aria-expanded={showAdvanced}
                      className="flex w-full items-center justify-between text-left text-sm font-medium text-[#0F172A] hover:text-[#1B4375]"
                    >
                      <span>Optional: growth rate &amp; owner age at death</span>
                      {showAdvanced ? (
                        <ChevronUp className="h-4 w-4 text-[#5A6778]" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-[#5A6778]" aria-hidden="true" />
                      )}
                    </button>

                    {showAdvanced && (
                      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="growth-rate-input"
                            className="block text-xs font-medium text-[#334155]"
                          >
                            Expected annual return (%)
                          </label>
                          <input
                            id="growth-rate-input"
                            type="number"
                            min={-10}
                            max={15}
                            step={0.5}
                            value={annualGrowthRate}
                            onChange={(e) =>
                              setAnnualGrowthRate(Number.parseFloat(e.target.value) || 0)
                            }
                            className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 font-mono text-sm text-[#0F172A] tabular-nums focus:border-[#1B4375] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="owner-age-input"
                            className="block text-xs font-medium text-[#334155]"
                          >
                            Owner age at death (optional)
                          </label>
                          <input
                            id="owner-age-input"
                            type="number"
                            min={50}
                            max={120}
                            placeholder="e.g. 78"
                            value={ownerAgeAtDeath}
                            onChange={(e) => setOwnerAgeAtDeath(e.target.value)}
                            className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 font-mono text-sm text-[#0F172A] tabular-nums placeholder:text-[#94A3B8] focus:border-[#1B4375] focus:outline-none"
                          />
                          <p className="mt-1 text-[11px] text-[#5A6778]">
                            Used if longer than your factor when died after RBD.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Outputs Column */}
              <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2E8F0] pb-6">
                    <div>
                      <p className="text-sm font-medium text-[#5A6778]">
                        Estimated {distributionYear} RMD
                      </p>
                      <p
                        aria-live="polite"
                        className="mt-1 font-display text-[clamp(2.2rem,4vw,3.25rem)] font-bold leading-none tracking-tight text-[#0F172A] tabular-nums"
                      >
                        {formatUSD(result.selectedYearRmd)}
                      </p>
                      <p className="mt-2.5 text-xs font-medium text-[#1B4375]">
                        {result.selectedYearNote}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] whitespace-nowrap transition-colors hover:bg-[#F6F7F9]"
                    >
                      {copiedSummary ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#1B4375]" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy summary
                        </>
                      )}
                    </button>
                  </div>

                  {/* Key Dates & Factor Readouts */}
                  <dl className="mt-6 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                    <div className="border-b border-[#E2E8F0] pb-4 sm:border-b-0 sm:pb-0">
                      <dt className="text-xs font-medium text-[#5A6778]">Annual deadline</dt>
                      <dd className="mt-1 font-mono text-lg font-semibold text-[#0F172A] tabular-nums">
                        {result.selectedYearDeadline}
                      </dd>
                    </div>
                    <div className="border-b border-[#E2E8F0] pb-4 sm:border-b-0 sm:pb-0">
                      <dt className="text-xs font-medium text-[#5A6778]">
                        Final 10-year deadline
                      </dt>
                      <dd className="mt-1 font-mono text-lg font-semibold text-[#1B4375] tabular-nums">
                        {result.finalDeadlineLabel}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#5A6778]">
                        IRS Single Life factor ({distributionYear})
                      </dt>
                      <dd className="mt-1 font-mono text-lg font-semibold text-[#0F172A] tabular-nums">
                        {result.selectedYearFactor !== null
                          ? result.selectedYearFactor.toFixed(1)
                          : 'N/A'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#5A6778]">
                        Starting Table I factor (Age {result.startingFactorAge})
                      </dt>
                      <dd className="mt-1 font-mono text-lg font-semibold text-[#0F172A] tabular-nums">
                        {result.startingFactorValue.toFixed(1)}
                        {result.usedOwnerFactor ? ' (owner)' : ''}
                      </dd>
                    </div>
                  </dl>

                  {/* Rule classification summary */}
                  <div className="mt-7 rounded-xl border border-[#E2E8F0] bg-[#F6F7F9] p-5">
                    <h3 className="text-sm font-semibold text-[#0F172A]">{result.ruleHeadline}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                      {result.ruleExplanation}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-5 text-xs text-[#5A6778]">
                  <span className="tabular-nums">
                    Projected payouts shown: <strong className="font-semibold text-[#0F172A]">{formatUSD(result.totalProjectedDistributions)}</strong>
                  </span>
                  <span className="tabular-nums">
                    Ending balance: <strong className="font-semibold text-[#0F172A]">{formatUSD(result.remainingBalanceAtEnd)}</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <AdPlaceholder
              slotLabel="Below Calculator Results"
              sizeHint="Responsive 728×90 / 320×100"
              variant="leaderboard"
            />
          </div>
        </div>
      </section>

      {/* Distribution Schedule Table & Visual Chart */}
      <section className="border-t border-[#E2E8F0] bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Year-by-year distribution schedule
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5A6778] sm:text-base">
              {result.tenYearRuleApplies
                ? `Projected withdrawals from ${distributionYear} through your final liquidation year (${result.finalDeadlineLabel}) at ${annualGrowthRate}% annual return.`
                : `10-year forward projection starting in ${distributionYear} at ${annualGrowthRate}% annual return.`}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white lg:col-span-7">
              <table className="w-full min-w-[580px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F6F7F9] text-xs font-semibold text-[#334155]">
                    <th scope="col" className="px-4 py-3">Year</th>
                    <th scope="col" className="px-3 py-3 text-right">Age</th>
                    <th scope="col" className="px-3 py-3 text-right">Start Balance</th>
                    <th scope="col" className="px-3 py-3 text-right">Factor</th>
                    <th scope="col" className="px-3 py-3 text-right">RMD</th>
                    <th scope="col" className="px-4 py-3 text-right">End Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {result.schedule.map((row) => (
                    <tr
                      key={row.year}
                      className={
                        row.isFinalLiquidation
                          ? 'bg-[#EEF3F9] font-medium text-[#0F172A]'
                          : row.year === distributionYear
                            ? 'bg-white'
                            : 'bg-white text-[#334155]'
                      }
                    >
                      <td className="px-4 py-3 font-mono text-xs font-semibold tabular-nums">
                        {row.year}
                        <span className="ml-1.5 font-sans font-normal text-[#5A6778]">
                          Yr {row.yearNumber}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-right font-mono text-xs tabular-nums">
                        {row.beneficiaryAge}
                      </td>
                      <td className="px-3 py-3 text-right font-mono text-xs tabular-nums">
                        {formatUSD(row.beginningBalance)}
                      </td>
                      <td className="px-3 py-3 text-right font-mono text-xs tabular-nums">
                        {row.factor !== null ? row.factor.toFixed(1) : '—'}
                      </td>
                      <td className="px-3 py-3 text-right font-mono text-xs font-semibold text-[#1B4375] tabular-nums">
                        {formatUSD(row.rmdAmount)}
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-xs tabular-nums">
                        {formatUSD(row.endingBalance)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="lg:col-span-5">
              <RmdScheduleChart result={result} />
            </div>
          </div>
        </div>
      </section>

      {/* 10-Year Rule & Eligible Designated Beneficiaries */}
      <section className="border-t border-[#E2E8F0] bg-[#F6F7F9] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#1B4375]">Understanding SECURE Act rules</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              How the 10-Year Rule works under IRS TD 10001
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-base">
              For most non-spouse beneficiaries inheriting an IRA from an owner who died in 2020
              or later, the entire account must be emptied by December 31 of the 10th calendar
              year after death. Whether annual RMDs apply during years 1–9 depends on the
              original owner’s Required Beginning Date (RBD).
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-6">
              <h3 className="text-base font-semibold text-[#0F172A]">Died before RBD</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
                No annual RMDs in years 1–9. You may take $0 or any amount each year, provided the
                entire inherited account reaches $0 by December 31 of Year 10.
              </p>
            </div>

            <div className="rounded-xl border border-[#E2E8F0] bg-white p-6">
              <h3 className="text-base font-semibold text-[#0F172A]">Died on or after RBD</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
                Annual RMDs ARE mandatory in years 1–9 using the Single Life Table (minus 1 each
                year), plus full liquidation in Year 10. Relief for 2021–2024 ended in 2025.
              </p>
            </div>

            <div className="rounded-xl border border-[#E2E8F0] bg-white p-6">
              <h3 className="text-base font-semibold text-[#0F172A]">Inherited Roth IRA</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
                Always treated as died before RBD. Zero annual RMDs during years 1–9, and the full
                balance must still be withdrawn by December 31 of Year 10.
              </p>
            </div>
          </div>

          <div className="mt-16 border-t border-[#E2E8F0] pt-12">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A]">
                Eligible Designated Beneficiary (EDB) categories
              </h2>
              <p className="mt-2 text-sm text-[#5A6778]">
                These five beneficiary types are exempt from the standard immediate 10-year rule.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {BENEFICIARY_CATEGORIES.filter((c) => c.isEdb).map((cat) => (
                <div key={cat.id} className="border-t border-[#CBD5E1] pt-4">
                  <h3 className="text-base font-semibold text-[#0F172A]">{cat.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#334155]">{cat.summary}</p>
                  <p className="mt-2 text-xs font-medium text-[#1B4375]">{cat.deadlineSummary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full IRS Single Life Table (Table I) */}
      <SingleLifeTableSection highlightAge={result.startingFactorAge} />

      {/* Featured Guides */}
      <section className="border-t border-[#E2E8F0] bg-[#F6F7F9] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                Inherited IRA guides
              </h2>
              <p className="mt-1.5 text-sm text-[#5A6778]">
                Ten plain-language articles covering deadlines, penalties, and tax planning.
              </p>
            </div>
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/blog');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4375] whitespace-nowrap underline decoration-[#1B4375]/40 underline-offset-4 hover:decoration-[#1B4375]"
            >
              Read all 10 guides
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {featuredGuides.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col justify-between border-t border-[#CBD5E1] pt-5"
              >
                <div>
                  <p className="text-xs text-[#5A6778]">
                    <span>{article.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{article.readingTime}</span>
                  </p>
                  <h3 className="mt-2.5 text-lg font-semibold leading-snug text-[#0F172A]">
                    <a
                      href={`/blog/${article.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(`/blog/${article.slug}`);
                      }}
                      className="transition-colors hover:text-[#1B4375]"
                    >
                      {article.title}
                    </a>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                    {article.excerpt}
                  </p>
                </div>
                <a
                  href={`/blog/${article.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(`/blog/${article.slug}`);
                  }}
                  className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[#1B4375] hover:underline hover:underline-offset-4"
                >
                  Read article
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
