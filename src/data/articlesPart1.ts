import { BlogArticle } from './blogTypes';

export const ARTICLES_PART_1: BlogArticle[] = [
  {
    slug: 'inherited-ira-10-year-rule-explained',
    title: 'The Inherited IRA 10-Year Rule Explained',
    excerpt:
      'How the SECURE Act eliminated the stretch IRA for most non-spouse beneficiaries, what TD 10001 settled about yearly withdrawals, and how to read your exact liquidation deadline.',
    category: '10-Year Rule',
    date: 'January 14, 2026',
    readingTime: '6 min read',
    sections: [
      {
        heading: 'What changed under the SECURE Act',
        paragraphs: [
          'Before 2020, most individuals who inherited a Traditional or Roth IRA could stretch Required Minimum Distributions (RMDs) across their entire lifetime using the IRS Single Life Table. A 35-year-old adult child inheriting a parent’s IRA could spread taxable withdrawals across nearly five decades.',
          'The Setting Every Community Up for Retirement Enhancement (SECURE) Act of 2019 ended that option for most non-spouse beneficiaries inheriting from an owner who died on or after January 1, 2020. Instead, those beneficiaries—known as Non-Eligible Designated Beneficiaries—must follow the 10-year rule, emptying the entire inherited account by December 31 of the 10th calendar year following the year of death.',
        ],
      },
      {
        heading: 'How to count the 10 years accurately',
        paragraphs: [
          'The year of the original owner’s death is Year 0, never Year 1. For example, if the owner passed away on March 10, 2023, the 10-year clock begins on January 1, 2024 (Year 1), and the final liquidation deadline is December 31, 2033 (Year 10).',
          'Whether the death occurred in January or December of the same calendar year does not shift the December 31 final deadline. That gives heirs inheriting early in the year nearly 11 full calendar months longer than someone inheriting in late December.',
        ],
      },
      {
        heading: 'Do you have to take annual RMDs during years 1–9?',
        paragraphs: [
          'This was the single biggest question left ambiguous by the original 2019 legislation. In July 2024, the IRS released Final Regulations (Treasury Decision 10001) confirming that annual RMDs ARE required in years 1 through 9 whenever the original owner died on or after their Required Beginning Date (RBD).',
        ],
        bullets: [
          'Died ON or AFTER RBD (Traditional/SEP/SIMPLE): Annual RMDs are mandatory in years 1–9 using the IRS Single Life Table (minus 1 each year), plus 100% of the remaining balance by Dec 31 of year 10.',
          'Died BEFORE RBD (Traditional/SEP/SIMPLE): No annual RMDs are required in years 1–9. You may withdraw any amount each year as long as the balance reaches $0 by Dec 31 of year 10.',
          'Inherited Roth IRA: Always treated as if the owner died before RBD—no annual RMDs in years 1–9, full liquidation by Dec 31 of year 10.',
        ],
      },
      {
        heading: 'Penalty relief ended starting in 2025',
        paragraphs: [
          'Because final guidance took several years to arrive, the IRS issued temporary relief waiving excise penalties on missed annual RMDs inside the 10-year window for calendar years 2021, 2022, 2023, and 2024. That relief period is over. Full annual enforcement began in 2025 and continues into 2026 and beyond.',
          'Crucially, the IRS did not extend the 10-year final deadline for those waived years. Always verify current rules directly on irs.gov or in IRS Publication 590-B, and consult a qualified tax professional for personalized advice.',
        ],
      },
    ],
    relatedSlugs: [
      'died-before-vs-after-rbd',
      'irs-single-life-table-how-to-use',
      'tax-planning-strategies-10-year-rule',
    ],
  },
  {
    slug: 'died-before-vs-after-rbd',
    title: 'Died Before vs. After RBD: Why the Date Matters',
    excerpt:
      'One calendar date—the original owner’s Required Beginning Date—determines whether you face mandatory annual RMDs or full 10-year flexibility.',
    category: '10-Year Rule',
    date: 'January 27, 2026',
    readingTime: '5 min read',
    sections: [
      {
        heading: 'What is the Required Beginning Date (RBD)?',
        paragraphs: [
          'For Traditional, SEP, and SIMPLE IRAs, the Required Beginning Date (RBD) is April 1 of the calendar year following the year the account owner reached their statutory RMD age. It is not the birthday itself, and it is not December 31 of the year they turned that age.',
          'Under the original law, SECURE Act, and SECURE 2.0 Act, the applicable RMD starting age depends on the owner’s birth year:',
        ],
        bullets: [
          'Born before July 1, 1949: RMD age 70½ (RBD was April 1 of the following year).',
          'Born July 1, 1949 through 1950: RMD age 72 (RBD April 1 of the following year).',
          'Born 1951 through 1959: RMD age 73 (RBD April 1 of the following year).',
          'Born 1960 or later: RMD age 75 under SECURE 2.0 (starting in 2033).',
        ],
      },
      {
        heading: 'A common April 1 trap',
        paragraphs: [
          'Consider an IRA owner born in 1951 who turned 73 in 2024. Even if they took their very first RMD early in December 2024, their legal RBD was April 1, 2025. If they passed away in February 2025—before April 1—they legally died BEFORE their Required Beginning Date.',
          'That distinction immediately shifts a non-spouse beneficiary from mandatory annual RMDs during years 1–9 to flexible withdrawals with a single Year 10 deadline. Always check the exact date of death against April 1 of the year after the owner’s RMD starting age.',
        ],
      },
      {
        heading: 'Don’t forget the Year-of-Death RMD',
        paragraphs: [
          'If the original owner died on or after their RBD and had not yet withdrawn their full RMD for the calendar year of death, that final owner RMD generally still must be taken by the beneficiary (or split proportionally among beneficiaries) based on the owner’s Uniform Lifetime Table amount. Under TD 10001, the IRS provides an extended grace window for missed year-of-death RMDs—typically the longer of Dec 31 of the year of death or the beneficiary’s tax-filing deadline (including extensions) for that year.',
        ],
      },
      {
        heading: 'How Roth IRAs bypass the RBD test',
        paragraphs: [
          'Original Roth IRA owners have no lifetime RMDs, so they never reach a Required Beginning Date. Consequently, every inherited Roth IRA is automatically treated as if the owner died before RBD—giving non-spouse beneficiaries complete flexibility in years 1–9 while still requiring full liquidation by December 31 of year 10.',
        ],
      },
    ],
    relatedSlugs: [
      'inherited-ira-10-year-rule-explained',
      'inherited-roth-ira-rmd-rules',
      'inherited-ira-rmd-checklist-december-31',
    ],
  },
  {
    slug: 'irs-single-life-table-how-to-use',
    title: 'How to Use the IRS Single Life Table (Table I)',
    excerpt:
      'Step-by-step instructions for finding your life expectancy factor, subtracting one each year vs. recalculating, and knowing when you can use the original owner’s factor.',
    category: 'IRS Tables & Deadlines',
    date: 'February 9, 2026',
    readingTime: '6 min read',
    sections: [
      {
        heading: 'Which IRS table applies to Inherited IRAs?',
        paragraphs: [
          'The IRS publishes three life expectancy tables in Appendix B of Publication 590-B. Most living IRA owners taking their own RMDs use Table III (Uniform Lifetime Table). Inherited IRA beneficiaries, however, use Table I — the Single Life Expectancy Table.',
          'The current version of Table I took effect on January 1, 2022, reflecting longer modern life expectancies than the prior 2002 table. Always double-check that your custodian or spreadsheet is using the updated 2022+ factors rather than outdated numbers.',
        ],
      },
      {
        heading: 'The "subtract one" method for non-spouse beneficiaries',
        paragraphs: [
          'Non-spouse beneficiaries do NOT look up a fresh number in Table I every year. Instead, you look up your age attained during the calendar year immediately FOLLOWING the owner’s death (Year 1). That single value becomes your starting divisor.',
          'In every subsequent calendar year, you simply subtract 1.0 from the previous year’s factor. For example, suppose a beneficiary turns 50 in Year 1 after death. Table I gives a factor of 36.2. In Year 2, the factor is 35.2; in Year 3, it is 34.2; and so forth.',
        ],
      },
      {
        heading: 'Spouses recalculate annually',
        paragraphs: [
          'A surviving spouse who chooses to keep the account as an Inherited IRA (rather than rolling it into their own IRA) gets a more favorable method: they return to Table I every single year and look up the new factor for their attained age that year. Because Table I factors decline by less than 1.0 per year at most ages, recalculating stretches payments slightly longer than subtracting 1.0.',
        ],
      },
      {
        heading: 'The "longer of" rule for older beneficiaries',
        paragraphs: [
          'When a non-spouse beneficiary inherits from an owner who died on or after their RBD, IRS regulations allow the beneficiary to use the longer of: (a) their own Table I factor based on age in Year 1, or (b) the deceased owner’s Table I factor based on the owner’s age at death, minus 1 for Year 1 and minus 1 each year after.',
          'This helps beneficiaries who are older than the deceased owner (such as an older sibling or parent inheriting from a younger relative) avoid being forced into a shorter payout schedule than the owner would have faced. Our calculator supports entering the owner’s age at death so you can test this rule automatically.',
        ],
      },
      {
        heading: 'Always verify December 31 prior-year balances',
        paragraphs: [
          'Your RMD for any calendar year equals the prior December 31 fair market value divided by the applicable factor. If you hold multiple Inherited IRAs from the same deceased owner, RMDs may generally be aggregated across those traditional inherited accounts—but never mix inherited accounts from different decedents, or mix your own personal IRA with an inherited IRA.',
        ],
      },
    ],
    relatedSlugs: [
      'inherited-ira-10-year-rule-explained',
      'eligible-designated-beneficiaries-guide',
      'missed-rmd-penalty-form-5329',
    ],
  },
  {
    slug: 'eligible-designated-beneficiaries-guide',
    title: 'Eligible Designated Beneficiaries: All 5 Categories Explained',
    excerpt:
      'Who qualifies for the SECURE Act’s exception to the 10-year rule, what documentation custodians require, and how each category calculates annual RMDs.',
    category: 'Beneficiary Types',
    date: 'February 21, 2026',
    readingTime: '6 min read',
    sections: [
      {
        heading: 'The five EDB exceptions',
        paragraphs: [
          'While most individual heirs are subject to the 10-year liquidation rule for deaths after 2019, Congress preserved lifetime stretch distributions for five narrowly defined groups called Eligible Designated Beneficiaries (EDBs). Status is determined as of the date of the original account owner’s death.',
        ],
        bullets: [
          'Surviving spouses: Broadest flexibility, including rollover, treat-as-own, or inherited IRA with annual recalculation.',
          'Minor children of the account owner: Qualifies until reaching age 21 (not grandchildren, nieces, or nephews).',
          'Disabled individuals: Must meet the strict IRS definition under Internal Revenue Code Section 72(m)(7) on the date of death.',
          'Chronically ill individuals: Certified by a licensed healthcare practitioner under IRC Section 7702B(c)(2) as unable to perform at least two activities of daily living (or requiring substantial supervision due to cognitive impairment).',
          'Not more than 10 years younger: Any individual—such as a sibling, domestic partner, or friend—who is older than, the same age as, or no more than 10 years younger than the decedent (measured by exact birth dates under TD 10001).',
        ],
      },
      {
        heading: 'Important nuance on the 10-year age gap',
        paragraphs: [
          'Under final IRS regulations, the "not more than 10 years younger" test is measured strictly from date of birth to date of birth—not just birth years. If the original owner was born on June 1, 1960, a beneficiary born on June 1, 1970 qualifies as an EDB, whereas a beneficiary born on June 2, 1970 does not.',
        ],
      },
      {
        heading: 'When an EDB dies (successor beneficiaries)',
        paragraphs: [
          'Lifetime stretch rights do not reset infinitely. When an Eligible Designated Beneficiary later passes away leaving an unused balance to a successor beneficiary, the 10-year rule typically triggers for the successor—requiring full liquidation by December 31 of the 10th year following the EDB’s death (with annual RMDs continuing during years 1–9).',
        ],
      },
      {
        heading: 'Verify eligibility with a tax professional',
        paragraphs: [
          'Custodians often default inherited accounts to the standard 10-year rule unless formally notified and documented for EDB status. For disability or chronic illness exceptions, timely certification rules apply. Always confirm documentation deadlines with your custodian and a qualified estate or tax advisor.',
        ],
      },
    ],
    relatedSlugs: [
      'spousal-inherited-ira-options',
      'minor-child-inherited-ira-rules',
      'inherited-ira-10-year-rule-explained',
    ],
  },
  {
    slug: 'inherited-roth-ira-rmd-rules',
    title: 'Inherited Roth IRA RMD Rules and the 10-Year Window',
    excerpt:
      'Inherited Roth IRAs grow tax-free, carry no annual RMDs in years 1–9, and still have a hard December 31 Year 10 deadline—plus the 5-year earnings rule to check.',
    category: '10-Year Rule',
    date: 'March 5, 2026',
    readingTime: '5 min read',
    sections: [
      {
        heading: 'Why Inherited Roth IRAs are a prized inheritance',
        paragraphs: [
          'Unlike Traditional IRAs where every dollar withdrawn counts as ordinary taxable income, qualified distributions from an Inherited Roth IRA are generally 100% federal income tax-free. Even better, because original Roth IRA owners do not have lifetime RMDs, the IRS treats all Inherited Roth IRAs as if the owner died before their Required Beginning Date.',
        ],
      },
      {
        heading: 'No annual RMDs—but you still must empty it by Year 10',
        paragraphs: [
          'For non-spouse beneficiaries inheriting a Roth IRA in 2020 or later, no annual RMDs are required during years 1 through 9. That means leaving the funds invested inside the tax-free wrapper for the entire decade is often mathematically compelling—allowing maximum compounding before taking a lump-sum tax-free payout in December of Year 10.',
          'Do not miss that final Year 10 deadline. Leaving funds in an Inherited Roth IRA past December 31 of the 10th year after death still triggers an IRS excess accumulation / missed RMD excise penalty on the remaining balance.',
        ],
      },
      {
        heading: 'Watch the Roth 5-year rule for earnings',
        paragraphs: [
          'While contributions can always come out tax-free, investment earnings inside an Inherited Roth IRA are tax-free only once the original owner’s Roth IRA satisfied the 5-tax-year holding period (starting January 1 of the first tax year any contribution was made to the decedent’s Roth IRA).',
          'If the owner opened their very first Roth IRA less than five years before passing away, beneficiaries should verify when the 5-year window finishes before withdrawing earnings—otherwise those earnings could be unexpectedly taxable even though no 10% early withdrawal penalty applies to death distributions.',
        ],
      },
      {
        heading: 'Spousal exceptions on Inherited Roth IRAs',
        paragraphs: [
          'A surviving spouse inheriting a Roth IRA may roll it directly into their own personal Roth IRA, eliminating the 10-year rule entirely and allowing tax-free growth for the remainder of the spouse’s lifetime. Non-spouse heirs cannot roll an Inherited Roth IRA into their own Roth account.',
        ],
      },
    ],
    relatedSlugs: [
      'inherited-ira-10-year-rule-explained',
      'died-before-vs-after-rbd',
      'spousal-inherited-ira-options',
    ],
  },
];
