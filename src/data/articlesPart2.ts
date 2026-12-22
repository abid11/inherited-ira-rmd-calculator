import { BlogArticle } from './blogTypes';

export const ARTICLES_PART_2: BlogArticle[] = [
  {
    slug: 'spousal-inherited-ira-options',
    title: 'Spousal Inherited IRA Options: Rollover vs. Inherited Account',
    excerpt:
      'Surviving spouses have options no other beneficiary receives. Compare rolling into your own IRA, keeping an Inherited IRA, and the SECURE 2.0 spouse election.',
    category: 'Beneficiary Types',
    date: 'March 18, 2026',
    readingTime: '6 min read',
    sections: [
      {
        heading: 'Option 1: Spousal rollover (treat as your own)',
        paragraphs: [
          'Most surviving spouses choose to roll the inherited account into their own IRA or retitle it in their own name. Once rolled over, the account follows your own age for lifetime RMDs under the Uniform Lifetime Table (Table III), completely eliminating the 10-year rule.',
          'The main catch applies to younger surviving spouses under age 59½: once money sits inside your own personal IRA, early withdrawals generally face the 10% early distribution penalty unless an exception applies.',
        ],
      },
      {
        heading: 'Option 2: Keep it as an Inherited IRA',
        paragraphs: [
          'If you are under age 59½ and anticipate needing money from the account before reaching that milestone, keeping it titled as an Inherited (Beneficiary) IRA preserves penalty-free access under the death distribution exception.',
          'As an Eligible Designated Beneficiary, a surviving spouse keeping an Inherited IRA uses the IRS Single Life Table (Table I) with annual recalculation—a major advantage over non-spouse heirs who must subtract 1 each year. Later, once you turn 59½, you can still elect to roll the remaining balance into your own IRA.',
        ],
      },
      {
        heading: 'Option 3: The SECURE 2.0 "treat as deceased spouse" election',
        paragraphs: [
          'Starting in 2024 under SECURE 2.0, a surviving spouse who keeps an Inherited IRA may irrevocably elect to be treated as the deceased spouse for RMD purposes. This is especially valuable when the surviving spouse is older than the deceased spouse, because it lets RMDs be delayed until the younger deceased spouse would have reached their RMD age—and once started, uses the more favorable Uniform Lifetime Table rather than the Single Life Table.',
        ],
        bullets: [
          'Best for surviving spouses under 59½ who need cash: Keep as Inherited IRA.',
          'Best for older surviving spouses inheriting from a younger spouse: Evaluate the SECURE 2.0 election with a CPA.',
          'Best for simplicity when both spouses are over 59½: Roll over into your own IRA.',
        ],
      },
      {
        heading: 'Verify beneficiary designations afterward',
        paragraphs: [
          'Whichever path you select, immediately update primary and contingent beneficiaries on the newly titled account. Confirm details with your custodian and a qualified estate planning attorney or CPA before making an irrevocable election.',
        ],
      },
    ],
    relatedSlugs: [
      'eligible-designated-beneficiaries-guide',
      'irs-single-life-table-how-to-use',
      'inherited-roth-ira-rmd-rules',
    ],
  },
  {
    slug: 'minor-child-inherited-ira-rules',
    title: 'Minor Children and Inherited IRAs: Age 21 and the 10-Year Clock',
    excerpt:
      'IRS final regulations standardized age 21 as the age of majority for minor child beneficiaries. Here is how stretch RMDs transition into the 10-year liquidation deadline.',
    category: 'Beneficiary Types',
    date: 'April 2, 2026',
    readingTime: '5 min read',
    sections: [
      {
        heading: 'Only minor children of the account owner qualify',
        paragraphs: [
          'The minor-child Eligible Designated Beneficiary exception applies strictly to the original owner’s own minor children—including legally adopted children and qualifying stepchildren where recognized under plan terms. Minor grandchildren, nieces, nephews, or siblings do NOT qualify and fall immediately under the standard 10-year rule.',
        ],
      },
      {
        heading: 'Uniform age of majority: 21',
        paragraphs: [
          'Previously, "age of majority" varied by state law (18 in some states, 21 in others, or up to 26 while in school). To eliminate confusion nationwide, the IRS final regulations (TD 10001) set a single federal bright-line rule: a child reaches the age of majority on their 21st birthday.',
        ],
      },
      {
        heading: 'How the two-stage timeline works',
        paragraphs: [
          'Suppose a parent passes away when their child is 12 years old. From age 13 through age 20, the child qualifies as an EDB and takes relatively small annual stretch RMDs calculated from Table I (starting around a factor of 71.9 at age 13 and subtracting 1 each year).',
          'In the calendar year the child turns 21, the 10-year clock officially starts. Annual RMDs continue based on the Single Life Table factor minus 1 each year, and the entire remaining account balance must be fully liquidated by December 31 of the calendar year the child turns 31.',
        ],
        bullets: [
          'Note on age 31 deadline: Always December 31 of the calendar year turning 31—regardless of birth month.',
          'Traditional Inherited IRA for minors: Coordinate distributions carefully with college financial aid (FAFSA) and Kiddie Tax rules.',
          'Roth Inherited IRA for minors: Generally no annual RMDs while under 21 or in years 1–9, but still empty by Dec 31 of the year turning 31.',
        ],
      },
      {
        heading: 'Plan ahead for college years and tax brackets',
        paragraphs: [
          'Because young adults aged 21–31 are frequently in lower federal income tax brackets during college or early career years, spreading voluntary extra distributions across ages 18–26 can often lower lifetime taxes compared to taking a massive lump sum at age 31. Consult a CPA familiar with Form 8615 (Kiddie Tax) before accelerating payouts for dependents.',
        ],
      },
    ],
    relatedSlugs: [
      'eligible-designated-beneficiaries-guide',
      'inherited-ira-10-year-rule-explained',
      'tax-planning-strategies-10-year-rule',
    ],
  },
  {
    slug: 'missed-rmd-penalty-form-5329',
    title: 'Missed Inherited IRA RMD? Penalties and How to Fix It',
    excerpt:
      'What happens if you miss a December 31 deadline, how SECURE 2.0 cut the excise tax from 50% to 25% (or 10%), and the practical steps to request a waiver with Form 5329.',
    category: 'IRS Tables & Deadlines',
    date: 'April 15, 2026',
    readingTime: '5 min read',
    sections: [
      {
        heading: 'The updated 25% and 10% excise tax rates',
        paragraphs: [
          'Under older law, failing to withdraw a required minimum distribution carried a punishing 50% excise tax on the shortfall. Under SECURE 2.0, that statutory penalty dropped to 25% of the amount you failed to withdraw on time.',
          'Even better, if you discover the error and withdraw the missed RMD within the "correction window" (generally before the IRS mails a notice of deficiency, or by the end of the second tax year after the year the tax was imposed), the penalty drops further to 10%.',
        ],
      },
      {
        heading: 'Step-by-step corrective workflow',
        paragraphs: [
          'Most missed Inherited IRA RMDs happen due to honest confusion over TD 10001 rules, custodian transfer delays in December, or misunderstanding the Year 10 deadline. If you realize you missed a required amount, act promptly rather than waiting for an IRS letter:',
        ],
        bullets: [
          '1. Take the missed distribution immediately as a separate withdrawal (do not blend it silently into the next year’s normal RMD without tracking both amounts).',
          '2. File IRS Form 5329 (Additional Taxes on Qualified Plans) for the tax year of the missed distribution.',
          '3. Calculate the shortfall and attach a concise written letter of explanation if requesting a "reasonable cause" waiver of the remaining excise tax.',
          '4. Keep custodian confirmations showing the catch-up withdrawal date and amount.',
        ],
      },
      {
        heading: 'Why 2021–2024 relief does not cover 2025 or 2026',
        paragraphs: [
          'Under IRS Notices 2022-53, 2023-54, and 2024-35, the IRS waived penalties specifically for missed annual RMDs in calendar years 2021–2024 inside the 10-year rule. Beginning with 2025 and continuing in 2026, those transition waivers expired. Missing a required annual RMD now requires formal correction via Form 5329.',
          'Always verify current IRS instructions for Form 5329 or work directly with a licensed CPA or Enrolled Agent when requesting a penalty waiver.',
        ],
      },
    ],
    relatedSlugs: [
      'inherited-ira-rmd-checklist-december-31',
      'inherited-ira-10-year-rule-explained',
      'irs-single-life-table-how-to-use',
    ],
  },
  {
    slug: 'tax-planning-strategies-10-year-rule',
    title: 'Smart Withdrawal Timing Under the 10-Year Rule',
    excerpt:
      'Taking only the bare minimum in years 1–9 can push a giant taxable lump sum into Year 10. Learn how bracket-filling and retirement timing reduce lifetime taxes.',
    category: 'Tax Planning',
    date: 'May 1, 2026',
    readingTime: '6 min read',
    sections: [
      {
        heading: 'The Year 10 "tax bomb" problem',
        paragraphs: [
          'Every dollar withdrawn from a Traditional Inherited IRA counts as ordinary federal (and usually state) taxable income in the year of withdrawal. Suppose you inherit a $500,000 Traditional IRA that earns 6% annually. If you withdraw zero in years 1–9 (when allowed) or only minimal Single Life Table amounts, the balance could still grow past $650,000–$895,000 by Year 10.',
          'Forced liquidation of that entire sum in a single December pushes most earners into the highest marginal tax brackets—potentially triggering 32%, 35%, or 37% federal rates, plus state taxes and phase-outs of deductions or Medicare IRMAA surcharges.',
        ],
      },
      {
        heading: 'Common pacing strategies to model',
        paragraphs: [
          'Instead of defaulting blindly to minimum withdrawals, compare three classic pacing shapes alongside a CPA:',
        ],
        bullets: [
          'Level annual smoothing: Divide the projected balance roughly across all 10 tax years to stay inside a predictable target bracket (such as filling up the 22% or 24% bracket each December).',
          'Gap-year front-loading: If you are taking a sabbatical, launching a business, or retiring early during years 3–6, intentionally pull larger sums during those lower-income calendar years.',
          'Delay to retirement: If you are 62 today and plan to retire at 65, minimize withdrawals (or take only required annual RMDs) during peak working years, then draw down aggressively during ages 66–72.',
        ],
      },
      {
        heading: 'Coordinating with Medicare IRMAA and Roth conversions',
        paragraphs: [
          'Large Inherited IRA payouts increase Modified Adjusted Gross Income (MAGI). Remember that Medicare Part B and Part D IRMAA surcharges look back two tax years—so a huge withdrawal at age 63 shows up on your Medicare premiums at age 65. Similarly, extra inherited IRA income competes directly with any personal Roth conversion bandwidth you planned to use.',
        ],
      },
      {
        heading: 'Use our growth-rate toggle to preview Year 10',
        paragraphs: [
          'In the calculator above, adjust the optional annual growth rate from 0% to 5% or 6% to visualize how compounding affects your final Year 10 liquidation number. Always verify projections with a fiduciary financial planner or CPA before executing large taxable withdrawals.',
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
    slug: 'inherited-ira-rmd-checklist-december-31',
    title: 'Your Annual December 31 Inherited IRA Checklist',
    excerpt:
      'A concise year-end timeline to calculate your exact divisor, verify custodian titling, handle multiple inherited accounts, and avoid holiday settlement bottlenecks.',
    category: 'IRS Tables & Deadlines',
    date: 'May 14, 2026',
    readingTime: '5 min read',
    sections: [
      {
        heading: 'Why November is the real deadline',
        paragraphs: [
          'Although the IRS legal deadline for annual RMDs and Year 10 full liquidations is December 31, custodians require processing time—especially if you need to sell mutual funds, transfer funds between institutions, or mail checks. Initiating distributions by late November or the first week of December eliminates the stress of year-end backlogs and market holidays.',
        ],
      },
      {
        heading: 'Your 7-step year-end checklist',
        paragraphs: [
          'Walk through these seven items every autumn for each inherited retirement account you hold:',
        ],
        bullets: [
          '1. Confirm account title: Make sure the account explicitly reads as a Beneficiary/Inherited IRA naming the original owner and date of death.',
          '2. Pull the prior December 31 balance: Use the official year-end statement (adjusted for any outstanding rollovers or year-of-death transfers).',
          '3. Verify the exact divisor: Check Table I for Year 1, then confirm whether you subtract 1 (non-spouse) or recalculate annually (spouse).',
          '4. Check your final liquidation year: Count 10 years forward from the year of death (or confirm age-31 date for minor children).',
          '5. Review federal and state tax withholding: Elect appropriate withholding directly from the distribution to avoid underpayment penalties.',
          '6. Never cross-aggregate wrongly: You may combine RMDs across multiple Traditional Inherited IRAs from the SAME deceased owner, but never with Roths, 401(k)s, personal IRAs, or another person’s IRA.',
          '7. Archive Form 1099-R early next year: Match code 4 (death distribution) and taxable amount against your tax return.',
        ],
      },
      {
        heading: 'Consider Qualified Charitable Distributions (QCDs) if eligible',
        paragraphs: [
          'Beneficiaries who are themselves age 70½ or older can generally direct Qualified Charitable Distributions (QCDs) straight from a Traditional Inherited IRA to eligible 501(c)(3) charities—counting toward their annual RMD while excluding the gift from taxable income. Confirm annual QCD limits on irs.gov.',
        ],
      },
      {
        heading: 'Double-check every figure with official IRS sources',
        paragraphs: [
          'Bookmark IRS Publication 590-B (Distributions from Individual Retirement Arrangements) each winter for any legislative adjustments, inflation thresholds, or regulatory clarifications. Our calculator gives you a fast, transparent starting estimate so your annual review takes minutes rather than hours.',
        ],
      },
    ],
    relatedSlugs: [
      'missed-rmd-penalty-form-5329',
      'irs-single-life-table-how-to-use',
      'tax-planning-strategies-10-year-rule',
    ],
  },
];
