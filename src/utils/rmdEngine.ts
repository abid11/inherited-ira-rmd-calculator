export type BeneficiaryCategory =
  | 'non_edb'
  | 'spouse'
  | 'minor_child'
  | 'disabled'
  | 'chronically_ill'
  | 'not_more_than_10_younger';

export type IraType = 'traditional' | 'roth';

export type DeathRbdStatus = 'before_rbd' | 'after_rbd';

export interface BeneficiaryCategoryInfo {
  id: BeneficiaryCategory;
  shortLabel: string;
  label: string;
  isEdb: boolean;
  summary: string;
  deadlineSummary: string;
}

export const BENEFICIARY_CATEGORIES: BeneficiaryCategoryInfo[] = [
  {
    id: 'non_edb',
    shortLabel: 'Non-EDB (10-Year)',
    label: 'Non-Eligible Designated Beneficiary',
    isEdb: false,
    summary:
      'Most adult children, siblings more than 10 years younger, grandchildren, or friends. Subject to the 10-year rule for deaths in 2020 or later.',
    deadlineSummary: 'Full payout by Dec 31 of the 10th year after death.',
  },
  {
    id: 'spouse',
    shortLabel: 'Surviving Spouse',
    label: 'Surviving Spouse (EDB)',
    isEdb: true,
    summary:
      'Can recalculate Single Life Table factor each year as an inherited IRA, roll it into their own IRA, or treat it as their own.',
    deadlineSummary: 'Lifetime stretch (annual recalculation) — no 10-year cliff.',
  },
  {
    id: 'minor_child',
    shortLabel: 'Minor Child',
    label: 'Minor Child of Owner (EDB until age 21)',
    isEdb: true,
    summary:
      'Qualifies for lifetime stretch payments until reaching the age of majority (age 21 under final IRS regulations), then enters the 10-year rule.',
    deadlineSummary: 'Full payout by Dec 31 of the year turning age 31.',
  },
  {
    id: 'disabled',
    shortLabel: 'Disabled',
    label: 'Disabled Individual (EDB)',
    isEdb: true,
    summary:
      'Individuals meeting the IRS disability definition under IRC Section 72(m)(7) may stretch distributions using the Single Life Table.',
    deadlineSummary: 'Lifetime stretch (subtract 1 each year).',
  },
  {
    id: 'chronically_ill',
    shortLabel: 'Chronically Ill',
    label: 'Chronically Ill Individual (EDB)',
    isEdb: true,
    summary:
      'Individuals certified as chronically ill under IRC Section 7702B(c)(2) qualify for lifetime Single Life Table stretch payments.',
    deadlineSummary: 'Lifetime stretch (subtract 1 each year).',
  },
  {
    id: 'not_more_than_10_younger',
    shortLabel: '≤ 10 Yrs Younger',
    label: 'Not More Than 10 Years Younger (EDB)',
    isEdb: true,
    summary:
      'Any individual who is older than, the same age as, or not more than 10 years younger than the original IRA owner.',
    deadlineSummary: 'Lifetime stretch (subtract 1 each year).',
  },
];

/**
 * IRS Publication 590-B, Appendix B — Table I (Single Life Expectancy Table)
 * Effective for distribution calendar years beginning on or after January 1, 2022.
 * Always verify current factors directly with the IRS at irs.gov.
 */
export const IRS_SINGLE_LIFE_TABLE: Record<number, number> = {
  0: 84.6, 1: 83.7, 2: 82.8, 3: 81.8, 4: 80.8,
  5: 79.8, 6: 78.8, 7: 77.9, 8: 76.9, 9: 75.9,
  10: 74.9, 11: 73.9, 12: 72.9, 13: 71.9, 14: 70.9,
  15: 69.9, 16: 69.0, 17: 68.0, 18: 67.0, 19: 66.0,
  20: 65.0, 21: 64.1, 22: 63.1, 23: 62.1, 24: 61.1,
  25: 60.2, 26: 59.2, 27: 58.2, 28: 57.3, 29: 56.3,
  30: 55.3, 31: 54.4, 32: 53.4, 33: 52.5, 34: 51.5,
  35: 50.5, 36: 49.6, 37: 48.6, 38: 47.7, 39: 46.7,
  40: 45.7, 41: 44.8, 42: 43.8, 43: 42.9, 44: 41.9,
  45: 41.0, 46: 40.0, 47: 39.0, 48: 38.1, 49: 37.1,
  50: 36.2, 51: 35.3, 52: 34.3, 53: 33.4, 54: 32.5,
  55: 31.6, 56: 30.6, 57: 29.8, 58: 28.9, 59: 28.0,
  60: 27.1, 61: 26.2, 62: 25.4, 63: 24.5, 64: 23.7,
  65: 22.9, 66: 22.0, 67: 21.2, 68: 20.4, 69: 19.6,
  70: 18.8, 71: 18.0, 72: 17.2, 73: 16.4, 74: 15.6,
  75: 14.8, 76: 14.1, 77: 13.3, 78: 12.6, 79: 11.9,
  80: 11.2, 81: 10.5, 82: 9.9, 83: 9.3, 84: 8.7,
  85: 8.1, 86: 7.6, 87: 7.1, 88: 6.6, 89: 6.1,
  90: 5.7, 91: 5.3, 92: 4.9, 93: 4.6, 94: 4.3,
  95: 4.0, 96: 3.7, 97: 3.4, 98: 3.2, 99: 3.0,
  100: 2.8, 101: 2.6, 102: 2.5, 103: 2.3, 104: 2.2,
  105: 2.1, 106: 2.1, 107: 2.1, 108: 2.0, 109: 2.0,
  110: 2.0, 111: 2.0, 112: 2.0, 113: 1.9, 114: 1.9,
  115: 1.8, 116: 1.8, 117: 1.6, 118: 1.4, 119: 1.1,
  120: 1.0,
};

export function getSingleLifeFactor(age: number): number {
  const safeAge = Math.max(0, Math.min(120, Math.floor(Number.isFinite(age) ? age : 0)));
  return IRS_SINGLE_LIFE_TABLE[safeAge] ?? 1.0;
}

export interface RmdInput {
  balance: number;
  inheritedYear: number;
  distributionYear: number;
  beneficiaryAgeInDistributionYear: number;
  iraType: IraType;
  deathRbdStatus: DeathRbdStatus;
  beneficiaryCategory: BeneficiaryCategory;
  annualGrowthRate: number;
  ownerAgeAtDeath?: number | null;
}

export interface ScheduleRow {
  year: number;
  yearNumber: number;
  beneficiaryAge: number;
  beginningBalance: number;
  factor: number | null;
  rmdAmount: number;
  endingBalance: number;
  isRequired: boolean;
  isFinalLiquidation: boolean;
  isPenaltyWaivedYear: boolean;
  deadline: string;
  note: string;
}

export interface RmdCalculationResult {
  effectiveRbdStatus: DeathRbdStatus;
  isRothRuleApplied: boolean;
  isPreSecureAct: boolean;
  annualRmdRequiredInWindow: boolean;
  tenYearRuleApplies: boolean;
  finalDeadlineYear: number | null;
  finalDeadlineLabel: string;
  selectedYearDeadline: string;
  selectedYearRmd: number;
  selectedYearFactor: number | null;
  selectedYearIsRequired: boolean;
  selectedYearIsWaived: boolean;
  selectedYearNote: string;
  startingFactorAge: number;
  startingFactorValue: number;
  usedOwnerFactor: boolean;
  ruleHeadline: string;
  ruleExplanation: string;
  schedule: ScheduleRow[];
  totalProjectedDistributions: number;
  remainingBalanceAtEnd: number;
}

function clamp(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return min;
  return Math.min(Math.max(val, min), max);
}

/**
 * Computes age turned during a given calendar year from a YYYY-MM-DD birth date.
 */
export function ageTurningInYear(dob: string, year: number): number | null {
  if (!dob || !/^\d{4}-\d{2}-\d{2}$/.test(dob)) return null;
  const birthYear = Number.parseInt(dob.slice(0, 4), 10);
  if (!Number.isFinite(birthYear) || birthYear < 1900 || birthYear > year) return null;
  return clamp(year - birthYear, 0, 120);
}

/**
 * Produces a representative YYYY-01-01 birth date matching an age turning in a target year.
 */
export function estimateDobFromAge(age: number, targetYear: number): string {
  const safeAge = clamp(Math.round(age), 0, 120);
  const birthYear = Math.max(1900, targetYear - safeAge);
  return `${birthYear}-06-15`;
}

export function calculateInheritedIraRmd(input: RmdInput): RmdCalculationResult {
  const balance = Math.max(0, Number.isFinite(input.balance) ? input.balance : 0);
  const inheritedYear = clamp(Math.round(input.inheritedYear), 2000, 2035);
  const firstDistYear = inheritedYear + 1;
  const distributionYear = Math.max(firstDistYear, Math.round(input.distributionYear));
  const growthRate = clamp(input.annualGrowthRate, -20, 20) / 100;

  const isPreSecureAct = inheritedYear < 2020;
  // Inherited Roth IRAs are always treated as if the owner died BEFORE their RBD under IRS rules.
  const isRothRuleApplied = input.iraType === 'roth';
  const effectiveRbdStatus: DeathRbdStatus = isRothRuleApplied ? 'before_rbd' : input.deathRbdStatus;

  const ageInSelectedYear = clamp(Math.round(input.beneficiaryAgeInDistributionYear), 0, 120);
  const ageInFirstDistYear = clamp(ageInSelectedYear - (distributionYear - firstDistYear), 0, 120);

  // Starting Single Life factor in the year after death (non-spouse fixed baseline)
  const beneficiaryBaseFactor = getSingleLifeFactor(ageInFirstDistYear);
  let startingFactorValue = beneficiaryBaseFactor;
  let startingFactorAge = ageInFirstDistYear;
  let usedOwnerFactor = false;

  // Under final IRS rules, when a non-spouse owner died on/after RBD, beneficiary may use
  // the longer of beneficiary's single life expectancy OR decedent's remaining single life expectancy.
  if (
    !isRothRuleApplied &&
    effectiveRbdStatus === 'after_rbd' &&
    input.beneficiaryCategory !== 'spouse' &&
    typeof input.ownerAgeAtDeath === 'number' &&
    Number.isFinite(input.ownerAgeAtDeath) &&
    input.ownerAgeAtDeath >= 50
  ) {
    const ownerYearOfDeathFactor = getSingleLifeFactor(input.ownerAgeAtDeath);
    const ownerFirstDistYearFactor = Math.max(1.0, ownerYearOfDeathFactor - 1);
    if (ownerFirstDistYearFactor > beneficiaryBaseFactor) {
      startingFactorValue = Number(ownerFirstDistYearFactor.toFixed(1));
      startingFactorAge = Math.round(input.ownerAgeAtDeath);
      usedOwnerFactor = true;
    }
  }

  // Determine 10-year rule vs lifetime stretch and final liquidation year
  let tenYearRuleApplies = false;
  let finalDeadlineYear: number | null = null;
  let annualRmdRequiredInWindow = false;
  let ruleHeadline = '';
  let ruleExplanation = '';

  if (isPreSecureAct) {
    // Pre-2020 deaths are generally grandfathered under legacy lifetime stretch rules
    tenYearRuleApplies = false;
    annualRmdRequiredInWindow = true;
    finalDeadlineYear = null;
    ruleHeadline = 'Pre-SECURE Act Stretch Rule (Death before 2020)';
    ruleExplanation =
      'Because the original owner passed away before 2020, legacy lifetime stretch rules generally apply rather than the 10-year rule (using the updated 2022+ IRS Single Life Table going forward).';
  } else if (input.beneficiaryCategory === 'spouse') {
    tenYearRuleApplies = false;
    annualRmdRequiredInWindow = effectiveRbdStatus === 'after_rbd';
    finalDeadlineYear = null;
    ruleHeadline = 'Surviving Spouse Lifetime Stretch (EDB)';
    ruleExplanation =
      'As an Eligible Designated Beneficiary, a surviving spouse recalculates their Single Life Table factor every year rather than subtracting 1. Spouses may also elect to roll the account into their own IRA or treat it as their own (delaying RMDs until the spouse’s own RMD age).';
  } else if (input.beneficiaryCategory === 'minor_child') {
    const yearTurning21 = firstDistYear + (21 - ageInFirstDistYear);
    const yearTurning31 = yearTurning21 + 10;
    tenYearRuleApplies = true;
    finalDeadlineYear = Math.max(firstDistYear + 9, yearTurning31);
    annualRmdRequiredInWindow = true;
    ruleHeadline = `Minor Child EDB Rule — Emptied by Dec 31, ${finalDeadlineYear}`;
    ruleExplanation =
      'Minor children of the original owner take stretch RMDs based on their Single Life Table factor until the year they turn 21 (age of majority under TD 10001). At age 21, the 10-year clock begins, requiring full liquidation by December 31 of the year they turn 31.';
  } else if (
    input.beneficiaryCategory === 'disabled' ||
    input.beneficiaryCategory === 'chronically_ill' ||
    input.beneficiaryCategory === 'not_more_than_10_younger'
  ) {
    tenYearRuleApplies = false;
    annualRmdRequiredInWindow = true;
    finalDeadlineYear = null;
    ruleHeadline = 'Eligible Designated Beneficiary Lifetime Stretch';
    ruleExplanation =
      'Your selected category qualifies as an Eligible Designated Beneficiary (EDB), allowing annual distributions stretched over a single life expectancy (fixed factor in the year after death, reduced by 1 each subsequent calendar year).';
  } else {
    // Non-Eligible Designated Beneficiary (standard 10-Year Rule)
    tenYearRuleApplies = true;
    finalDeadlineYear = inheritedYear + 10;
    if (isRothRuleApplied) {
      annualRmdRequiredInWindow = false;
      ruleHeadline = `Inherited Roth 10-Year Rule — Empty by Dec 31, ${finalDeadlineYear}`;
      ruleExplanation =
        'Under IRS rules, inherited Roth IRAs are always treated as if the original owner died before their Required Beginning Date. No annual RMDs are required in years 1–9; the entire account must be emptied by December 31 of the 10th year after death.';
    } else if (effectiveRbdStatus === 'after_rbd') {
      annualRmdRequiredInWindow = true;
      ruleHeadline = `10-Year Rule WITH Annual RMDs — Empty by Dec 31, ${finalDeadlineYear}`;
      ruleExplanation =
        'Under IRS Final Regulations (TD 10001), because the owner died on or after their Required Beginning Date, you must take annual RMDs in years 1–9 using the Single Life Table (minus 1 each year) AND withdraw the entire remaining balance by December 31 of year 10. (The IRS waived penalties for missed 2021–2024 annual RMDs; full enforcement began in 2025.)';
    } else {
      annualRmdRequiredInWindow = false;
      ruleHeadline = `10-Year Rule (No Annual RMDs) — Empty by Dec 31, ${finalDeadlineYear}`;
      ruleExplanation =
        'Because the owner died before their Required Beginning Date, no annual RMDs are required during years 1 through 9. You may withdraw any amount (or nothing) each year, as long as the account balance reaches $0 by December 31 of the 10th year after death.';
    }
  }

  // Generate schedule starting from the selected distribution year forward
  // For 10-year rules, show from distributionYear through finalDeadlineYear (capped reasonably for minor child)
  // For lifetime stretch EDBs, show a 10-year forward projection starting at distributionYear
  const scheduleStartYear = distributionYear;
  const scheduleEndYear =
    finalDeadlineYear !== null && finalDeadlineYear >= scheduleStartYear
      ? Math.min(finalDeadlineYear, scheduleStartYear + 20)
      : scheduleStartYear + 9;

  let runningBalance = balance;
  let totalProjectedDistributions = 0;
  const schedule: ScheduleRow[] = [];

  for (let yr = scheduleStartYear; yr <= scheduleEndYear; yr++) {
    const yearNumber = yr - inheritedYear;
    const benAge = clamp(ageInSelectedYear + (yr - distributionYear), 0, 120);
    const isFinalLiquidation = finalDeadlineYear !== null && yr === finalDeadlineYear;
    const isPenaltyWaivedYear =
      !isPreSecureAct &&
      input.beneficiaryCategory === 'non_edb' &&
      effectiveRbdStatus === 'after_rbd' &&
      yr >= 2021 &&
      yr <= 2024 &&
      !isFinalLiquidation;

    // Determine IRS Single Life factor for this calendar year
    let factor: number | null = null;
    if (input.beneficiaryCategory === 'spouse') {
      factor = getSingleLifeFactor(benAge);
    } else {
      const yearsAfterFirst = Math.max(0, yr - firstDistYear);
      factor = Math.max(1.0, Number((startingFactorValue - yearsAfterFirst).toFixed(1)));
    }

    const begBalance = Math.max(0, runningBalance);
    let rmdAmount = 0;
    let isRequired = false;
    let note = '';

    if (isFinalLiquidation) {
      rmdAmount = begBalance;
      isRequired = begBalance > 0;
      factor = null;
      note = 'Final 10-year deadline (100% balance)';
    } else if (input.beneficiaryCategory === 'minor_child') {
      const yearTurning21 = firstDistYear + (21 - ageInFirstDistYear);
      isRequired = true;
      rmdAmount = begBalance / Math.max(factor, 1.0);
      note =
        yr < yearTurning21
          ? 'Stretch RMD (under age 21)'
          : yr === yearTurning21
            ? 'Turns 21 — 10-year clock starts'
            : 'Annual RMD during 10-year clock';
    } else if (input.beneficiaryCategory === 'spouse') {
      if (effectiveRbdStatus === 'after_rbd') {
        isRequired = true;
        rmdAmount = begBalance / Math.max(factor, 1.0);
        note = 'Annual recalculated factor (spouse)';
      } else {
        isRequired = false;
        rmdAmount = 0;
        note = 'Optional until deceased spouse’s RMD age';
      }
    } else if (annualRmdRequiredInWindow) {
      isRequired = !isPenaltyWaivedYear;
      rmdAmount = begBalance / Math.max(factor, 1.0);
      note = isPenaltyWaivedYear
        ? 'IRS Notice waived penalty (2021–2024)'
        : 'Required annual RMD (subtract 1/yr)';
    } else {
      isRequired = false;
      rmdAmount = 0;
      factor = null;
      note = 'Flexible timing — no annual RMD required';
    }

    rmdAmount = Math.min(begBalance, Math.max(0, rmdAmount));
    const afterWithdrawal = Math.max(0, begBalance - rmdAmount);
    const endingBalance = isFinalLiquidation ? 0 : afterWithdrawal * (1 + growthRate);

    totalProjectedDistributions += rmdAmount;
    runningBalance = endingBalance;

    schedule.push({
      year: yr,
      yearNumber,
      beneficiaryAge: benAge,
      beginningBalance: begBalance,
      factor,
      rmdAmount,
      endingBalance,
      isRequired,
      isFinalLiquidation,
      isPenaltyWaivedYear,
      deadline: `Dec 31, ${yr}`,
      note,
    });
  }

  const firstRow = schedule[0];
  const finalDeadlineLabel =
    finalDeadlineYear !== null
      ? `Dec 31, ${finalDeadlineYear}`
      : 'Lifetime stretch (no 10-year cliff)';

  return {
    effectiveRbdStatus,
    isRothRuleApplied,
    isPreSecureAct,
    annualRmdRequiredInWindow,
    tenYearRuleApplies,
    finalDeadlineYear,
    finalDeadlineLabel,
    selectedYearDeadline: `Dec 31, ${distributionYear}`,
    selectedYearRmd: firstRow ? firstRow.rmdAmount : 0,
    selectedYearFactor: firstRow ? firstRow.factor : null,
    selectedYearIsRequired: firstRow ? firstRow.isRequired : false,
    selectedYearIsWaived: firstRow ? firstRow.isPenaltyWaivedYear : false,
    selectedYearNote: firstRow ? firstRow.note : '',
    startingFactorAge,
    startingFactorValue,
    usedOwnerFactor,
    ruleHeadline,
    ruleExplanation,
    schedule,
    totalProjectedDistributions,
    remainingBalanceAtEnd: runningBalance,
  };
}

export function formatUSD(amount: number, showCents = false): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: showCents ? 2 : 0,
    maximumFractionDigits: showCents ? 2 : 0,
  }).format(showCents ? safe : Math.round(safe));
}

export function formatPlainNumber(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(safe);
}

export function parseCurrencyInput(raw: string): number {
  const cleaned = raw.replace(/[^0-9.]/g, '');
  if (!cleaned) return 0;
  const parsed = Number.parseFloat(cleaned);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}
