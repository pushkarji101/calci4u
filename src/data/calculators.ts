export interface CalculatorInput {
  name: string;
  label: string;
  type: 'number' | 'text' | 'date' | 'select' | 'time';
  defaultValue: number | string;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  options?: { label: string; value: string | number }[];
  helpText?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Calculator {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  categoryId: string;
  categoryName: string;
  isPopular?: boolean;
  isRecentlyAdded?: boolean;
  isRecommended?: boolean;
  inputs: CalculatorInput[];
  formula: string;
  formulaExplanation: string;
  example: string;
  limitations: string;
  relatedCalculatorSlugs: string[];
  faqs: FAQItem[];
  /** Optional plain-language walkthrough of how the calculation works. */
  howItWorks?: string;
  /** Optional short list of practical, real-world uses. */
  useCases?: string[];
  /** Optional concise meta description (140–155 chars) used instead of the generated one. */
  seoDescription?: string;
  /** Optional SEO title used instead of the default generated title. */
  seoTitle?: string;
  /** Optional canonical route override for calculators with a dedicated landing page. */
  urlPath?: string;
}

export const calculators: Calculator[] = [
  // 1. Finance & Money
  {
    id: 'emi-calculator',
    slug: 'emi-calculator',
    title: 'EMI Calculator – Calculate Your Monthly Loan Payments',
    shortDescription: 'Calculate equated monthly installments (EMI), total interest, and amortization schedule for loans in multiple currencies worldwide.',
    fullDescription: 'Estimate your monthly home loan, car loan, or personal loan EMI in seconds. Supports 30+ currencies including INR, USD, EUR, GBP, CAD, AUD, AED, SAR, JPY, SGD and more. Compare tenures and interest rates to find an installment plan that fits your budget.',
    categoryId: 'finance',
    categoryName: 'Finance & Money Calculators',
    isPopular: true,
    isRecommended: true,
    inputs: [
      { name: 'currency', label: 'Currency', type: 'select', defaultValue: 'INR', options: [
          { label: 'India — INR (₹)', value: 'INR' },
          { label: 'United States — USD ($)', value: 'USD' },
          { label: 'United Kingdom — GBP (£)', value: 'GBP' },
          { label: 'Europe — EUR (€)', value: 'EUR' },
          { label: 'Canada — CAD (C$)', value: 'CAD' },
          { label: 'Australia — AUD (A$)', value: 'AUD' },
          { label: 'UAE — AED (د.إ)', value: 'AED' },
          { label: 'Saudi Arabia — SAR (﷼)', value: 'SAR' },
          { label: 'Japan — JPY (¥)', value: 'JPY' },
          { label: 'Singapore — SGD (S$)', value: 'SGD' },
          { label: 'Switzerland — CHF', value: 'CHF' },
          { label: 'China — CNY (¥)', value: 'CNY' },
          { label: 'Hong Kong — HKD (HK$)', value: 'HKD' },
          { label: 'New Zealand — NZD (NZ$)', value: 'NZD' },
          { label: 'South Africa — ZAR (R)', value: 'ZAR' },
          { label: 'Brazil — BRL (R$)', value: 'BRL' },
          { label: 'Mexico — MXN (MX$)', value: 'MXN' },
          { label: 'South Korea — KRW (₩)', value: 'KRW' },
          { label: 'Turkey — TRY (₺)', value: 'TRY' },
          { label: 'Poland — PLN (zł)', value: 'PLN' },
          { label: 'Thailand — THB (฿)', value: 'THB' },
          { label: 'Malaysia — MYR (RM)', value: 'MYR' },
          { label: 'Indonesia — IDR (Rp)', value: 'IDR' },
          { label: 'Philippines — PHP (₱)', value: 'PHP' },
          { label: 'Vietnam — VND (₫)', value: 'VND' },
          { label: 'Israel — ILS (₪)', value: 'ILS' },
          { label: 'Sweden — SEK (kr)', value: 'SEK' },
          { label: 'Norway — NOK (kr)', value: 'NOK' },
          { label: 'Denmark — DKK (kr)', value: 'DKK' },
        ], helpText: 'Select your preferred currency. Number formatting will automatically adapt to the selected currency\'s locale.' },
      { name: 'principal', label: 'Loan Amount', type: 'number', defaultValue: 1000000, min: 1000, max: 1000000000, step: 1000, unit: '₹' },
      { name: 'interestRate', label: 'Annual Interest Rate', type: 'number', defaultValue: 8.5, min: 0.1, max: 36, step: 0.1, unit: '%' },
      { name: 'tenureYears', label: 'Loan Tenure', type: 'number', defaultValue: 10, min: 1, max: 30, step: 1, unit: 'Years' }
    ],
    formula: 'EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)',
    formulaExplanation: 'Where EMI is the monthly installment, P is the principal loan amount, r is the monthly interest rate (annual rate ÷ 12 ÷ 100), and n is the total number of monthly payments (tenure in years × 12).',
    example: 'For a loan of 10,00,000 at 8.5% annual interest over 10 years (120 months), the monthly EMI is approximately 12,399, with total interest of 4,87,838 and total repayment of 14,87,838.',
    limitations: 'Calculations assume a fixed interest rate and monthly reducing balance. Processing fees, prepayment penalties, insurance, and floating rate revisions are not factored into the basic EMI formula. Currency selection affects number formatting only — no exchange rate conversion is performed.',
    relatedCalculatorSlugs: ['loan-calculator', 'mortgage-calculator', 'compound-interest-calculator', 'home-affordability-calculator', 'income-tax-calculator', 'retirement-calculator'],
    faqs: [
      {
        question: 'What is EMI and how does this calculator help?',
        answer: 'EMI (Equated Monthly Installment) is the fixed monthly payment you make toward a loan. Enter your loan amount, annual interest rate, and tenure in years to instantly see your monthly EMI, total interest payable, and total repayment amount.'
      },
      {
        question: 'What is the EMI formula?',
        answer: 'EMI = P × r × (1 + r)^n / ((1 + r)^n − 1), where P is the loan principal, r is the monthly interest rate (annual rate ÷ 12 ÷ 100), and n is the total number of monthly payments (tenure in years × 12).'
      },
      {
        question: 'How do interest rate and loan tenure affect my EMI?',
        answer: 'A higher interest rate increases your monthly EMI and total interest cost. Extending the tenure lowers the monthly EMI but raises the total interest paid over the life of the loan.'
      },
      {
        question: 'Are the EMI results accurate?',
        answer: 'Results follow the standard reducing-balance formula used by lenders. They exclude processing fees, insurance, prepayment charges, and floating-rate changes, so confirm the final figures with your lender.'
      },
      {
        question: 'Can I use this for home, car, or personal loans in any currency?',
        answer: 'Yes. It works for any fixed-installment loan (home, car, personal, education). Pick your currency from over 30 options; this only changes number formatting — it does not convert exchange rates.'
      }
    ],
    seoTitle: 'EMI Calculator – Calculate Monthly Loan Payments Online | Calci4U',
    seoDescription: 'Calculate your monthly EMI, total interest, and total repayment for home, car, or personal loans. Supports 30+ currencies. View amortization schedule and compare loan scenarios with our free online EMI calculator.',
    howItWorks: 'The EMI calculator uses the standard reducing balance formula used by banks worldwide. You provide three inputs: the loan amount (principal), the annual interest rate, and the loan tenure in years. The calculator converts the annual rate to a monthly rate, determines the total number of monthly payments, and applies the formula to compute your fixed monthly installment. It also breaks down the total interest and total repayment amount so you can compare different loan scenarios.',
    useCases: [
      'Compare home loan offers from different banks before applying',
      'Plan your monthly budget around a car loan or personal loan',
      'Evaluate the impact of prepayment by testing shorter tenures',
      'Estimate education loan repayments for study abroad planning',
      'Check affordability before committing to a two-wheeler or consumer durable loan'
    ]
  },
  {
    id: 'loan-calculator',
    slug: 'loan-calculator',
    title: 'Loan Calculator',
    shortDescription: 'Compute overall repayment costs, interest overhead, and repayment schedules for any personal or commercial loan.',
    fullDescription: 'Quickly analyze the full repayment cost of personal loans, auto loans, or student debt. Evaluate how small changes in interest rates affect your bottom line.',
    categoryId: 'finance',
    categoryName: 'Finance & Money Calculators',
    isPopular: true,
    inputs: [
      { name: 'principal', label: 'Borrowed Amount', type: 'number', defaultValue: 500000, min: 5000, max: 50000000, step: 5000, unit: '₹' },
      { name: 'interestRate', label: 'Annual Interest Rate', type: 'number', defaultValue: 9.5, min: 1, max: 30, step: 0.1, unit: '%' },
      { name: 'tenureYears', label: 'Repayment Period', type: 'number', defaultValue: 5, min: 1, max: 25, step: 1, unit: 'Years' }
    ],
    formula: 'Total Cost = (EMI × Tenure Months)',
    formulaExplanation: 'Standard reducing balance formula calculating periodic amortization of principal and interest accrual.',
    example: 'Borrowing ₹5,00,000 at 9.5% for 5 years yields an EMI of ₹10,501 and a total repayment obligation of ₹6,30,042.',
    limitations: 'Excludes one-time processing charges, document handling fees, and optional credit insurance premiums.',
    relatedCalculatorSlugs: ['emi-calculator', 'simple-interest-calculator', 'mortgage-calculator', 'profit-margin-calculator', 'roi-calculator'],
    faqs: [
      {
        question: 'What is the difference between flat interest and reducing balance rate?',
        answer: 'Flat rate calculates interest on the full original principal for the entire tenure, making it far more expensive. Reducing balance charges interest only on the remaining unpaid unpaid loan balance.'
      }
    ],
    seoTitle: 'Loan Calculator – Calculate Repayment & Interest Online | Calci4U',
    seoDescription: 'Compute total repayment costs, overall interest, and amortization schedules for personal, auto, or business loans. Evaluate how interest rate changes affect your bottom line with our free loan calculator.',
  },
  {
    id: 'compound-interest-calculator',
    slug: 'compound-interest-calculator',
    title: 'Compound Interest Calculator',
    shortDescription: 'Forecast wealth compounding with periodic contributions and custom compounding frequencies.',
    fullDescription: 'Discover the power of compounding. Calculate future asset values for fixed deposits, high-yield savings accounts, and dividend reinvestment schemes.',
    categoryId: 'finance',
    categoryName: 'Finance & Money Calculators',
    isPopular: true,
    isRecommended: true,
    inputs: [
      { name: 'principal', label: 'Initial Deposit', type: 'number', defaultValue: 50000, min: 1000, max: 100000000, step: 1000, unit: '₹' },
      { name: 'annualRate', label: 'Annual Interest Rate', type: 'number', defaultValue: 8, min: 0.5, max: 40, step: 0.25, unit: '%' },
      { name: 'years', label: 'Time Horizon', type: 'number', defaultValue: 5, min: 1, max: 50, step: 1, unit: 'Years' },
      {
        name: 'compoundsPerYear',
        label: 'Compounding Frequency',
        type: 'select',
        defaultValue: 12,
        options: [
          { label: 'Annually (1/yr)', value: 1 },
          { label: 'Semi-Annually (2/yr)', value: 2 },
          { label: 'Quarterly (4/yr)', value: 4 },
          { label: 'Monthly (12/yr)', value: 12 }
        ]
      }
    ],
    formula: 'A = P × (1 + r/n)^(n × t)',
    formulaExplanation: 'Where A is the future maturity balance, P is initial principal, r is annual decimal rate, n is compounding cycles per year, and t is years.',
    example: '₹50,000 invested at 8% compounded monthly for 5 years matures into ₹74,492, delivering ₹24,492 in compound interest.',
    limitations: 'Assumes the annual interest rate remains constant throughout the entire investment duration.',
    relatedCalculatorSlugs: ['simple-interest-calculator', 'investment-calculator', 'emi-calculator'],
    faqs: [
      {
        question: 'What is compound interest and how does this calculator help?',
        answer: 'Compound interest earns interest on both your principal and previously earned interest. Enter your deposit, annual rate, time horizon, and compounding frequency to see the future maturity value and total interest earned.'
      },
      {
        question: 'What is the compound interest formula?',
        answer: 'A = P × (1 + r/n)^(n × t), where A is the future balance, P is the initial principal, r is the annual rate (decimal), n is compounding cycles per year, and t is years.'
      },
      {
        question: 'Does more frequent compounding increase returns?',
        answer: 'Yes. Interest is added to your principal sooner, so interest itself earns interest in later periods. Monthly compounding generally yields more than annual compounding at the same nominal rate.'
      },
      {
        question: 'Are the results guaranteed?',
        answer: 'No. The calculator assumes a constant annual rate throughout the term. Real investment returns can vary, so treat the result as a planning estimate.'
      },
      {
        question: 'Which compounding frequency should I choose?',
        answer: 'Match the frequency your bank or investment product actually uses (annually, semi-annually, quarterly, or monthly). More frequent compounding typically produces slightly higher returns.'
      }
    ]
  },
  {
    id: 'simple-interest-calculator',
    slug: 'simple-interest-calculator',
    title: 'Simple Interest Calculator',
    shortDescription: 'Calculate non-compounding interest and maturity sum for bonds, personal loans, and promissory notes.',
    fullDescription: 'Compute linear interest straightforwardly. Perfect for peer-to-peer loans, short-term debt instruments, and basic fixed-rate promissory calculations.',
    categoryId: 'finance',
    categoryName: 'Finance & Money Calculators',
    isRecentlyAdded: true,
    inputs: [
      { name: 'principal', label: 'Principal Sum', type: 'number', defaultValue: 20000, min: 100, max: 10000000, step: 500, unit: '₹' },
      { name: 'rate', label: 'Annual Interest Rate', type: 'number', defaultValue: 6, min: 0.1, max: 50, step: 0.25, unit: '%' },
      { name: 'years', label: 'Duration', type: 'number', defaultValue: 3, min: 0.5, max: 30, step: 0.5, unit: 'Years' }
    ],
    formula: 'SI = (P × R × T) / 100',
    formulaExplanation: 'Where P is principal, R is annual percentage rate, and T is duration in years.',
    example: '₹20,000 at 6% simple interest for 3 years generates ₹3,600 interest, totalling ₹23,600.',
    limitations: 'Simple interest does not reinvest earned yields; hence, long-term returns will be lower than compound vehicles.',
    relatedCalculatorSlugs: ['compound-interest-calculator', 'loan-calculator'],
    faqs: [
      {
        question: 'What is simple interest and how does this calculator help?',
        answer: 'Simple interest is calculated only on the original principal, without compounding. Enter the principal sum, annual rate, and duration in years to get the interest and maturity amount.'
      },
      {
        question: 'What is the simple interest formula?',
        answer: 'SI = (P × R × T) / 100, where P is the principal, R is the annual percentage rate, and T is the duration in years.'
      },
      {
        question: 'When is simple interest used in real life?',
        answer: 'It is common for short-term personal loans, some auto loans, and certain government securities where interest does not compound.'
      },
      {
        question: 'How does simple interest differ from compound interest?',
        answer: 'Simple interest is earned only on the principal; compound interest is earned on principal plus accumulated interest, so compound returns grow faster over time.'
      },
      {
        question: 'Does the calculator reinvest earned interest?',
        answer: 'No. Simple interest does not reinvest yields, so long-term totals will be lower than a compounding product at the same rate.'
      }
    ],
    seoTitle: 'Compound Interest Calculator – Forecast Investment Growth | Calci4U',
    seoDescription: 'Forecast future investment value with compound interest. Calculate maturity returns for fixed deposits, savings accounts, and dividend reinvestment schemes with custom compounding frequencies.',
  },
  {
    id: 'mortgage-calculator',
    slug: 'mortgage-calculator',
    title: 'Mortgage Calculator',
    shortDescription: 'Calculate monthly home payments, down payment impact, and total loan amortization for property buyers.',
    fullDescription: 'Plan your real estate purchase with clarity. View the exact principal and interest split and understand how your down payment affects monthly affordability.',
    categoryId: 'finance',
    categoryName: 'Finance & Money Calculators',
    isRecommended: true,
    inputs: [
      { name: 'homePrice', label: 'Home Purchase Price', type: 'number', defaultValue: 5000000, min: 500000, max: 200000000, step: 50000, unit: '₹' },
      { name: 'downPayment', label: 'Down Payment', type: 'number', defaultValue: 1000000, min: 0, max: 100000000, step: 50000, unit: '₹' },
      { name: 'interestRate', label: 'Interest Rate', type: 'number', defaultValue: 7.5, min: 2, max: 20, step: 0.1, unit: '%' },
      { name: 'termYears', label: 'Loan Term', type: 'number', defaultValue: 20, min: 5, max: 30, step: 5, unit: 'Years' }
    ],
    formula: 'Monthly = P × [r(1+r)^n] / [(1+r)^n - 1]',
    formulaExplanation: 'P is net loan amount (Home Price minus Down Payment), r is monthly rate, and n is total monthly installments.',
    example: 'A ₹50,00,000 home with ₹10,00,000 down payment requires a ₹40,00,000 mortgage at 7.5% over 20 years, costing ₹32,224/month.',
    limitations: 'Local municipal property tax, HOA maintenance fees, and home insurance premiums vary by geographic jurisdiction.',
    relatedCalculatorSlugs: ['emi-calculator', 'loan-calculator'],
    faqs: [
      {
        question: 'What is a mortgage and how does this calculator help?',
        answer: 'A mortgage is a home loan repaid in monthly installments over a set term. Enter the home price, down payment, interest rate, and loan term to see your monthly payment and principal-interest split.'
      },
      {
        question: 'What is the mortgage formula?',
        answer: 'Monthly = P × [r(1+r)^n] / [(1+r)^n − 1], where P is the net loan amount (home price minus down payment), r is the monthly rate, and n is the total number of monthly installments.'
      },
      {
        question: 'How does the down payment affect my mortgage?',
        answer: 'A larger down payment reduces the amount you borrow, lowering your monthly payment and total interest paid. A 20% down payment is a common benchmark.'
      },
      {
        question: 'What costs are not included?',
        answer: 'The calculator covers principal and interest only. Property tax, HOA fees, home insurance, and maintenance vary by location and are not included.'
      },
      {
        question: 'Can I compare different loan terms?',
        answer: 'Yes. A shorter term raises monthly payments but cuts total interest; a longer term lowers monthly payments but increases total interest over the life of the loan.'
      }
    ],
    seoTitle: 'Mortgage Calculator – Home Payment & Amortization Schedule | Calci4U',
    seoDescription: 'Calculate monthly home payments, down payment impact, and total loan amortization. Plan your real estate purchase with clarity and understand affordability with our free online mortgage calculator.',
  },
  {
    id: 'salary-calculator',
    slug: 'salary-calculator',
    title: 'Salary Calculator',
    shortDescription: 'Convert gross annual CTC or salary into monthly take-home pay after tax and standard deductions.',
    fullDescription: 'Calculate your actual in-hand monthly salary from your gross annual package. Understand tax deductions and plan your lifestyle expenses accurately.',
    categoryId: 'finance',
    categoryName: 'Finance & Money Calculators',
    isRecentlyAdded: true,
    inputs: [
      { name: 'grossAnnual', label: 'Gross Annual Salary', type: 'number', defaultValue: 900000, min: 100000, max: 50000000, step: 25000, unit: '₹' },
      { name: 'taxRate', label: 'Estimated Tax Rate', type: 'number', defaultValue: 15, min: 0, max: 40, step: 1, unit: '%' }
    ],
    formula: 'Net Monthly = (Gross Annual - Taxes) / 12',
    formulaExplanation: 'Deducts applicable income tax bracket percentages and splits the remainder into 12 equal monthly disbursements.',
    example: 'A ₹9,00,000 gross package with an effective 15% tax deduction yields ₹7,65,000 annual net pay (~₹63,750 monthly take-home).',
    limitations: 'Does not account for custom voluntary provident fund contributions, specialized medical reimbursements, or local state cess.',
    relatedCalculatorSlugs: ['compound-interest-calculator', 'investment-calculator'],
    faqs: [
      {
        question: 'What is the difference between CTC and take-home salary?',
        answer: 'CTC (Cost to Company) is the total employer cost including benefits; take-home pay is the cash deposited in your bank account after taxes and deductions.'
      },
      {
        question: 'How is take-home salary calculated?',
        answer: 'Net Monthly = (Gross Annual − Taxes) ÷ 12. Enter your gross annual package and estimated tax rate to see your monthly take-home pay.'
      },
      {
        question: 'What taxes and deductions apply?',
        answer: 'The calculator applies your estimated tax rate to the gross annual salary. It does not include provident fund, medical reimbursements, insurance, or state cess unless you factor them into the tax rate.'
      },
      {
        question: 'Can I use this with a monthly salary?',
        answer: 'It takes a gross annual salary and returns a monthly net figure. If you only have a monthly figure, multiply it by 12 to get the annual gross first.'
      },
      {
        question: 'Is the result exact?',
        answer: 'No. It is an estimate based on the tax rate you provide. Actual take-home pay depends on your tax slab, exemptions, and local rules.'
      }
    ],
    seoDescription: 'Convert gross annual CTC or salary into monthly take-home pay after tax and standard deductions. Calculate your actual in-hand salary and plan lifestyle expenses accurately.'
  },
  {
    id: 'investment-calculator',
    slug: 'investment-calculator',
    title: 'Investment Calculator',
    shortDescription: 'Calculate expected returns on systematic investments (SIP) and recurring wealth portfolios.',
    fullDescription: 'Simulate the long-term compounding of regular monthly deposits into index funds, mutual funds, and equities. Visualise how disciplined investing builds financial freedom.',
    categoryId: 'finance',
    categoryName: 'Finance & Money Calculators',
    isPopular: true,
    inputs: [
      { name: 'monthlyDeposit', label: 'Monthly Investment', type: 'number', defaultValue: 5000, min: 500, max: 500000, step: 500, unit: '₹' },
      { name: 'annualRate', label: 'Expected Return Rate', type: 'number', defaultValue: 12, min: 1, max: 30, step: 0.5, unit: '%' },
      { name: 'years', label: 'Investment Duration', type: 'number', defaultValue: 10, min: 1, max: 40, step: 1, unit: 'Years' }
    ],
    formula: 'M = P × ({[1 + i]^n - 1} / i) × (1 + i)',
    formulaExplanation: 'Standard periodic annuity compounding formula for monthly investments.',
    example: 'Investing ₹5,000 per month for 10 years at 12% p.a. amounts to ₹6,00,000 deposited and yields ~₹11,61,695 total value.',
    limitations: 'Market investments fluctuate and do not offer guaranteed returns. Returns are projected for financial planning benchmarks.',
    relatedCalculatorSlugs: ['compound-interest-calculator', 'emi-calculator'],
    faqs: [
      {
        question: 'What is a SIP and how does this calculator help?',
        answer: 'A Systematic Investment Plan (SIP) lets you invest a fixed amount monthly in mutual funds. Enter your monthly deposit, expected return, and duration to see the projected maturity value and wealth gain.'
      },
      {
        question: 'What is the SIP formula?',
        answer: 'M = P × ([(1 + i)^n − 1] / i) × (1 + i), where P is the monthly deposit, i is the monthly expected return, and n is the number of monthly instalments.'
      },
      {
        question: 'Are SIP returns guaranteed?',
        answer: 'No. Returns depend on market performance and are not guaranteed. The calculator projects a figure based on the expected return you enter.'
      },
      {
        question: 'Why invest monthly rather than a lump sum?',
        answer: 'Monthly investing averages your purchase cost through market volatility (rupee cost averaging) and removes the need to time the market.'
      },
      {
        question: 'What does the calculator not include?',
        answer: 'It assumes a constant return and does not account for exit loads, expense ratios, inflation, or taxes on gains.'
      }
    ],
    seoDescription: 'Calculate expected returns on systematic investments (SIP) and recurring wealth portfolios. Simulate long-term compounding of monthly deposits into index funds and equities.'
  },

  // 2. Age & Date
  {
    id: 'age-calculator',
    slug: 'age-calculator',
    title: 'Age Calculator',
    shortDescription: 'Calculate exact chronological age in years, months, days, weeks, and hours from date of birth.',
    fullDescription: 'Find out your exact age down to the day. View total days lived, elapsed weeks, and an instant countdown to your next birthday milestone.',
    categoryId: 'age-date',
    categoryName: 'Age & Date Calculators',
    isPopular: true,
    isRecommended: true,
    inputs: [
      { name: 'birthDate', label: 'Date of Birth', type: 'date', defaultValue: '2000-01-01' }
    ],
    formula: 'Age = Target Date - Date of Birth (Calendar-Aware)',
    formulaExplanation: 'Accounts for leap years, varying 28/30/31 day months, and exact elapsed calendar time.',
    example: 'A person born on Jan 1, 2000 has lived over 9,000 days and 1,300 weeks.',
    limitations: 'Does not account for exact time-of-day birth certificates unless hours are specified.',
    relatedCalculatorSlugs: ['date-difference-calculator', 'age-difference-calculator', 'working-days-calculator'],
    faqs: [
      {
        question: 'How is my exact age calculated?',
        answer: 'Your age is the calendar-aware difference between today and your date of birth, expressed in years, months, days, weeks, and hours. Leap years and varying month lengths are accounted for.'
      },
      {
        question: 'Does the calculator account for leap years?',
        answer: 'Yes. Full calendar precision includes February 29 leap-day shifts across all Gregorian cycles.'
      },
      {
        question: 'Can I find my age on a future or past date?',
        answer: 'The calculator uses today\'s date by default and shows your age as of now. For a specific date, use the Date Difference Calculator between your birth date and that date.'
      },
      {
        question: 'What units of age are shown?',
        answer: 'Age is shown in years, months, and days, plus total weeks, days, and hours lived since your date of birth.'
      },
      {
        question: 'Is my date of birth stored or shared?',
        answer: 'No. The calculation runs in your browser; nothing is uploaded or saved.'
      }
    ],
    seoDescription: 'Calculate exact chronological age in years, months, days, weeks, and hours from date of birth. View total days lived, elapsed weeks, and countdown to your next birthday milestone.'
  },
  {
    id: 'date-difference-calculator',
    slug: 'date-difference-calculator',
    title: 'Date Difference Calculator',
    shortDescription: 'Compute the exact number of days, weeks, and months between any two selected calendar dates.',
    fullDescription: 'Measure the exact time span between project milestones, anniversaries, contract effective dates, or upcoming travel journeys.',
    categoryId: 'age-date',
    categoryName: 'Age & Date Calculators',
    isPopular: true,
    inputs: [
      { name: 'startDate', label: 'Start Date', type: 'date', defaultValue: '2025-01-01' },
      { name: 'endDate', label: 'End Date', type: 'date', defaultValue: '2025-12-31' }
    ],
    formula: 'Δ Days = |End Date - Start Date| (in Milliseconds / 86,400,000)',
    formulaExplanation: 'Calculates absolute chronological elapsed time between start and end date objects.',
    example: 'Between Jan 1, 2025 and Dec 31, 2025 there are exactly 364 days (52 weeks).',
    limitations: 'Calculations are based on standard UTC midnight timestamps.',
    relatedCalculatorSlugs: ['age-difference-calculator', 'working-days-calculator', 'age-calculator', 'time-calculator'],
    faqs: [
      {
        question: 'How is the date difference calculated?',
        answer: 'It finds the absolute chronological span between your start and end dates, shown in days, weeks, and months. Calculations use standard UTC midnight timestamps.'
      },
      {
        question: 'Can I calculate intervals for past dates?',
        answer: 'Yes. The engine computes the absolute span regardless of whether the dates are in the past or future.'
      },
      {
        question: 'Can I see the difference in weeks or months?',
        answer: 'Yes. Along with total days, the result shows the equivalent in weeks and an approximate month count.'
      },
      {
        question: 'Does it count the end date itself?',
        answer: 'No. It measures the elapsed time between the two dates, so consecutive dates differ by one day.'
      },
      {
        question: 'Are time zones a factor?',
        answer: 'Calculations are based on standard UTC midnight timestamps, so local time-of-day is not included.'
      }
    ],
    seoTitle: 'Date Difference Calculator – Days Between Dates | Calci4U',
    seoDescription: 'Compute the exact number of days, weeks, and months between any two calendar dates. Measure project milestones, anniversaries, or travel journey durations instantly.',
  },
  {
    id: 'working-days-calculator',
    slug: 'working-days-calculator',
    title: 'Working Days Calculator',
    shortDescription: 'Calculate business working days between two dates, automatically excluding Saturdays and Sundays.',
    fullDescription: 'Plan sprints, project deadlines, and notice periods accurately by calculating true working days without weekend interruptions.',
    categoryId: 'age-date',
    categoryName: 'Age & Date Calculators',
    isRecentlyAdded: true,
    inputs: [
      { name: 'startDate', label: 'Start Date', type: 'date', defaultValue: '2025-01-01' },
      { name: 'endDate', label: 'End Date', type: 'date', defaultValue: '2025-01-31' }
    ],
    formula: 'Working Days = Total Days - (Saturday Count + Sunday Count)',
    formulaExplanation: 'Iterates through the chronological range identifying Monday-Friday business days.',
    example: 'In January 2025, there are 23 business working days and 8 weekend days out of 31 calendar days.',
    limitations: 'Regional public holidays vary by nation/state and must be deducted manually from the business day total.',
    relatedCalculatorSlugs: ['date-difference-calculator', 'age-calculator', 'time-calculator', 'hours-calculator'],
    faqs: [
      {
        question: 'How are working days calculated?',
        answer: 'Working days = total calendar days minus Saturdays and Sundays. The calculator iterates through the date range and counts Monday through Friday business days.'
      },
      {
        question: 'Does it include national or bank holidays?',
        answer: 'No. It removes regular weekends only. Public holidays vary by country and state, so deduct them manually from the total.'
      },
      {
        question: 'Can I use this for project deadlines?',
        answer: 'Yes. It helps plan sprints, notice periods, and project timelines based on true business days without weekend interruptions.'
      },
      {
        question: 'Does the order of start and end date matter?',
        answer: 'No. It computes the span regardless of which date is entered first.'
      },
      {
        question: 'Is the result inclusive of both dates?',
        answer: 'It counts elapsed business days between the dates; adjust manually if you need both endpoints counted.'
      }
    ],
    seoTitle: 'Working Days Calculator – Business Days Between Dates | Calci4U',
    seoDescription: 'Calculate business working days between two dates, automatically excluding Saturdays and Sundays. Plan sprints, project deadlines, and notice periods accurately.',
  },

  // 3. Health & Fitness
  {
    id: 'bmi-calculator',
    slug: 'bmi-calculator',
    title: 'BMI Calculator',
    shortDescription: 'Calculate Body Mass Index (BMI), health classification, and optimal target weight ranges.',
    fullDescription: 'Check if you are at a healthy weight. Uses standard World Health Organization (WHO) benchmarks for underweight, normal, overweight, and obesity classifications.',
    categoryId: 'health-fitness',
    categoryName: 'Health & Fitness Calculators',
    isPopular: true,
    isRecommended: true,
    inputs: [
      { name: 'weight', label: 'Weight', type: 'number', defaultValue: 70, min: 20, max: 250, step: 0.5, unit: 'kg' },
      { name: 'height', label: 'Height', type: 'number', defaultValue: 175, min: 50, max: 250, step: 1, unit: 'cm' }
    ],
    formula: 'BMI = weight (kg) / [height (m)]²',
    formulaExplanation: 'Body weight in kilograms divided by the square of body height measured in meters.',
    example: 'A person weighting 70 kg at 175 cm (1.75 m) has a BMI of 22.9, falling into the healthy normal range.',
    limitations: 'BMI does not differentiate between body fat and lean muscle mass. Highly muscular athletes may be categorized as overweight despite low body fat.',
    relatedCalculatorSlugs: ['bmr-calculator', 'calorie-calculator', 'ideal-weight-calculator'],
    faqs: [
      {
        question: 'What is BMI and how is it calculated?',
        answer: 'BMI (Body Mass Index) = weight in kilograms divided by height in meters squared. Enter your weight and height to get your BMI value and WHO classification.'
      },
      {
        question: 'What are the WHO BMI categories?',
        answer: 'Underweight: below 18.5 | Normal weight: 18.5–24.9 | Overweight: 25–29.9 | Obesity: 30 or greater.'
      },
      {
        question: 'Is BMI accurate for everyone?',
        answer: 'BMI does not distinguish between body fat and muscle. Highly muscular athletes may be classed as overweight despite low body fat, so use it as a general guide only.'
      },
      {
        question: 'Is BMI suitable for children and teens?',
        answer: 'No. For ages 2–19, BMI-for-age percentiles should be used instead of the adult cutoff values shown here.'
      },
      {
        question: 'What units does the calculator use?',
        answer: 'Enter weight in kilograms (kg) and height in centimeters (cm); the calculator converts height to meters for the BMI formula.'
      }
    ],
    seoTitle: 'BMI Calculator – Body Mass Index & Health Classification | Calci4U',
    seoDescription: 'Calculate Body Mass Index (BMI) using WHO benchmarks. Check if you are at a healthy weight and view your health classification with our free online BMI calculator.',
  },
  {
    id: 'bmr-calculator',
    slug: 'bmr-calculator',
    title: 'BMR Calculator',
    shortDescription: 'Calculate your Basal Metabolic Rate — the calories your body burns at total rest.',
    fullDescription: 'Find your baseline metabolic rate using the clinical Mifflin-St Jeor equation. Understanding your BMR is the first step in setting sustainable weight loss or muscle building diets.',
    categoryId: 'health-fitness',
    categoryName: 'Health & Fitness Calculators',
    isPopular: true,
    inputs: [
      { name: 'weight', label: 'Weight', type: 'number', defaultValue: 70, min: 30, max: 250, step: 0.5, unit: 'kg' },
      { name: 'height', label: 'Height', type: 'number', defaultValue: 175, min: 100, max: 250, step: 1, unit: 'cm' },
      { name: 'age', label: 'Age', type: 'number', defaultValue: 25, min: 10, max: 100, step: 1, unit: 'Years' },
      {
        name: 'gender',
        label: 'Biological Sex',
        type: 'select',
        defaultValue: 'male',
        options: [
          { label: 'Male', value: 'male' },
          { label: 'Female', value: 'female' }
        ]
      }
    ],
    formula: 'BMR = 10 × weight (kg) + 6.25 × height (cm) - 5 × age (y) + s (+5 for men, -161 for women)',
    formulaExplanation: 'The Mifflin-St Jeor equation is considered the clinical gold standard for predicting resting metabolic energy consumption.',
    example: 'A 25-year-old male weighting 70 kg at 175 cm burns ~1,674 calories daily purely keeping vital organs functioning at rest.',
    limitations: 'Extreme thyroid imbalances or extreme muscle percentages can shift actual metabolic rate by 10-15%.',
    relatedCalculatorSlugs: ['calorie-calculator', 'bmi-calculator', 'ideal-weight-calculator'],
    faqs: [
      {
        question: 'What is BMR and which formula is used?',
        answer: 'BMR (Basal Metabolic Rate) is the calories your body burns at complete rest. This calculator uses the Mifflin-St Jeor equation based on weight, height, age, and sex.'
      },
      {
        question: 'Can I eat below my BMR to lose weight faster?',
        answer: 'Eating below your BMR for extended periods is generally discouraged, as it can slow metabolic function and cause muscle loss.'
      },
      {
        question: 'Does BMR differ between men and women?',
        answer: 'Yes. The formula includes a sex adjustment (+5 for men, −161 for women), so results differ even at the same weight, height, and age.'
      },
      {
        question: 'Is BMR the same as total daily calories burned?',
        answer: 'No. BMR is only resting calorie burn. Your total daily burn (TDEE) also includes activity, digestion, and movement.'
      },
      {
        question: 'Are the results clinically exact?',
        answer: 'No. BMR is an estimate; thyroid conditions, muscle mass, and other factors can shift actual metabolic rate.'
      }
    ],
    seoTitle: 'BMR Calculator – Basal Metabolic Rate & Daily Calories | Calci4U',
    seoDescription: 'Calculate your Basal Metabolic Rate (BMR) using the Mifflin-St Jeor equation. Determine your daily calorie needs at rest for diet planning with our free online BMR calculator.',
  },
  {
    id: 'calorie-calculator',
    slug: 'calorie-calculator',
    title: 'Calorie Calculator',
    shortDescription: 'Determine your Total Daily Energy Expenditure (TDEE) and caloric targets for weight loss or gain.',
    fullDescription: 'Calculate how many calories you need each day to maintain, lose, or gain weight. Tailored to your baseline metabolism and physical activity level.',
    categoryId: 'health-fitness',
    categoryName: 'Health & Fitness Calculators',
    isRecommended: true,
    inputs: [
      { name: 'weight', label: 'Weight', type: 'number', defaultValue: 70, min: 30, max: 250, step: 0.5, unit: 'kg' },
      { name: 'height', label: 'Height', type: 'number', defaultValue: 175, min: 100, max: 250, step: 1, unit: 'cm' },
      { name: 'age', label: 'Age', type: 'number', defaultValue: 25, min: 10, max: 100, step: 1, unit: 'Years' },
      {
        name: 'gender',
        label: 'Biological Sex',
        type: 'select',
        defaultValue: 'male',
        options: [
          { label: 'Male', value: 'male' },
          { label: 'Female', value: 'female' }
        ]
      },
      {
        name: 'activityMultiplier',
        label: 'Activity Level',
        type: 'select',
        defaultValue: 1.375,
        options: [
          { label: 'Sedentary (desk job, little exercise)', value: 1.2 },
          { label: 'Light (exercise 1-3 times/week)', value: 1.375 },
          { label: 'Moderate (exercise 4-5 times/week)', value: 1.55 },
          { label: 'Active (intense exercise 6-7 times/week)', value: 1.725 }
        ]
      }
    ],
    formula: 'TDEE = BMR × Activity Multiplier',
    formulaExplanation: 'Computes BMR and scales it by physical movement demands to determine daily energy equilibrium.',
    example: 'A lightly active 70 kg male requires ~2,301 calories for maintenance, and ~1,801 calories for 0.5 kg weekly fat loss.',
    limitations: 'Calorie tracking in foods has natural 5-10% label variances. Monitor scale progress over 2-3 weeks to fine-tune.',
    relatedCalculatorSlugs: ['bmr-calculator', 'bmi-calculator', 'water-intake-calculator'],
    faqs: [
      {
        question: 'What is TDEE and how is it calculated?',
        answer: 'TDEE (Total Daily Energy Expenditure) = BMR × Activity Multiplier. It estimates the calories you burn each day including your activity level.'
      },
      {
        question: 'What calorie deficit is safe for fat loss?',
        answer: 'A deficit of 300–500 calories below your maintenance TDEE supports steady, sustainable fat loss without excessive fatigue.'
      },
      {
        question: 'Does activity level change the result?',
        answer: 'Yes. A higher activity multiplier increases your TDEE, meaning you need more calories to maintain your current weight.'
      },
      {
        question: 'Are food calorie labels exact?',
        answer: 'No. Labels can have natural 5–10% variance. Track your weight over 2–3 weeks and adjust your intake based on real progress.'
      },
      {
        question: 'Can I use this to gain weight?',
        answer: 'Yes. Eat above your TDEE to create a surplus; combine it with strength training to favor muscle gain over fat.'
      }
    ],
    seoTitle: 'Calorie Calculator – TDEE & Daily Energy Expenditure | Calci4U',
    seoDescription: 'Determine your Total Daily Energy Expenditure (TDEE) and caloric targets for weight loss or gain. Tailored to your baseline metabolism and physical activity level with our free online calorie calculator.',
  },
  {
    id: 'ideal-weight-calculator',
    slug: 'ideal-weight-calculator',
    title: 'Ideal Weight Calculator',
    shortDescription: 'Calculate clinical ideal body weight (IBW) based on height and biological sex.',
    fullDescription: 'Uses the medical Devine formula to estimate healthy target weight windows based on skeletal height proportions.',
    categoryId: 'health-fitness',
    categoryName: 'Health & Fitness Calculators',
    inputs: [
      { name: 'height', label: 'Height', type: 'number', defaultValue: 175, min: 120, max: 220, step: 1, unit: 'cm' },
      {
        name: 'gender',
        label: 'Biological Sex',
        type: 'select',
        defaultValue: 'male',
        options: [
          { label: 'Male', value: 'male' },
          { label: 'Female', value: 'female' }
        ]
      }
    ],
    formula: 'Men: 50 kg + 2.3 kg per inch over 5 ft | Women: 45.5 kg + 2.3 kg per inch over 5 ft',
    formulaExplanation: 'Dr. B.J. Devine developed this equation in 1974 for standard medical dosage calibration.',
    example: 'For a 175 cm male (~5 ft 9 in), the Devine ideal body weight is 70.4 kg.',
    limitations: 'Ideal weight equations provide population averages and do not factor bone frame thickness or muscularity.',
    relatedCalculatorSlugs: ['bmi-calculator', 'bmr-calculator'],
    faqs: [
      {
        question: 'What is ideal body weight and which formula is used?',
        answer: 'Ideal Body Weight (IBW) is a clinical estimate of a healthy target weight based on height and sex. This calculator uses the Devine formula.'
      },
      {
        question: 'Why does ideal weight differ between men and women?',
        answer: 'Men generally have higher bone density and greater skeletal muscle mass on average, so the Devine formula gives a higher IBW for men at the same height.'
      },
      {
        question: 'Is ideal body weight a strict target?',
        answer: 'No. It is a population average and does not account for frame size, muscularity, or body composition. Treat it as a reference, not a rule.'
      },
      {
        question: 'What units are used?',
        answer: 'Enter height in centimeters (cm); the result is returned in kilograms (kg).'
      },
      {
        question: 'Should athletes use this calculator?',
        answer: 'Not reliably. Muscular athletes may exceed the ideal weight while having low body fat, so BMI or body-fat measures may be more useful.'
      }
    ],
    seoDescription: 'Calculate clinical ideal body weight (IBW) based on height and biological sex using the Devine formula. Estimate healthy target weight windows based on skeletal height proportions.'
  },
  {
    id: 'water-intake-calculator',
    slug: 'water-intake-calculator',
    title: 'Water Intake Calculator',
    shortDescription: 'Determine recommended daily hydration based on body weight and exercise activity.',
    fullDescription: 'Ensure proper cellular hydration, athletic performance, and cognitive focus by calculating your exact daily fluid intake needs.',
    categoryId: 'health-fitness',
    categoryName: 'Health & Fitness Calculators',
    isRecentlyAdded: true,
    inputs: [
      { name: 'weight', label: 'Body Weight', type: 'number', defaultValue: 68, min: 30, max: 200, step: 1, unit: 'kg' },
      { name: 'exerciseMinutes', label: 'Daily Exercise', type: 'number', defaultValue: 45, min: 0, max: 240, step: 15, unit: 'Minutes' }
    ],
    formula: 'Water (L) = (Weight × 0.035) + (Exercise Minutes / 30 × 0.35)',
    formulaExplanation: 'Baseline of 35 ml per kg of weight plus 350 ml replacement for each 30 minutes of vigorous workout.',
    example: 'A 68 kg individual working out 45 minutes daily should aim for roughly 2.9 Liters (~12 glasses) of water.',
    limitations: 'High ambient heat or humidity substantially elevates sweat rates, requiring extra fluid replenishment.',
    relatedCalculatorSlugs: ['calorie-calculator', 'bmi-calculator'],
    faqs: [
      {
        question: 'How is daily water intake calculated?',
        answer: 'Water (L) = (Weight × 0.035) + (Exercise Minutes ÷ 30 × 0.35). It uses a baseline of 35 ml per kg plus 350 ml for every 30 minutes of vigorous exercise.'
      },
      {
        question: 'Does tea or coffee count toward hydration?',
        answer: 'Yes, moderate coffee and herbal teas contribute toward daily fluid intake, though plain water remains the best choice.'
      },
      {
        question: 'Does exercise change my water needs?',
        answer: 'Yes. Vigorous exercise increases sweat loss, so the calculator adds 350 ml of water for every 30 minutes of workout.'
      },
      {
        question: 'Do heat and humidity affect needs?',
        answer: 'Yes. Hot or humid conditions raise sweat rates, so you may need extra fluid beyond the calculator\'s estimate.'
      },
      {
        question: 'Is the result a medical recommendation?',
        answer: 'No. It is a general guideline; individual hydration needs vary with health, diet, and climate.'
      }
    ],
    seoDescription: 'Determine recommended daily hydration based on body weight and exercise activity. Ensure proper cellular hydration, athletic performance, and cognitive focus with exact daily fluid intake needs.'
  },

  // 4. Mathematics
  {
    id: 'percentage-calculator',
    slug: 'percentage-calculator',
    title: 'Percentage Calculator',
    shortDescription: 'Calculate percentages, fractions, percentage differences, and proportional amounts in seconds.',
    fullDescription: 'A versatile math calculator solving "What is X% of Y?", "X is what percent of Y?", and percentage increase or decrease.',
    categoryId: 'mathematics',
    categoryName: 'Mathematics Calculators',
    isPopular: true,
    isRecommended: true,
    inputs: [
      { name: 'value', label: 'Part Value (X)', type: 'number', defaultValue: 25, min: -10000000, max: 10000000, step: 0.1 },
      { name: 'total', label: 'Total Value (Y)', type: 'number', defaultValue: 200, min: 0.0001, max: 10000000, step: 0.1 }
    ],
    formula: 'Percentage = (Part / Total) × 100',
    formulaExplanation: 'Divides the comparative portion by the whole reference baseline and scales by one hundred.',
    example: '25 out of 200 equals (25 / 200) × 100 = 12.5%.',
    limitations: 'Total value denominator cannot be equal to zero.',
    relatedCalculatorSlugs: ['average-calculator', 'ratio-calculator', 'discount-calculator', 'percentage-of-a-number-calculator', 'percent-change-calculator'],
    faqs: [
      {
        question: 'How do I calculate a percentage of a number?',
        answer: 'Percentage = (Part ÷ Total) × 100. For example, 25 out of 200 is (25 ÷ 200) × 100 = 12.5%.'
      },
      {
        question: 'How do I calculate percentage increase or decrease?',
        answer: 'Percentage Change = ((New Value − Original Value) ÷ Original Value) × 100. A positive result is an increase; a negative result is a decrease.'
      },
      {
        question: 'Can I find what percent one number is of another?',
        answer: 'Yes. Divide the smaller number by the total and multiply by 100 to express it as a percentage of the whole.'
      },
      {
        question: 'Can the total value be zero?',
        answer: 'No. The total is the divisor, so it cannot be zero — division by zero is undefined.'
      },
      {
        question: 'Can I use negative values?',
        answer: 'Yes. The calculator supports negative values, which is useful for tracking losses or declines.'
      }
    ],
    seoTitle: 'Percentage Calculator – Calculate Percentages, Fractions & Percentage Change | Calci4U',
    seoDescription: 'Calculate percentages, fractions, percentage differences, and proportional amounts in seconds. A versatile math calculator for "what is X% of Y", "X is what percent of Y", and percentage change.',
  },
  {
    id: 'average-calculator',
    slug: 'average-calculator',
    title: 'Average Calculator',
    shortDescription: 'Calculate the average (mean) of any set of numbers with the sum, count, median and range shown step by step.',
    fullDescription: 'Enter a list of numbers separated by commas or spaces to instantly get the arithmetic mean (average). This average calculator also shows the total sum, the count of values, the median, and the minimum and maximum — with the full sum ÷ count working.',
    categoryId: 'mathematics',
    categoryName: 'Mathematics Calculators',
    inputs: [
      { name: 'numbers', label: 'Number Set (comma or space separated)', type: 'text', defaultValue: '10, 20, 30, 40, 50', helpText: 'Enter numbers like 14, 28, 42, 56' }
    ],
    formula: 'Average (Mean) = Sum of all values ÷ Count of values',
    formulaExplanation: 'Add every number in the set to get the sum, count how many numbers there are, then divide the sum by the count. The result is the arithmetic mean.',
    example: 'For the set 10, 20, 30, 40, 50: the sum is 150 and the count is 5, so the average is 150 ÷ 5 = 30. The median (middle value) is also 30.',
    limitations: 'Extreme outliers can pull the mean away from the typical value; review the median for skewed data. Non-numeric entries are ignored.',
    seoTitle: 'Average Calculator – Calculate the Mean of Numbers | Calci4U',
    seoDescription: 'Calculate the average (mean) of any numbers instantly. See the sum, count, median and range with the full sum ÷ count step-by-step working.',
    relatedCalculatorSlugs: ['statistics-calculator', 'percentage-calculator', 'ratio-calculator'],
    howItWorks: 'The average calculator adds all your numbers together to get the sum, counts how many values you entered, and divides the sum by the count. It also reports the median and range so you can judge whether the mean is representative.',
    useCases: ['Averaging test, quiz or assignment scores', 'Finding the mean of monthly expenses or measurements', 'Computing an overall rating from multiple reviews', 'Quick sanity checks on a data set before deeper statistics'],
    faqs: [
      {
        question: 'What is the difference between mean and median?',
        answer: 'Mean is the arithmetic average of all numbers, while median is the exact middle number when values are sorted.'
      },
      {
        question: 'How do you calculate the average of numbers?',
        answer: 'Add all the numbers together, count how many there are, and divide the sum by the count. For 10, 20 and 30, the average is (10 + 20 + 30) ÷ 3 = 20.'
      },
      {
        question: 'How do I average more than two numbers?',
        answer: 'Enter every value separated by commas or spaces. The calculator sums them all and divides by the total count, however many numbers there are.'
      },
      {
        question: 'Should I use the average calculator or the statistics calculator?',
        answer: 'Use the average calculator for mean, median and range. Use the statistics calculator when you also need variance, standard deviation and quartiles.'
      },
      {
        question: 'Do outliers affect the average?',
        answer: 'Yes. Extreme values can pull the mean away from the typical value; in that case, check the median for a more representative figure.'
      }
    ]
  },
  {
    id: 'ratio-calculator',
    slug: 'ratio-calculator',
    title: 'Ratio Calculator',
    shortDescription: 'Simplify, compare, scale and convert ratios with exact step-by-step working.',
    fullDescription: 'A free ratio calculator for students and everyday use. Simplify two-, three- and four-part ratios, solve A:B = C:D for a missing value, generate equivalent ratios, compare proportions, convert ratios to percentages or fractions, and divide any amount in a ratio. Every result includes the formula and clear working.',
    categoryId: 'mathematics',
    categoryName: 'Mathematics Calculators',
    inputs: [
      { name: 'partA', label: 'Value A', type: 'number', defaultValue: 24 },
      { name: 'partB', label: 'Value B', type: 'number', defaultValue: 36 }
    ],
    formula: 'Simplify: A ÷ GCD(A,B) : B ÷ GCD(A,B) | Proportion: A × D = B × C',
    formulaExplanation: 'Ratios are simplified by dividing every term by their greatest common divisor. Proportions are solved with cross-multiplication, and percentage shares use each part divided by the sum of all parts. Calculations use exact rational arithmetic so decimals do not drift.',
    example: '24 : 36 simplifies to 2 : 3 (GCD 12). In a proportion, 3 : 4 = 600 : 800. Dividing 10,000 in the ratio 3 : 2 gives 6,000 and 4,000.',
    limitations: 'A zero second term is valid as a ratio but has no decimal value. Percentage shares and divided amounts require non-negative parts with at least one positive part. Negative terms are supported algebraically. Inputs are limited to 26 significant digits and exponents up to 10^18.',
    seoTitle: 'Ratio Calculator – Simplify & Solve Ratios | Calci4U',
    seoDescription: 'Free online ratio calculator with steps: simplify ratios, find missing values, generate equivalents, convert to percentages and divide amounts.',
    relatedCalculatorSlugs: ['percentage-calculator', 'fraction-calculator', 'lcm-gcd-calculator', 'split-bill-calculator'],
    howItWorks: 'Choose a mode, enter your numbers and the calculator converts each value to an exact rational number. It simplifies with the greatest common divisor, solves proportions with cross-multiplication, and shows every step. Decimals and large numbers stay precise.',
    useCases: ['Reduce classroom, recipe or survey counts to simplest ratios', 'Find a missing value in A:B = C:D', 'Scale a drawing, map or mixture up and down', 'Convert a ratio into percentage shares or fractions', 'Split money, materials or work in a given ratio'],
    faqs: [
      {
        question: 'What is a ratio calculator?',
        answer: 'A ratio calculator compares quantities and performs tasks such as simplifying ratios, finding missing values, generating equivalents, and dividing amounts. Calci4U shows the formula and steps for each result.'
      },
      {
        question: 'How do you simplify a ratio?',
        answer: 'Find the greatest common divisor (GCD) of the terms and divide each term by it. For example, GCD(24, 36) = 12, so 24 : 36 simplifies to 2 : 3.'
      },
      {
        question: 'How do I find a missing ratio value?',
        answer: 'Write the proportion A : B = C : D and cross-multiply: A × D = B × C. For 3 : 4 = 600 : D, D = (4 × 600) ÷ 3 = 800.'
      },
      {
        question: 'How do I divide an amount in a ratio?',
        answer: 'Add the ratio parts, divide the amount by that sum to find one part, then multiply by each term. Dividing 10,000 in a 3 : 2 ratio gives 6,000 and 4,000.'
      },
      {
        question: 'Can a ratio have three or more numbers?',
        answer: 'Yes. A three-number ratio such as 12 : 18 : 30 simplifies to 2 : 3 : 5, and the same idea applies to four or more terms.'
      }
    ]
  },
  {
    id: 'square-root-calculator',
    slug: 'square-root-calculator',
    title: 'Square Root Calculator',
    shortDescription: 'Calculate the principal square root and square value of any non-negative number.',
    fullDescription: 'Find precise roots with decimal precision and view the inverse squared power instantly.',
    categoryId: 'mathematics',
    categoryName: 'Mathematics Calculators',
    inputs: [
      { name: 'number', label: 'Input Number (x)', type: 'number', defaultValue: 144, min: 0, max: 100000000, step: 1 }
    ],
    formula: 'y = √x such that y² = x',
    formulaExplanation: 'Computes the positive real root y where multiplying y by itself produces x.',
    example: 'The square root of 144 is 12 (since 12 × 12 = 144).',
    limitations: 'Real square roots are defined only for non-negative numbers (x ≥ 0).',
    relatedCalculatorSlugs: ['percentage-calculator'],
    faqs: [
      {
        question: 'What is a square root and how is it calculated?',
        answer: 'The square root of a number x is a value y such that y × y = x. Enter any non-negative number to get its principal (positive) square root and its square.'
      },
      {
        question: 'What is a perfect square?',
        answer: 'A perfect square is an integer whose square root is a whole number, such as 9, 16, 25, 49, 100, or 144.'
      },
      {
        question: 'Can I find the square root of a negative number?',
        answer: 'No. Real square roots are defined only for non-negative numbers (x ≥ 0); negative inputs are not valid here.'
      },
      {
        question: 'Does the calculator show the squared value too?',
        answer: 'Yes. Along with the root, it displays the inverse squared power so you can verify the result.'
      },
      {
        question: 'Are the results exact?',
        answer: 'Perfect squares give whole-number roots; other numbers return a decimal approximation rounded for display.'
      }
    ],
    seoDescription: 'Calculate the principal square root and square value of any non-negative number. Find precise roots with decimal precision and view the inverse squared power instantly.'
  },

  // 5. Business
  {
    id: 'profit-margin-calculator',
    slug: 'profit-margin-calculator',
    title: 'Profit Margin Calculator',
    shortDescription: 'Calculate gross profit margin percentage and markup on cost for product pricing.',
    fullDescription: 'Ensure healthy business profitability. Understand the vital difference between margin on sales revenue and markup on cost of goods sold (COGS).',
    categoryId: 'business',
    categoryName: 'Business Calculators',
    isPopular: true,
    isRecommended: true,
    inputs: [
      { name: 'cost', label: 'Cost of Goods (COGS)', type: 'number', defaultValue: 60, min: 0.1, max: 10000000, step: 1, unit: '₹' },
      { name: 'revenue', label: 'Selling Price (Revenue)', type: 'number', defaultValue: 100, min: 0.1, max: 10000000, step: 1, unit: '₹' }
    ],
    formula: 'Margin % = [(Revenue - Cost) / Revenue] × 100 | Markup % = [(Revenue - Cost) / Cost] × 100',
    formulaExplanation: 'Margin expresses profit as a percentage of top-line revenue; Markup expresses profit as a percentage of initial cost.',
    example: 'Buying for ₹60 and selling for ₹100 yields ₹40 profit = 40% Profit Margin and 66.67% Markup on cost.',
    limitations: 'Measures gross profit margin. Overhead expenses like marketing, rent, and salaries are required to compute net margin.',
    relatedCalculatorSlugs: ['gst-calculator', 'roi-calculator', 'break-even-calculator'],
    faqs: [
      {
        question: 'What is profit margin and how is it calculated?',
        answer: 'Profit margin expresses profit as a percentage of selling price (revenue). Margin % = [(Revenue − Cost) ÷ Revenue] × 100.'
      },
      {
        question: 'What is the difference between margin and markup?',
        answer: 'Margin is profit divided by selling price; markup is profit divided by cost. Because markup divides by the smaller number, it is always a higher percentage than margin for the same deal.'
      },
      {
        question: 'What does the calculator not include?',
        answer: 'It measures gross profit margin only. Overheads such as marketing, rent, salaries, and tax are needed to work out net margin.'
      },
      {
        question: 'Can I use any currency?',
        answer: 'Yes. Enter cost and selling price in the same currency; the percentages are currency-independent.'
      },
      {
        question: 'What if my selling price is lower than cost?',
        answer: 'You get a negative margin, meaning a loss on that sale rather than a profit.'
      }
    ],
    seoTitle: 'Profit Margin Calculator – Gross Profit & Markup | Calci4U',
    seoDescription: 'Calculate gross profit margin percentage and markup on cost for product pricing. Understand the vital difference between margin on sales revenue and markup on cost of goods sold (COGS).',
  },
  {
    id: 'gst-calculator',
    slug: 'gst-calculator',
    title: 'GST Calculator',
    shortDescription: 'Calculate Goods and Services Tax (GST) addition or extraction with standard tax slabs.',
    fullDescription: 'Easily calculate inclusive or exclusive GST amounts. Perfect for freelancers, retail invoice generation, and tax filing.',
    categoryId: 'business',
    categoryName: 'Business Calculators',
    isPopular: true,
    inputs: [
      { name: 'amount', label: 'Base or Total Amount', type: 'number', defaultValue: 1000, min: 1, max: 100000000, step: 10, unit: '₹' },
      {
        name: 'rate',
        label: 'GST Slab Rate',
        type: 'select',
        defaultValue: 18,
        options: [
          { label: '5% (Essential goods)', value: 5 },
          { label: '12% (Standard goods)', value: 12 },
          { label: '18% (Standard services & IT)', value: 18 },
          { label: '28% (Luxury goods)', value: 28 }
        ]
      },
      {
        name: 'mode',
        label: 'Calculation Mode',
        type: 'select',
        defaultValue: 'add',
        options: [
          { label: 'Add GST (Exclusive to Inclusive)', value: 'add' },
          { label: 'Remove GST (Inclusive to Pre-Tax Base)', value: 'remove' }
        ]
      }
    ],
    formula: 'Add: Tax = Amt × Rate / 100 | Remove: Base = Amt / (1 + Rate / 100)',
    formulaExplanation: 'Mathematical tax addition or fractional backward deduction.',
    example: 'Adding 18% GST to ₹1,000 gives ₹180 tax, totaling ₹1,180. Removing 18% from ₹1,180 returns a base of ₹1,000.',
    limitations: 'State (SGST) and Central (CGST) components are each half of total rate for intra-state transactions.',
    relatedCalculatorSlugs: ['profit-margin-calculator', 'discount-calculator', 'roi-calculator'],
    faqs: [
      {
        question: 'What does the GST calculator do?',
        answer: 'It adds GST to a base amount (exclusive to inclusive) or removes GST from a total (inclusive to pre-tax base) using your chosen slab rate.'
      },
      {
        question: 'How do I add GST to an amount?',
        answer: 'Tax = Amount × Rate ÷ 100, and the inclusive total is Amount + Tax. For example, 18% GST on ₹1,000 is ₹180 tax, totaling ₹1,180.'
      },
      {
        question: 'How do I remove GST from a total?',
        answer: 'Base = Total ÷ (1 + Rate ÷ 100). This extracts the pre-tax amount from a GST-inclusive price.'
      },
      {
        question: 'What is the CGST and SGST split?',
        answer: 'For sales within the same state, GST is split equally between Central and State — for example, an 18% rate is 9% CGST and 9% SGST.'
      },
      {
        question: 'Can I choose different GST slab rates?',
        answer: 'Yes. The calculator offers standard slabs (5%, 12%, 18%, 28%) to match different goods and services.'
      }
    ],
    seoTitle: 'GST Calculator – Tax Addition & Extraction | Calci4U',
    seoDescription: 'Calculate Goods and Services Tax (GST) addition or extraction with standard tax slabs. Easily calculate inclusive or exclusive GST amounts for freelancers and retail invoice generation.',
  },
  {
    id: 'vat-calculator',
    slug: 'vat-calculator',
    title: 'VAT Calculator',
    shortDescription: 'Calculate Value Added Tax (VAT) addition or extraction with standard tax slabs.',
    fullDescription: 'Easily calculate inclusive or exclusive VAT amounts. Perfect for retail pricing, invoice generation, and tax-exclusive or tax-inclusive price calculations.',
    categoryId: 'business',
    categoryName: 'Business Calculators',
    inputs: [
      { name: 'amount', label: 'Base or Total Amount', type: 'number', defaultValue: 1000, min: 1, max: 100000000, step: 10, unit: '₹' },
      {
        name: 'rate',
        label: 'VAT Rate',
        type: 'select',
        defaultValue: 18,
        options: [
          { label: '5% (Reduced rate)', value: 5 },
          { label: '12% (Standard rate)', value: 12 },
          { label: '18% (Standard rate)', value: 18 },
          { label: '28% (Higher rate)', value: 28 }
        ]
      },
      {
        name: 'mode',
        label: 'Calculation Mode',
        type: 'select',
        defaultValue: 'add',
        options: [
          { label: 'Add VAT (Exclusive to Inclusive)', value: 'add' },
          { label: 'Remove VAT (Inclusive to Pre-Tax Base)', value: 'remove' }
        ]
      }
    ],
    formula: 'Add: Tax = Amt × Rate / 100 | Remove: Base = Amt / (1 + Rate / 100)',
    formulaExplanation: 'Mathematical tax addition or fractional backward deduction.',
    example: 'Adding 18% VAT to ₹1,000 gives ₹180 tax, totaling ₹1,180. Removing 18% from ₹1,180 returns a base of ₹1,000.',
    limitations: 'VAT rates vary by jurisdiction and product category. Confirm the applicable rate for your region.',
    relatedCalculatorSlugs: ['gst-calculator', 'profit-margin-calculator', 'discount-calculator'],
    faqs: [
      {
        question: 'What does the VAT calculator do?',
        answer: 'It adds VAT to a base amount (exclusive to inclusive) or removes VAT from a total (inclusive to pre-tax base) using your chosen VAT rate.'
      },
      {
        question: 'What is the difference between VAT and GST?',
        answer: 'Both are consumption taxes. GST subsumed VAT in India in 2017, but VAT terminology is still used in many other countries.'
      },
      {
        question: 'How do I add VAT to an amount?',
        answer: 'Tax = Amount × Rate ÷ 100, and the inclusive total is Amount + Tax. For example, 18% VAT on ₹1,000 is ₹180 tax, totaling ₹1,180.'
      },
      {
        question: 'How do I remove VAT from a total?',
        answer: 'Base = Total ÷ (1 + Rate ÷ 100). This extracts the pre-tax amount from a VAT-inclusive price.'
      },
      {
        question: 'Do VAT rates vary by region?',
        answer: 'Yes. Rates and applicable categories differ by country and product, so confirm the rate for your region before filing.'
      }
    ],
    seoTitle: 'VAT Calculator – Value Added Tax Addition & Extraction | Calci4U',
    seoDescription: 'Calculate Value Added Tax (VAT) addition or extraction with standard tax slabs. Perfect for retail pricing, invoice generation, and tax-exclusive or tax-inclusive price calculations.',
  },
  {
    id: 'roi-calculator',
    slug: 'roi-calculator',
    title: 'ROI Calculator',
    shortDescription: 'Calculate Return on Investment (ROI) percentage and profit multiplier.',
    fullDescription: 'Measure the financial efficiency and profitability of investments, business acquisitions, real estate deals, or marketing campaigns.',
    categoryId: 'business',
    categoryName: 'Business Calculators',
    inputs: [
      { name: 'investment', label: 'Amount Invested', type: 'number', defaultValue: 50000, min: 100, max: 100000000, step: 1000, unit: '₹' },
      { name: 'returned', label: 'Amount Returned / Realized', type: 'number', defaultValue: 75000, min: 0, max: 100000000, step: 1000, unit: '₹' }
    ],
    formula: 'ROI % = [(Amount Returned - Amount Invested) / Amount Invested] × 100',
    formulaExplanation: 'Net profit divided by initial outlay expressed as a percentage.',
    example: 'Investing ₹50,000 and receiving ₹75,000 yields ₹25,000 profit = 50% Return on Investment (1.5x multiplier).',
    limitations: 'Does not account for holding duration unless annualized.',
    relatedCalculatorSlugs: ['profit-margin-calculator', 'break-even-calculator'],
    faqs: [
      {
        question: 'What is ROI and how is it calculated?',
        answer: 'Return on Investment (ROI) measures the profit from an investment as a percentage of the amount invested. ROI % = [(Amount Returned − Amount Invested) ÷ Amount Invested] × 100.'
      },
      {
        question: 'What is a good benchmark ROI?',
        answer: 'It varies by risk, but broad stock-market index benchmarks average roughly 10–12% annualized over long periods.'
      },
      {
        question: 'Does ROI account for how long I held the investment?',
        answer: 'No. This is a simple total ROI and does not annualize for holding duration, so compare investments over similar timeframes.'
      },
      {
        question: 'Can ROI be negative?',
        answer: 'Yes. If you receive less than you invested, the ROI is negative, indicating a loss.'
      },
      {
        question: 'Does it include fees or taxes?',
        answer: 'No. The calculator does not factor in entry/exit loads, brokerage, taxes, or inflation.'
      }
    ],
    seoDescription: 'Calculate Return on Investment (ROI) percentage and profit multiplier. Measure the financial efficiency and profitability of investments, business acquisitions, or real estate deals.'
  },
  {
    id: 'break-even-calculator',
    slug: 'break-even-calculator',
    title: 'Break-Even Calculator',
    shortDescription: 'Determine the exact sales volume needed to cover total business fixed and variable costs.',
    fullDescription: 'Find your break-even point in units and revenue. Discover exactly how many units you must sell before your business starts generating net profit.',
    categoryId: 'business',
    categoryName: 'Business Calculators',
    isRecentlyAdded: true,
    inputs: [
      { name: 'fixedCosts', label: 'Total Fixed Costs (Rent, Salaries)', type: 'number', defaultValue: 100000, min: 1000, max: 100000000, step: 5000, unit: '₹' },
      { name: 'variableCost', label: 'Variable Cost per Unit', type: 'number', defaultValue: 20, min: 0.1, max: 1000000, step: 1, unit: '₹' },
      { name: 'salePrice', label: 'Selling Price per Unit', type: 'number', defaultValue: 50, min: 0.1, max: 1000000, step: 1, unit: '₹' }
    ],
    formula: 'Break-Even Units = Fixed Costs / (Selling Price - Variable Cost)',
    formulaExplanation: 'Divides total fixed overhead by the unit contribution margin.',
    example: 'With ₹1,00,000 fixed costs, selling at ₹50 with ₹20 variable costs requires 3,334 units (₹1,66,700 revenue) to break even.',
    limitations: 'Assumes variable costs and unit pricing remain constant at high production scales.',
    relatedCalculatorSlugs: ['profit-margin-calculator', 'roi-calculator'],
    faqs: [
      {
        question: 'What is the break-even point and how is it calculated?',
        answer: 'Break-even is the number of units you must sell to cover all fixed and variable costs. Break-Even Units = Fixed Costs ÷ (Selling Price − Variable Cost per Unit).'
      },
      {
        question: 'What is contribution margin?',
        answer: 'Contribution margin is the selling price minus variable cost per unit. It is the portion of each sale available to cover fixed expenses.'
      },
      {
        question: 'What happens if the selling price is lower than variable cost?',
        answer: 'You would never break even, because each unit sold loses money and adds to your losses.'
      },
      {
        question: "Does the calculator assume constant costs and prices?",
        answer: 'Yes. It assumes variable cost per unit and selling price stay the same regardless of how many units you sell.'
      },
      {
        question: 'Can the discount be more than 100%?',
        answer: 'No. A discount of 100% means the item is free, so values above 100% are not meaningful.'
      }
    ],
    seoDescription: 'Determine the exact sales volume needed to cover total business fixed and variable costs. Find your break-even point in units and revenue. Discover when your business starts generating net profit.'
  },
  {
    id: 'discount-calculator',
    slug: 'discount-calculator',
    title: 'Discount Calculator',
    shortDescription: 'Find the final discounted sale price and your total cash savings from retail percentage markdowns.',
    fullDescription: 'Quickly evaluate retail deals, clearance discounts, and Black Friday promotional savings before completing a purchase.',
    categoryId: 'business',
    categoryName: 'Business Calculators',
    isPopular: true,
    inputs: [
      { name: 'originalPrice', label: 'Original List Price', type: 'number', defaultValue: 1200, min: 1, max: 1000000, step: 10, unit: '₹' },
      { name: 'discountPercent', label: 'Discount Percentage', type: 'number', defaultValue: 25, min: 1, max: 99, step: 1, unit: '%' }
    ],
    formula: 'Savings = Price × (Discount % / 100) | Final Price = Price - Savings',
    formulaExplanation: 'Multiplies original sticker price by discount factor to derive immediate customer savings.',
    example: 'A ₹1,200 product with a 25% discount saves you ₹300, bringing the final payable amount to ₹900.',
    limitations: 'Calculates before applicable local sales taxes or post-discount delivery shipping fees.',
    relatedCalculatorSlugs: ['profit-margin-calculator', 'gst-calculator', 'tip-calculator', 'reverse-percentage-calculator', 'percentage-decrease-calculator'],
    faqs: [
      {
        question: 'How do I calculate the final price after a discount?',
        answer: 'Savings = Original Price × (Discount % ÷ 100), and Final Price = Original Price − Savings. For example, 25% off ₹1,200 saves ₹300, so you pay ₹900.'
      },
      {
        question: 'How do I find the discount percentage from two prices?',
        answer: 'Discount % = [(Original Price − Sale Price) ÷ Original Price] × 100.'
      },
      {
        question: 'Does a second discount apply to the original price?',
        answer: 'No. A double discount applies to the already reduced price, so the total saving is less than adding the two percentages together.'
      },
      {
        question: 'Are taxes or delivery charges included?',
        answer: 'No. The calculator works out the pre-tax discounted price; local taxes and delivery fees are not included.'
      },
      {
        question: 'Can I see break-even revenue too?',
        answer: 'Yes. Multiply break-even units by the selling price to get the revenue needed to break even.'
      }
    ],

  },

  // 6. Education
  {
    id: 'marks-percentage-calculator',
    slug: 'marks-percentage-calculator',
    title: 'Marks Percentage Calculator',
    shortDescription: 'Calculate percentage from marks scored out of total marks, with the fraction, step-by-step working and letter-grade interpretation.',
    fullDescription: 'Convert exam or subject marks into a percentage. Enter the marks you scored and the maximum marks to get the percentage, the score as a fraction, and the matching letter grade — for report cards, results and admissions.',
    categoryId: 'education',
    categoryName: 'Education Calculators',
    isPopular: true,
    isRecommended: true,
    inputs: [
      { name: 'marksScored', label: 'Marks Scored', type: 'number', defaultValue: 435, min: 0, max: 5000, step: 0.5 },
      { name: 'totalMarks', label: 'Total Maximum Marks', type: 'number', defaultValue: 500, min: 1, max: 5000, step: 1 }
    ],
    formula: 'Percentage % = (Marks Scored ÷ Total Marks) × 100',
    formulaExplanation: 'Divide the marks you scored by the maximum marks, then multiply by 100. The same value expressed as a fraction (marks scored / total marks) is the unmultiplied form.',
    example: 'Scoring 435 out of 500: (435 ÷ 500) × 100 = 87% (letter grade B on the standard A ≥ 90, B ≥ 80, C ≥ 70, D ≥ 60 scale).',
    limitations: 'Different universities and boards set their own letter-grade cutoffs, so the letter shown is a guide only. Verify against your official grading policy.',
    seoTitle: 'Marks Percentage Calculator – Marks to Percentage & Grade | Calci4U',
    seoDescription: 'Calculate percentage from marks scored out of total marks. See the fraction, step-by-step working and letter grade for report cards, results and admissions.',
    relatedCalculatorSlugs: ['grade-calculator', 'cgpa-calculator', 'exam-score-calculator', 'percentage-calculator'],
    howItWorks: 'The marks percentage calculator divides your scored marks by the maximum marks and multiplies by 100. It also shows the raw fraction so you can see the relationship between the marks and the percentage.',
    useCases: ['Converting subject or exam marks into a percentage for a report card', 'Aggregating marks across multiple subjects', 'Checking the percentage needed for a pass or distinction', 'Comparing results across subjects with different maximum marks'],
    faqs: [
      {
        question: 'How do you calculate percentage from marks?',
        answer: 'Divide the marks scored by the total maximum marks and multiply by 100. For 435 out of 500, (435 ÷ 500) × 100 = 87%.'
      },
      {
        question: 'How do you calculate percentage across 5 subjects?',
        answer: 'Sum the marks scored across all 5 subjects, divide by total possible marks, and multiply by 100.'
      },
      {
        question: 'What is the difference between a percentage and a grade?',
        answer: 'A percentage is the numeric score out of 100; a letter grade is the band that percentage falls into (for example A for 90–100%). Cutoffs vary by institution.'
      },
      {
        question: 'How is this different from the Grade Calculator?',
        answer: 'This tool converts marks into a single percentage and letter grade. The Grade Calculator combines several weighted components (assignments, exams) into an overall course grade.'
      },
      {
        question: 'Can marks scored exceed total marks?',
        answer: 'No. Marks scored must be less than or equal to the total maximum marks; a higher score is not valid.'
      }
    ]
  },
  {
    id: 'cgpa-calculator',
    slug: 'cgpa-calculator',
    title: 'CGPA Calculator',
    shortDescription: 'Combine semester GPAs into a cumulative CGPA, then convert it to an equivalent percentage using CBSE/AICTE, 4.0, 7.0, 5.0, or a custom multiplier.',
    fullDescription: 'Free CGPA calculator. Enter each semester\'s GPA and credits to get your cumulative credit-weighted CGPA across your whole programme, then see its equivalent percentage and academic division using your institution\'s scale — including the CBSE/AICTE 9.5× rule.',
    categoryId: 'education',
    categoryName: 'Education Calculators',
    isPopular: true,
    isRecommended: true,
    inputs: [
      { name: 'semesters', label: 'Semester GPAs (Name: GPA, Credits)', type: 'text', defaultValue: 'Semester 1: 7.8, 20 | Semester 2: 8.2, 20 | Semester 3: 8.6, 22 | Semester 4: 8.9, 22', helpText: 'Each semester as Name: GPA, Credits separated by |' },
      { name: 'gradingScale', label: 'Grading Scale', type: 'select', defaultValue: 'scale-10.0-cbse', options: [
        { label: '10.0 Scale × 9.5 (CBSE/AICTE)', value: 'scale-10.0-cbse' },
        { label: '10.0 Scale × 10', value: 'scale-10.0-x10' },
        { label: '4.0 Scale', value: 'scale-4.0' },
        { label: '7.0 Scale', value: 'scale-7.0' },
        { label: '5.0 Scale', value: 'scale-5.0' },
        { label: 'Custom Multiplier', value: 'custom' }
      ] },
      { name: 'customMultiplier', label: 'Custom Multiplier', type: 'number', defaultValue: 9.5, min: 0.1, max: 50, step: 0.1, helpText: 'Used only when Custom Multiplier scale is selected' }
    ],
    formula: 'CGPA = Σ(Semester GPA × Credits) ÷ Σ Credits  |  Percentage = CGPA × Multiplier (scale-dependent)',
    formulaExplanation: 'Each semester GPA is multiplied by its credits to get quality points, summed, and divided by total credits to give a cumulative credit-weighted CGPA. The percentage equivalent is then CGPA × 9.5 (CBSE/AICTE) or (CGPA ÷ Scale Max) × 100 for other scales.',
    example: 'Four semesters (7.8, 8.2, 8.6, 8.9 with 20, 20, 22, 22 credits) → (156 + 164 + 189.2 + 195.8) ÷ 84 = 705 ÷ 84 = 8.39 CGPA → 8.39 × 9.5 = 79.71% (First Class with Distinction).',
    limitations: 'Semesters with zero or negative credits are ignored. Some universities use their own conversion formula; verify against your official transcript or academic handbook.',
    seoTitle: 'CGPA Calculator – Cumulative GPA & Percentage Converter | Calci4U',
    seoDescription: 'Free CGPA calculator. Combine semester GPAs into a cumulative CGPA and convert it to a percentage using CBSE/AICTE 9.5×, 4.0, 7.0, 5.0, or a custom multiplier.',
    relatedCalculatorSlugs: ['gpa-calculator', 'cgpa-to-percentage-calculator', 'marks-percentage-calculator', 'grade-calculator'],
    howItWorks: 'The calculator treats each semester GPA like a weighted component: multiply it by the semester\'s credits, sum the quality points, and divide by total credits for your cumulative CGPA. It then converts that CGPA to a percentage using your selected scale.',
    useCases: [
      'Combining multiple semester GPAs into a cumulative college CGPA',
      'Converting a CGPA to an equivalent percentage for job or university applications',
      'Checking your academic division or classification',
      'Applying a custom multiplier used by a specific university'
    ],
    faqs: [
      {
        question: 'Why does CBSE multiply by 9.5?',
        answer: 'The 9.5 multiplier was statistically derived from the average percentage of candidates who scored between 91 and 100 marks.'
      },
      {
        question: 'How do I combine multiple semesters?',
        answer: 'Enter each semester\'s GPA and the credits it carried. The calculator weights each semester by its credits, so a heavier semester influences the cumulative CGPA more strongly.'
      },
      {
        question: 'Is 8.4 CGPA the same as 79.8%?',
        answer: 'On the CBSE/AICTE 10.0 scale, yes: 8.4 × 9.5 = 79.8%, which is First Class with Distinction under common Indian classifications.'
      },
      {
        question: 'What if my university uses a different conversion?',
        answer: 'Choose the Custom Multiplier scale and enter the factor your institution uses (for example 10 for a direct 10× rule).'
      },
      {
        question: 'What credits should I enter for each semester?',
        answer: 'Enter the credit hours assigned to each semester by your institution. These weight each semester\'s GPA in the cumulative calculation.'
      }
    ]
  },
  {
    id: 'exam-score-calculator',
    slug: 'exam-score-calculator',
    title: 'Exam Score Calculator',
    shortDescription: 'Calculate the minimum final exam score required to achieve your target course grade.',
    fullDescription: 'Stop guessing what you need on finals. Input your current running course average and exam weighting to find your passing or target grade.',
    categoryId: 'education',
    categoryName: 'Education Calculators',
    isRecentlyAdded: true,
    inputs: [
      { name: 'currentGrade', label: 'Current Class Grade', type: 'number', defaultValue: 82, min: 0, max: 100, step: 0.5, unit: '%' },
      { name: 'targetGrade', label: 'Desired Course Grade', type: 'number', defaultValue: 85, min: 0, max: 100, step: 0.5, unit: '%' },
      { name: 'finalWeight', label: 'Final Exam Weight', type: 'number', defaultValue: 30, min: 1, max: 100, step: 1, unit: '%' }
    ],
    formula: 'Required Score = [Target - Current × (1 - Weight)] / Weight',
    formulaExplanation: 'Rearranges weighted average formula to isolate the unknown final exam grade requirement.',
    example: 'With an 82% current grade, achieving an 85% course grade with a 30% final exam requires scoring 92% on the exam.',
    limitations: 'Assumes all other coursework components have been graded and finalized.',
    relatedCalculatorSlugs: ['marks-percentage-calculator', 'cgpa-calculator'],
    faqs: [
      {
        question: 'What does this calculator do?',
        answer: 'It finds the minimum score you need on your final exam to reach a target course grade, based on your current grade and the exam\'s weight.'
      },
      {
        question: 'What is the formula?',
        answer: 'Required Score = [Target − Current × (1 − Weight)] ÷ Weight, where Current is your current grade, Target is your desired course grade, and Weight is the final exam\'s weight as a decimal.'
      },
      {
        question: 'What if the required exam score exceeds 100%?',
        answer: 'If the result is over 100%, the target grade is mathematically impossible without extra credit.'
      },
      {
        question: 'Can I use it for any weighted final?',
        answer: 'Yes. Enter your current course average, the grade you want overall, and the final exam\'s percentage weight.'
      },
      {
        question: 'Does it assume other coursework is already graded?',
        answer: 'Yes. It assumes all other coursework components have been completed and finalized.'
      }
    ]
  },

  // ============================================================================
  // 4. Education — Grade Calculator
  // ============================================================================
  {
    id: 'grade-calculator',
    slug: 'grade-calculator',
    title: 'Grade Calculator',
    shortDescription: 'Weighted grade calculator: combine assignments, exams and their weights to get your course grade and the score needed on remaining work.',
    fullDescription: 'Free weighted grade calculator for students. Add each assignment, quiz, project, midterm or final with the score you earned and its percentage weight, then see your weighted course grade, its letter grade, and exactly what average you need on remaining work to reach your target — with a full step-by-step solution.',
    categoryId: 'education',
    categoryName: 'Education Calculators',
    isRecentlyAdded: true,
    inputs: [
      { name: 'componentEntries', label: 'Components (Score: Weight)', type: 'text', defaultValue: '90: 20, 80: 30, 85: 40', helpText: 'Enter comma-separated pairs like 90: 20, 80: 30, 85: 40' },
      { name: 'targetGrade', label: 'Target Course Grade', type: 'number', defaultValue: 85, min: 0, max: 100, step: 0.5, unit: '%' }
    ],
    formula: 'Weighted Grade = Σ(Score × Weight) ÷ Σ Weights | Required Average = (Target − Points Earned) ÷ Remaining Weight × 100',
    formulaExplanation: 'Each component score (0–100) is multiplied by its weight expressed as a percentage, so a score of 90 at 20% weight contributes 90 × 0.20 = 18 points. Add every component\'s points, then divide by the total weight entered to get the weighted average. For final-grade planning, the average needed on remaining work isolates the unknown remaining score.',
    example: 'Homework 90% at 20%, Midterm 80% at 30%, Project 85% at 40% (90% of weight graded) → 18 + 24 + 34 = 76 points; weighted grade = 76 ÷ 90 × 100 = 84.44% (letter B). With 10% remaining and an 85% target you need (85 − 76) ÷ 10 × 100 = 90% on the remaining work.',
    limitations: 'Letter grades use common US cutoffs (A ≥ 90, B ≥ 80, C ≥ 70, D ≥ 60, F below 60) and may differ by institution. Does not account for curve grading, extra credit, dropped lowest scores, or pass/fail components.',
    seoTitle: 'Grade Calculator – Weighted Course Grade & Target Planner | Calci4U',
    seoDescription: 'Free weighted grade calculator. Enter assignment and exam scores with their weights to get your course grade, letter grade, and the score needed on remaining work to reach your target.',
    relatedCalculatorSlugs: ['marks-percentage-calculator', 'exam-score-calculator', 'gpa-calculator', 'cgpa-calculator'],
    faqs: [
      {
        question: 'How is this different from the Exam Score Calculator?',
        answer: 'The Exam Score Calculator finds what you need on ONE final exam given your current course grade. The Grade Calculator combines MULTIPLE weighted components (assignments, quizzes, exams) into one overall course grade.'
      },
      {
        question: 'What is a weighted grade?',
        answer: 'A weighted grade is an average where each component counts by a different percentage. Each score is multiplied by its weight, the products are added, and the sum is divided by the total weight.'
      },
      {
        question: 'Do component weights need to add to 100%?',
        answer: 'For a complete course grade, yes. If your components sum to less than 100%, the result reflects only the graded portion completed so far, and the planner uses the remaining weight.'
      },
      {
        question: 'What if the required score exceeds 100%?',
        answer: 'If the required average comes out above 100%, the target grade is mathematically impossible without extra credit — the calculator shows the highest grade you can still reach.'
      },
      {
        question: 'Can I use this for unweighted grades?',
        answer: 'Yes. Give every component the same weight (for example 1:1) to compute a simple average.'
      }
    ]
  },

  // ============================================================================
  // 7. Conversions
  {
    id: 'length-converter',
    slug: 'length-converter',
    title: 'Length Converter',
    shortDescription: 'Convert between kilometers, meters, centimeters, miles, yards, feet, and inches.',
    fullDescription: 'Instant multi-unit length and distance converter conforming to international SI metric and imperial standards.',
    categoryId: 'conversions',
    categoryName: 'Conversion Calculators',
    isPopular: true,
    inputs: [
      { name: 'value', label: 'Value to Convert', type: 'number', defaultValue: 10, min: 0, max: 100000000, step: 0.1 },
      {
        name: 'fromUnit',
        label: 'From Unit',
        type: 'select',
        defaultValue: 'kilometer',
        options: [
          { label: 'Kilometers (km)', value: 'kilometer' },
          { label: 'Meters (m)', value: 'meter' },
          { label: 'Centimeters (cm)', value: 'centimeter' },
          { label: 'Miles (mi)', value: 'mile' },
          { label: 'Feet (ft)', value: 'foot' },
          { label: 'Inches (in)', value: 'inch' }
        ]
      },
      {
        name: 'toUnit',
        label: 'To Unit',
        type: 'select',
        defaultValue: 'mile',
        options: [
          { label: 'Miles (mi)', value: 'mile' },
          { label: 'Kilometers (km)', value: 'kilometer' },
          { label: 'Meters (m)', value: 'meter' },
          { label: 'Feet (ft)', value: 'foot' },
          { label: 'Inches (in)', value: 'inch' }
        ]
      }
    ],
    formula: 'Meters = Value × Source Factor | Output = Meters / Target Factor',
    formulaExplanation: 'Translates inputs to base meter SI standards before converting to destination unit.',
    example: '10 Kilometers converts to 6.2137 Miles.',
    limitations: 'Applies to linear distance measurement.',
    relatedCalculatorSlugs: ['weight-converter', 'temperature-converter', 'data-storage-converter'],
    faqs: [
      {
        question: 'How do I convert between length units?',
        answer: 'Enter a value, pick the unit you are converting from and the unit you want, and the calculator gives the result instantly using exact SI and imperial conversion factors.'
      },
      {
        question: 'How many feet are in a meter?',
        answer: 'There are approximately 3.28084 feet in 1 meter.'
      },
      {
        question: 'How do I convert kilometers to miles?',
        answer: 'Multiply kilometers by 0.621371 to get miles (1 km ≈ 0.621371 mi).'
      },
      {
        question: 'Which measurement systems are supported?',
        answer: 'The calculator covers metric units (kilometers, meters, centimeters, millimeters) and imperial/US units (miles, yards, feet, inches).'
      },
      {
        question: 'Is it limited to linear distance?',
        answer: 'Yes. It applies to linear distance measurement only — not area or volume.'
      }
    ]
  },
  {
    id: 'weight-converter',
    slug: 'weight-converter',
    title: 'Weight Converter',
    shortDescription: 'Convert mass between kilograms, pounds (lbs), grams, and ounces.',
    fullDescription: 'Accurately convert weights for fitness tracking, international shipping, cooking measurements, and scientific calculations.',
    categoryId: 'conversions',
    categoryName: 'Conversion Calculators',
    isPopular: true,
    inputs: [
      { name: 'value', label: 'Weight Value', type: 'number', defaultValue: 75, min: 0, max: 10000000, step: 0.1 },
      {
        name: 'fromUnit',
        label: 'From Unit',
        type: 'select',
        defaultValue: 'kilogram',
        options: [
          { label: 'Kilograms (kg)', value: 'kilogram' },
          { label: 'Pounds (lbs)', value: 'pound' },
          { label: 'Grams (g)', value: 'gram' },
          { label: 'Ounces (oz)', value: 'ounce' }
        ]
      },
      {
        name: 'toUnit',
        label: 'To Unit',
        type: 'select',
        defaultValue: 'pound',
        options: [
          { label: 'Pounds (lbs)', value: 'pound' },
          { label: 'Kilograms (kg)', value: 'kilogram' },
          { label: 'Grams (g)', value: 'gram' },
          { label: 'Ounces (oz)', value: 'ounce' }
        ]
      }
    ],
    formula: '1 kg = 2.20462 lbs | 1 lb = 0.453592 kg',
    formulaExplanation: 'Converts via the international avoirdupois standard.',
    example: '75 kilograms equals 165.3467 pounds.',
    limitations: 'Calculates mass on Earth under standard atmospheric gravity.',
    relatedCalculatorSlugs: ['length-converter', 'bmi-calculator'],
    faqs: [
      {
        question: 'How do I convert between weight units?',
        answer: 'Enter a weight value, choose the source and target units, and the calculator returns the converted result using exact international avoirdupois and metric factors.'
      },
      {
        question: 'How many grams are in a pound?',
        answer: 'One international pound equals exactly 453.59237 grams.'
      },
      {
        question: 'How many pounds are in a kilogram?',
        answer: 'One kilogram equals approximately 2.20462 pounds.'
      },
      {
        question: 'Which units are supported?',
        answer: 'Kilograms, grams, pounds (lbs), ounces (oz), stones, metric tons, and carats.'
      },
      {
        question: 'Is this affected by gravity?',
        answer: 'It converts mass, which is constant. Weight force varies with gravity, but this calculator treats mass under standard conditions.'
      }
    ]
  },
  {
    id: 'temperature-converter',
    slug: 'temperature-converter',
    title: 'Temperature Converter',
    shortDescription: 'Convert between Celsius (°C), Fahrenheit (°F), and Kelvin (K).',
    fullDescription: 'Instant temperature conversion for weather forecasting, scientific formulas, oven cooking, and international travel.',
    categoryId: 'conversions',
    categoryName: 'Conversion Calculators',
    inputs: [
      { name: 'value', label: 'Temperature Degree', type: 'number', defaultValue: 100, min: -459.67, max: 100000, step: 1 },
      {
        name: 'fromUnit',
        label: 'From Unit',
        type: 'select',
        defaultValue: 'celsius',
        options: [
          { label: 'Celsius (°C)', value: 'celsius' },
          { label: 'Fahrenheit (°F)', value: 'fahrenheit' },
          { label: 'Kelvin (K)', value: 'kelvin' }
        ]
      },
      {
        name: 'toUnit',
        label: 'To Unit',
        type: 'select',
        defaultValue: 'fahrenheit',
        options: [
          { label: 'Fahrenheit (°F)', value: 'fahrenheit' },
          { label: 'Celsius (°C)', value: 'celsius' },
          { label: 'Kelvin (K)', value: 'kelvin' }
        ]
      }
    ],
    formula: '°F = (°C × 9/5) + 32 | °C = (°F − 32) × 5/9 | K = °C + 273.15 | °C = K − 273.15',
    formulaExplanation: 'Temperature scales have different zero points, so each conversion combines a multiplier with an offset. Celsius and Kelvin use the same degree size (K = °C + 273.15, so °C = K − 273.15); Fahrenheit uses °F = (°C × 9/5) + 32.',
    example: 'Kelvin to Celsius: 300 K − 273.15 = 26.85 °C. Celsius to Fahrenheit: 100 °C × 9/5 + 32 = 212 °F. Celsius and Fahrenheit are equal at −40° (−40 °C = −40 °F).',
    limitations: 'Temperature cannot drop below absolute zero (0 K = −273.15 °C = −459.67 °F). Kelvin is not written with a degree sign.',
    seoTitle: 'Temperature Converter – Celsius, Fahrenheit & Kelvin | Calci4U',
    seoDescription: 'Convert temperature between Celsius, Fahrenheit and Kelvin instantly, including Kelvin to Celsius (°C = K − 273.15). See the exact formula and step-by-step working.',
    relatedCalculatorSlugs: ['length-converter', 'weight-converter', 'data-storage-converter'],
    howItWorks: 'To convert between scales, the calculator passes through Celsius: it first converts your input to Celsius (subtracting 273.15 from Kelvin, or applying (°F − 32) × 5/9 to Fahrenheit), then converts Celsius to the target scale.',
    useCases: ['Converting weather forecasts between °C and °F when travelling', 'Translating Kelvin readings in physics and chemistry problems', 'Setting oven and food-safe temperatures across recipes', 'Converting laboratory and scientific temperature data'],
    faqs: [
      {
        question: 'How do I convert Kelvin to Celsius?',
        answer: 'Subtract 273.15 from the Kelvin value: °C = K − 273.15. For example, 300 K − 273.15 = 26.85 °C.'
      },
      {
        question: 'What is the Celsius to Fahrenheit formula?',
        answer: '°F = (°C × 9/5) + 32. To convert back: °C = (°F − 32) × 5/9.'
      },
      {
        question: 'At what temperature are Celsius and Fahrenheit equal?',
        answer: 'Celsius and Fahrenheit are equal at -40 degrees (-40°C = -40°F).'
      },
      {
        question: 'Is Kelvin written with a degree sign?',
        answer: 'No. The kelvin is an absolute temperature scale and is written as a plain number with the unit K, for example 300 K, not 300°K.'
      },
      {
        question: 'What is absolute zero?',
        answer: 'Absolute zero is 0 K, equal to −273.15 °C or −459.67 °F, the lowest possible temperature.'
      }
    ]
  },
  {
    id: 'data-storage-converter',
    slug: 'data-storage-converter',
    title: 'Data Storage Converter',
    shortDescription: 'Convert data sizes between KB, MB, GB and TB, with both binary (1024) and decimal (1000) results and clear unit labels.',
    fullDescription: 'Convert digital storage and file sizes across KB, MB, GB and TB. This data storage converter uses the binary (1024) standard used by operating systems, and also shows the decimal (1000) equivalent used by drive makers, so you always know which standard applies.',
    categoryId: 'conversions',
    categoryName: 'Conversion Calculators',
    isRecentlyAdded: true,
    inputs: [
      { name: 'value', label: 'Data Size', type: 'number', defaultValue: 16, min: 0.001, max: 10000000, step: 1 },
      {
        name: 'fromUnit',
        label: 'From Unit',
        type: 'select',
        defaultValue: 'GB',
        options: [
          { label: 'Gigabytes (GB)', value: 'GB' },
          { label: 'Megabytes (MB)', value: 'MB' },
          { label: 'Terabytes (TB)', value: 'TB' },
          { label: 'Kilobytes (KB)', value: 'KB' }
        ]
      },
      {
        name: 'toUnit',
        label: 'To Unit',
        type: 'select',
        defaultValue: 'MB',
        options: [
          { label: 'Megabytes (MB)', value: 'MB' },
          { label: 'Gigabytes (GB)', value: 'GB' },
          { label: 'Terabytes (TB)', value: 'TB' },
          { label: 'Kilobytes (KB)', value: 'KB' }
        ]
      }
    ],
    formula: 'Target (binary) = Value × 1024^(from − to) | Decimal (1000) equivalent shown alongside',
    formulaExplanation: 'The converter uses the binary standard where 1 KB = 1,024 bytes, 1 MB = 1,024 KB, 1 GB = 1,024 MB and 1 TB = 1,024 GB. The decimal standard used by drive makers is 1 kB = 1,000 bytes, 1 MB = 1,000 kB, 1 GB = 1,000 MB and 1 TB = 1,000 GB.',
    example: '16 GB = 16 × 1,024 = 16,384 MB in binary (the value operating systems report). In decimal, 16 GB = 16,000 MB. 1 TB = 1,024 GB binary but 1,000 GB decimal.',
    limitations: 'The interactive result uses binary (1024) units. Operating-system labels like “GB” are technically gibibytes (GiB); decimal (1000) values are provided for comparison only — never mix the two standards in one calculation.',
    seoTitle: 'Data Storage Converter – TB to GB, GB to TB (1024 vs 1000) | Calci4U',
    seoDescription: 'Convert data sizes between KB, MB, GB and TB. See binary (1024) results used by operating systems and the decimal (1000) equivalent used by drive makers, clearly labelled.',
    relatedCalculatorSlugs: ['length-converter', 'weight-converter'],
    howItWorks: 'The data storage converter applies the binary (1024) standard that operating systems use, and also reports the decimal (1000) equivalent. Because a “GB” in an OS is really a gibibyte (GiB), it always labels which standard a result belongs to.',
    useCases: ['Working out how much free space a file needs', 'Explaining why a 1 TB drive shows as roughly 931 GB in your OS', 'Comparing advertised vs usable storage on phones and SSDs', 'Converting download and backup sizes between units'],
    faqs: [
      {
        question: 'How many GB are in a TB?',
        answer: 'In binary (the standard operating systems use), 1 TB = 1,024 GB. In decimal (used by drive makers), 1 TB = 1,000 GB.'
      },
      {
        question: 'How many MB are in a GB?',
        answer: 'In binary computing, 1 GB = 1,024 MB. In decimal terms, 1 GB = 1,000 MB.'
      },
      {
        question: 'Why does a 1TB hard drive show as ~931GB on Windows?',
        answer: 'Hard drive manufacturers market in decimal (1000^4 bytes), whereas operating systems calculate in binary (1024^4 bytes). 1,000,000,000,000 ÷ 1024^4 ≈ 931 GiB.'
      },
      {
        question: 'What is the difference between GB and GiB?',
        answer: 'GB (decimal) is 1,000,000,000 bytes; GiB (binary) is 1,073,741,824 bytes. Operating systems label GiB as “GB”, which is why a drive shows less than advertised.'
      },
      {
        question: 'Should I use 1000 or 1024?',
        answer: 'Use 1024 for RAM, file sizes and anything an operating system reports; use 1000 for advertised drive and network capacities. State which standard you are using.'
      }
    ]
  },

  // 8. Everyday Life
  {
    id: 'tip-calculator',
    slug: 'tip-calculator',
    title: 'Tip Calculator',
    shortDescription: 'Calculate restaurant gratuity tips and split bills evenly between dining friends.',
    fullDescription: 'Avoid awkward restaurant bill moments. Compute customary tip percentages (10%, 15%, 18%, 20%) and evenly distribute the final total per person.',
    categoryId: 'everyday-life',
    categoryName: 'Everyday Life Calculators',
    isPopular: true,
    isRecommended: true,
    inputs: [
      { name: 'billAmount', label: 'Bill Amount', type: 'number', defaultValue: 1500, min: 1, max: 1000000, step: 10, unit: '₹' },
      {
        name: 'tipPercent',
        label: 'Tip Percentage',
        type: 'select',
        defaultValue: 15,
        options: [
          { label: '10% (Decent)', value: 10 },
          { label: '15% (Good)', value: 15 },
          { label: '18% (Great)', value: 18 },
          { label: '20% (Excellent)', value: 20 }
        ]
      },
      { name: 'numPeople', label: 'Split Among (People)', type: 'number', defaultValue: 3, min: 1, max: 100, step: 1 }
    ],
    formula: 'Total = Bill + (Bill × Tip %) | Per Person = Total / People',
    formulaExplanation: 'Calculates service gratuity and divides total expense equally across attendees.',
    example: 'A ₹1,500 restaurant bill with 15% tip is ₹1,725 total, equaling ₹575 per person split among 3 friends.',
    limitations: 'Calculates equal splits; does not itemize custom individual dining dishes.',
    seoTitle: 'Tip Calculator – Restaurant Gratuity & Bill Split | Calci4U',
    seoDescription: 'Calculate restaurant gratuity tips and split bills evenly between dining friends. Avoid awkward restaurant bill moments with our free online tip calculator.',
    faqs: [
      {
        question: 'How is the tip and total calculated?',
        answer: 'Total = Bill + (Bill × Tip %), and Per Person = Total ÷ number of people. Enter the bill, tip percentage, and number of people to see the total and each person\'s share.'
      },
      {
        question: 'Is tipping calculated before or after tax?',
        answer: 'Customarily, tipping is calculated on the pre-tax food and beverage subtotal.'
      },
      {
        question: 'Can I split the bill among any number of people?',
        answer: 'Yes. Enter any number of people from 1 upward and the total is divided equally among them.'
      },
      {
        question: 'Does it itemize individual dishes?',
        answer: 'No. It divides the total equally; it does not split custom items per person.'
      },
      {
        question: "What tip percentages are common?",
        answer: 'Common restaurant tips range from 10% to 20%, depending on service quality and local custom.'
      }
    ]
  },
  {
    id: 'split-bill-calculator',
    slug: 'split-bill-calculator',
    title: 'Split Bill Calculator',
    shortDescription: 'Quickly split group expenses, dining receipts, and event tabs among guests.',
    fullDescription: 'Divide rent, group dinners, vacation house rentals, and shared utility invoices fairly without awkward mental math.',
    categoryId: 'everyday-life',
    categoryName: 'Everyday Life Calculators',
    inputs: [
      { name: 'billAmount', label: 'Total Expense', type: 'number', defaultValue: 2400, min: 1, max: 10000000, step: 50, unit: '₹' },
      { name: 'numPeople', label: 'Number of Friends', type: 'number', defaultValue: 4, min: 1, max: 100, step: 1 },
      { name: 'tipPercent', label: 'Extra Gratuity / Tip', type: 'number', defaultValue: 10, min: 0, max: 50, step: 1, unit: '%' }
    ],
    formula: 'Share = [Expense × (1 + Tip/100)] / People',
    formulaExplanation: 'Computes total cost inclusive of discretionary bonus and divides by guest count.',
    seoTitle: 'Split Bill Calculator – Group Expense Split & Tip | Calci4U',
    seoDescription: 'Quickly split group expenses, dining receipts, and event tabs among guests. Calculate fair shares with custom tips using our free online split bill calculator.',
    inputs: [
      { name: 'billAmount', label: 'Total Expense', type: 'number', defaultValue: 2400, min: 1, max: 10000000, step: 50, unit: '₹' },
      { name: 'numPeople', label: 'Number of Friends', type: 'number', defaultValue: 4, min: 1, max: 100, step: 1 },
      { name: 'tipPercent', label: 'Extra Gratuity / Tip', type: 'number', defaultValue: 10, min: 0, max: 50, step: 1, unit: '%' }
    ],
    example: 'A ₹2,400 bill with a 10% tip totals ₹2,640, or ₹660 per person split among 4 people.',
    limitations: 'Equal division assumes all party members enjoyed comparable shares.',
    relatedCalculatorSlugs: ['tip-calculator', 'fuel-cost-calculator', 'electricity-bill-calculator'],
    faqs: [
      {
        question: 'How is the bill split calculated?',
        answer: 'Share = [Expense × (1 + Tip ÷ 100)] ÷ People. It adds any tip to the expense, then divides equally by the number of people.'
      },
      {
        question: 'How do you handle odd cents or coins in bill splits?',
        answer: 'The calculator rounds to two-decimal precision, suitable for electronic peer-to-peer transfers.'
      },
      {
        question: 'Can I include a tip in the split?',
        answer: 'Yes. Enter a tip percentage and it is added to the total before dividing among the group.'
      },
      {
        question: 'Does it assume everyone spent the same?',
        answer: 'Yes. Equal division assumes all party members enjoyed comparable shares.'
      },
      {
        question: 'Can I use this for rent and utilities?',
        answer: 'Yes. It works for any shared expense such as rent, groceries, vacations, or utility bills.'
      }
    ]
  },
  {
    id: 'fuel-cost-calculator',
    slug: 'fuel-cost-calculator',
    title: 'Fuel Cost Calculator',
    shortDescription: 'Estimate road trip fuel expenses, required gasoline liters, and cost per kilometer.',
    fullDescription: 'Budget your driving road trips accurately. Input travel distance, car fuel efficiency (mileage), and local fuel prices to estimate gasoline expenses.',
    categoryId: 'everyday-life',
    categoryName: 'Everyday Life Calculators',
    isPopular: true,
    inputs: [
      { name: 'distanceKm', label: 'One-Way or Round Trip Distance', type: 'number', defaultValue: 350, min: 1, max: 50000, step: 10, unit: 'km' },
      { name: 'mileageKmPerLiter', label: 'Vehicle Mileage / Efficiency', type: 'number', defaultValue: 16, min: 2, max: 100, step: 0.5, unit: 'km/L' },
      { name: 'fuelPrice', label: 'Fuel Price per Liter', type: 'number', defaultValue: 102, min: 10, max: 500, step: 1, unit: '₹' }
    ],
    formula: 'Liters = Distance / Mileage | Total Cost = Liters × Price',
    formulaExplanation: 'Determines volumetric consumption and multiplies by unit local fuel cost.',
    example: 'A 350 km journey in a car achieving 16 km/L requires ~21.88 Liters = ~₹2,231 in fuel.',
    limitations: 'Heavy city traffic congestion, AC usage, and uphill driving reduce real-world fuel economy.',
    relatedCalculatorSlugs: ['electricity-bill-calculator', 'split-bill-calculator'],
    faqs: [
      {
        question: 'How is fuel cost calculated?',
        answer: 'Liters = Distance ÷ Mileage, and Total Cost = Liters × Fuel Price per Liter. Enter your trip distance, vehicle mileage, and local fuel price.'
      },
      {
        question: 'How does vehicle speed affect fuel economy?',
        answer: 'Driving over 90 km/h increases aerodynamic drag, which can reduce highway mileage by roughly 10–15%.'
      },
      {
        question: 'Should I enter one-way or round-trip distance?',
        answer: 'Enter the total distance you will drive. For a round trip, double the one-way distance.'
      },
      {
        question: 'Does traffic or AC affect real-world mileage?',
        answer: 'Yes. City traffic, air conditioning, and uphill driving lower real-world fuel economy compared to the rated mileage.'
      },
      {
        question: 'Is the cost exact?',
        answer: 'No. It is an estimate; actual consumption varies with driving conditions, load, and vehicle condition.'
      }
    ]
  },
  {
    id: 'electricity-bill-calculator',
    slug: 'electricity-bill-calculator',
    title: 'Electricity Bill Calculator',
    shortDescription: 'Calculate electric power consumption (kWh) and monthly appliance operating costs.',
    fullDescription: 'Find out how much your air conditioner, refrigerator, heater, or gaming PC is adding to your monthly electricity utility bill.',
    categoryId: 'everyday-life',
    categoryName: 'Everyday Life Calculators',
    isRecentlyAdded: true,
    inputs: [
      { name: 'powerWatts', label: 'Appliance Power Rating', type: 'number', defaultValue: 1500, min: 1, max: 100000, step: 50, unit: 'Watts' },
      { name: 'hoursPerDay', label: 'Usage Hours per Day', type: 'number', defaultValue: 8, min: 0.5, max: 24, step: 0.5, unit: 'Hours' },
      { name: 'costPerKwh', label: 'Utility Rate per kWh (Unit)', type: 'number', defaultValue: 7.5, min: 0.5, max: 100, step: 0.25, unit: '₹' }
    ],
    formula: 'kWh = (Watts × Hours × Days) / 1000 | Cost = kWh × Rate',
    formulaExplanation: 'Converts electrical wattage into commercial kilowatt-hour consumption units.',
    example: 'A 1,500 Watt AC run for 8 hours daily uses 12 kWh/day = 360 units/month, costing ₹2,700/month at ₹7.5/unit.',
    limitations: 'Utility slab rates often escalate as monthly consumption crosses tiered threshold units.',
    relatedCalculatorSlugs: ['fuel-cost-calculator'],
    faqs: [
      {
        question: 'How is electricity consumption calculated?',
        answer: 'kWh = (Watts × Hours per Day × Days) ÷ 1000, and Cost = kWh × Rate per kWh. Enter the appliance wattage, daily usage, and your utility rate.'
      },
      {
        question: 'What is 1 electrical "unit" on an electricity meter?',
        answer: 'One billing unit equals 1 kilowatt-hour (kWh): 1,000 watts running for 1 hour.'
      },
      {
        question: 'How do I calculate monthly cost?',
        answer: 'Multiply the daily kWh by the number of days in the month, then multiply by your rate per kWh.'
      },
      {
        question: 'Do slab rates affect the result?',
        answer: 'Yes. Utility rates often rise as monthly consumption crosses tiered thresholds, so the actual bill may differ from a flat-rate estimate.'
      },
      {
        question: 'Can I use this for any appliance?',
        answer: 'Yes. Enter any appliance\'s wattage and usage hours — air conditioner, refrigerator, heater, PC, and so on.'
      }
    ]
  },

  // ============================================================================
  // 1. Finance & Money — Income Tax Calculator
  // ============================================================================
  {
    id: 'income-tax-calculator',
    slug: 'income-tax-calculator',
    title: 'Income Tax Calculator',
    shortDescription: 'Calculate Indian income tax liability for FY 2024-25 and FY 2025-26 under Old and New tax regimes.',
    fullDescription: 'Estimate your annual income tax liability in India using the latest Union Budget slabs. Compare the Old and New tax regimes, apply the standard deduction and additional deductions, and view your effective tax rate and monthly tax outgo.',
    categoryId: 'finance',
    categoryName: 'Finance & Money Calculators',
    inputs: [
      { name: 'financialYear', label: 'Financial Year', type: 'select', defaultValue: 'fy-2025-26', options: [
        { label: 'FY 2025-26 (AY 2026-27)', value: 'fy-2025-26' },
        { label: 'FY 2024-25 (AY 2025-26)', value: 'fy-2024-25' }
      ] },
      { name: 'regime', label: 'Tax Regime', type: 'select', defaultValue: 'new', options: [
        { label: 'New Tax Regime', value: 'new' },
        { label: 'Old Tax Regime', value: 'old' }
      ] },
      { name: 'ageCategory', label: 'Age Category', type: 'select', defaultValue: 'below-60', options: [
        { label: 'Below 60 Years', value: 'below-60' },
        { label: 'Senior Citizen (60–80 Years)', value: '60-80' },
        { label: 'Super Senior Citizen (80+ Years)', value: '80-plus' }
      ] },
      { name: 'annualIncome', label: 'Annual Income', type: 'number', defaultValue: 1000000, min: 0, max: 50000000, step: 10000, unit: '₹', helpText: 'Total income before deductions' },
      { name: 'deductions', label: 'Deductions (Old Regime Only)', type: 'number', defaultValue: 150000, min: 0, max: 5000000, step: 1000, unit: '₹', helpText: 'Section 80C, 80D, etc. Applied only under the Old Regime' }
    ],
    formula: 'Taxable Income = Annual Income − Standard Deduction − Deductions | Tax = Progressive slab rates on Taxable Income + 4% Cess',
    formulaExplanation: 'Slab rates are applied progressively (each slab taxed only on the amount falling within it). Under the New Regime the standard deduction is ₹75,000 and most deductions are disallowed; under the Old Regime it is ₹50,000 and deductions apply. A rebate under Section 87A brings tax to zero for incomes up to the notified limit. A 4% Health and Education Cess is added on the final tax.',
    example: 'Annual income ₹15,00,000 under FY 2025-26 New Regime: taxable income ₹14,25,000 (after ₹75,000 standard deduction) → slab tax ₹93,750 + 4% cess ₹3,750 = total tax liability ₹97,500 per year (~₹8,125/month), effective rate 6.50%.',
    limitations: 'Excludes surcharge on incomes above ₹50 lakh, state taxes, HRA, and employer-specific allowances. The deductions field applies only to the Old Regime. Figures are estimates — consult a chartered accountant for actual filing.',
    seoTitle: 'Income Tax Calculator – Indian Tax Liability FY 2024-25 & 2025-26 | Calci4U',
    seoDescription: 'Calculate Indian income tax liability for FY 2024-25 and FY 2025-26 under Old and New tax regimes. Compare tax regimes, apply standard deduction and additional deductions, and view your effective tax rate.',
    relatedCalculatorSlugs: ['salary-calculator', 'investment-calculator', 'sip-calculator'],
    faqs: [
      {
        question: 'Which tax regime should I choose?',
        answer: 'The New Regime has lower slab rates and a ₹75,000 standard deduction but removes most exemptions. The Old Regime allows deductions (80C, 80D, HRA, etc.) at higher slab rates. Compare both for your income level.'
      },
      {
        question: 'What is the standard deduction?',
        answer: 'A flat deduction from income: ₹75,000 under the New Regime (FY 2025-26) and ₹50,000 under the Old Regime.'
      },
      {
        question: 'Does this calculator include cess and surcharge?',
        answer: 'It includes the 4% Health and Education Cess. Surcharge on very high incomes (above ₹50 lakh) is not included.'
      },
      {
        question: 'Which financial years are supported?',
        answer: 'The calculator supports FY 2024-25 and FY 2025-26, each under the Old and New tax regimes.'
      },
      {
        question: 'Are the tax figures exact?',
        answer: 'No. They are estimates based on the slabs you select. Actual liability may differ — consult a chartered accountant for filing.'
      }
    ]
  },

  // ============================================================================
  // 1. Finance & Money — SIP Calculator
  // ============================================================================
  {
    id: 'sip-calculator',
    slug: 'sip-calculator',
    title: 'SIP Calculator',
    shortDescription: 'Calculate maturity value and wealth gain from monthly Systematic Investment Plan (SIP) investments in mutual funds.',
    fullDescription: 'Plan your mutual fund SIP investments and estimate the maturity corpus. See your total amount invested, expected wealth gain, and final maturity value based on your monthly contribution, expected annual return, and investment tenure.',
    categoryId: 'finance',
    categoryName: 'Finance & Money Calculators',
    inputs: [
      { name: 'monthlyInvestment', label: 'Monthly SIP Amount', type: 'number', defaultValue: 5000, min: 100, max: 1000000, step: 100, unit: '₹' },
      { name: 'expectedReturn', label: 'Expected Annual Return', type: 'number', defaultValue: 12, min: 1, max: 30, step: 0.5, unit: '%' },
      { name: 'investmentPeriod', label: 'Investment Period', type: 'number', defaultValue: 10, min: 1, max: 40, step: 1, unit: 'Years' }
    ],
    formula: 'M = P × ([(1 + i)^n − 1] / i) × (1 + i)',
    formulaExplanation: 'P = monthly SIP amount, i = expected annual return ÷ 12 ÷ 100 (monthly rate), n = tenure in years × 12 (number of instalments). Assumes monthly compounding with each instalment invested at the start of the month.',
    example: 'Investing ₹10,000 per month for 15 years at 12% expected return: total invested ₹18,00,000, estimated maturity value ≈ ₹50,45,760, wealth gain ≈ ₹32,45,760.',
    limitations: 'Mutual fund returns are market-linked and not guaranteed. Assumes a constant rate of return; does not account for exit loads, expense ratios, or inflation.',
    relatedCalculatorSlugs: ['investment-calculator', 'compound-interest-calculator', 'fd-calculator'],
    faqs: [
      {
        question: 'What is an SIP and how does this calculator help?',
        answer: 'A Systematic Investment Plan (SIP) lets you invest a fixed amount regularly, usually monthly, in mutual funds. Enter your monthly SIP amount, expected annual return, and tenure to estimate maturity value and wealth gain.'
      },
      {
        question: 'Are SIP returns guaranteed?',
        answer: 'No. Expected returns depend on the underlying mutual fund performance and market conditions.'
      },
      {
        question: 'What is the SIP formula?',
        answer: 'M = P × ([(1 + i)^n − 1] / i) × (1 + i), where P is the monthly SIP, i is the monthly expected return, and n is the number of monthly instalments.'
      },
      {
        question: 'Does it account for exit loads or expense ratios?',
        answer: 'No. It assumes a constant return and does not deduct exit loads, expense ratios, or inflation.'
      },
      {
        question: 'Why invest through SIP instead of a lump sum?',
        answer: 'SIP averages your purchase cost through market volatility (rupee cost averaging) and removes the need to time the market.'
      }
    ]
  },

  // ============================================================================
  // 1. Finance & Money — FD Calculator
  // ============================================================================
  {
    id: 'fd-calculator',
    slug: 'fd-calculator',
    title: 'FD Calculator',
    shortDescription: 'Calculate fixed deposit maturity value and interest earned with quarterly, half-yearly, or annual compounding.',
    fullDescription: 'Estimate the maturity amount of a bank fixed deposit (FD). Choose your deposit amount, interest rate, tenure, and compounding frequency to see total interest earned and the final maturity value.',
    categoryId: 'finance',
    categoryName: 'Finance & Money Calculators',
    inputs: [
      { name: 'principal', label: 'Deposit Amount (Principal)', type: 'number', defaultValue: 100000, min: 1000, max: 100000000, step: 1000, unit: '₹' },
      { name: 'interestRate', label: 'Annual Interest Rate', type: 'number', defaultValue: 7, min: 1, max: 15, step: 0.25, unit: '%' },
      { name: 'tenureYears', label: 'Tenure', type: 'number', defaultValue: 5, min: 1, max: 10, step: 1, unit: 'Years' },
      { name: 'compoundingFrequency', label: 'Compounding Frequency', type: 'select', defaultValue: 4, options: [
        { label: 'Quarterly', value: 4 },
        { label: 'Half-Yearly', value: 2 },
        { label: 'Annually', value: 1 }
      ] }
    ],
    formula: 'A = P × (1 + r/n)^(n × t)',
    formulaExplanation: 'P = principal deposit, r = annual interest rate (decimal), n = compounding frequency per year, t = tenure in years. Interest earned = Maturity Value − Principal.',
    example: '₹1,00,000 deposited at 7% p.a. compounded quarterly for 5 years matures to approximately ₹1,41,478, earning ₹41,478 in interest.',
    limitations: 'Assumes a fixed interest rate throughout the tenure. Premature withdrawal penalties and TDS on interest are not included.',
    relatedCalculatorSlugs: ['rd-calculator', 'compound-interest-calculator', 'sip-calculator'],
    faqs: [
      {
        question: 'How is FD maturity calculated?',
        answer: 'A = P × (1 + r/n)^(n × t), where P is the deposit, r is the annual rate, n is the compounding frequency per year, and t is the tenure in years. Interest earned is Maturity Value minus Principal.'
      },
      {
        question: 'How does compounding frequency affect FD returns?',
        answer: 'More frequent compounding (e.g., quarterly) credits interest sooner, so interest itself earns interest, slightly increasing maturity value versus annual compounding.'
      },
      {
        question: 'Is FD interest taxable?',
        answer: 'Yes. Interest earned on fixed deposits is taxable as per your income slab, and banks may deduct TDS if interest exceeds the specified threshold.'
      },
      {
        question: 'Does the calculator assume a fixed rate?',
        answer: 'Yes. It assumes the interest rate stays fixed throughout the tenure; premature withdrawal penalties are not included.'
      },
      {
        question: 'Can I choose the compounding frequency?',
        answer: 'Yes. Choose quarterly, half-yearly, or annual compounding to match your bank\'s terms.'
      }
    ]
  },

  // ============================================================================
  // 1. Finance & Money — RD Calculator
  // ============================================================================
  {
    id: 'rd-calculator',
    slug: 'rd-calculator',
    title: 'RD Calculator',
    shortDescription: 'Calculate recurring deposit maturity value, total amount deposited, and interest earned over the tenure.',
    fullDescription: 'Plan your recurring deposit (RD) savings. Enter your monthly deposit, interest rate, and tenure to see the total amount deposited, the interest earned, and the final maturity value.',
    categoryId: 'finance',
    categoryName: 'Finance & Money Calculators',
    inputs: [
      { name: 'monthlyDeposit', label: 'Monthly Deposit', type: 'number', defaultValue: 5000, min: 100, max: 1000000, step: 100, unit: '₹' },
      { name: 'interestRate', label: 'Annual Interest Rate', type: 'number', defaultValue: 7, min: 1, max: 15, step: 0.25, unit: '%' },
      { name: 'tenureYears', label: 'Tenure', type: 'number', defaultValue: 5, min: 1, max: 10, step: 1, unit: 'Years' },
      { name: 'compoundingFrequency', label: 'Compounding Frequency', type: 'select', defaultValue: 4, options: [
        { label: 'Quarterly', value: 4 },
        { label: 'Half-Yearly', value: 2 },
        { label: 'Annually', value: 1 }
      ] }
    ],
    formula: 'M = P × ([(1 + i)^n − 1] / i) × (1 + i)',
    formulaExplanation: 'P = monthly deposit, i = annual rate ÷ 12 ÷ 100 (monthly rate), n = tenure in years × 12 (number of deposits). Treats each monthly deposit as an instalment compounded monthly.',
    example: '₹5,000 monthly deposit at 7% p.a. for 5 years: total deposited ₹3,00,000, estimated maturity value ≈ ₹3,60,053, interest earned ≈ ₹60,053.',
    limitations: 'Assumes a constant interest rate and monthly compounding. Banks may compound RD interest quarterly, which can produce slightly different results.',
    relatedCalculatorSlugs: ['fd-calculator', 'sip-calculator', 'compound-interest-calculator'],
    faqs: [
      {
        question: 'What is an RD and how is maturity calculated?',
        answer: 'A Recurring Deposit (RD) lets you deposit a fixed sum monthly. Maturity uses M = P × ([(1 + i)^n − 1] / i) × (1 + i), where P is the monthly deposit, i is the monthly rate, and n is the number of deposits.'
      },
      {
        question: 'RD vs SIP — what is the difference?',
        answer: 'An RD is a fixed-income bank deposit with guaranteed interest. An SIP invests in mutual funds where returns are market-linked.'
      },
      {
        question: 'Does the calculator assume a fixed rate and monthly compounding?',
        answer: 'Yes. It assumes a constant interest rate and monthly compounding; banks may compound quarterly, which can give slightly different results.'
      },
      {
        question: 'Can I choose the compounding frequency?',
        answer: 'Yes. Choose quarterly, half-yearly, or annual compounding to match your bank\'s terms.'
      },
      {
        question: 'Is the maturity amount guaranteed?',
        answer: 'For a bank RD it is generally fixed at the booked rate, but the calculator result is an estimate based on the rate you enter.'
      }
    ]
  },

  // ============================================================================
  // 1. Finance & Money — Retirement Calculator
  // ============================================================================
  {
    id: 'retirement-calculator',
    slug: 'retirement-calculator',
    title: 'Retirement Calculator',
    shortDescription: 'Estimate retirement corpus needed and monthly savings required to retire comfortably.',
    fullDescription: 'Plan your retirement with confidence. Calculate the retirement nest egg you need based on your current age, target retirement age, existing savings, monthly contributions, expected investment returns, and inflation. See whether you are on track and how much more you need to save each month to maintain your lifestyle after retirement.',
    categoryId: 'finance',
    categoryName: 'Finance & Money Calculators',
    isRecentlyAdded: true,
    inputs: [
      { name: 'currentAge', label: 'Current Age', type: 'number', defaultValue: 30, min: 18, max: 70, step: 1, unit: 'Years' },
      { name: 'retirementAge', label: 'Target Retirement Age', type: 'number', defaultValue: 60, min: 40, max: 75, step: 1, unit: 'Years' },
      { name: 'currentSavings', label: 'Current Retirement Savings', type: 'number', defaultValue: 500000, min: 0, max: 100000000, step: 10000, unit: '₹' },
      { name: 'monthlyContribution', label: 'Monthly Contribution', type: 'number', defaultValue: 10000, min: 0, max: 1000000, step: 500, unit: '₹' },
      { name: 'expectedReturn', label: 'Expected Annual Return', type: 'number', defaultValue: 10, min: 1, max: 20, step: 0.5, unit: '%' },
      { name: 'inflationRate', label: 'Expected Inflation Rate', type: 'number', defaultValue: 6, min: 0, max: 15, step: 0.5, unit: '%' },
      { name: 'annualExpense', label: 'Annual Expense at Retirement (today\'s value)', type: 'number', defaultValue: 600000, min: 120000, max: 50000000, step: 10000, unit: '₹' }
    ],
    formula: 'Retirement Corpus = Annual Expense ÷ 0.04 (4% Rule) | Future Value = P×(1+r)^n + C×[((1+r)^n − 1)/r]×(1+r)',
    formulaExplanation: 'Retirement corpus target uses the 4% safe withdrawal rule (corpus = annual expense ÷ 0.04). Future value compounds current savings and monthly contributions at the expected annual return. Inflation adjusts future annual expenses to retirement-year purchasing power.',
    example: 'Age 30 retiring at 60 with ₹5,00,000 savings, ₹10,000 monthly contribution, 10% expected return, 6% inflation: corpus needed ≈ ₹3.4 crore; projected corpus ≈ ₹3.7 crore — slightly on track.',
    limitations: 'Assumes constant returns and inflation. Does not account for taxes, medical emergencies, lifestyle changes, currency devaluation, or pension/Social Security income.',
    relatedCalculatorSlugs: ['compound-interest-calculator', 'sip-calculator', 'investment-calculator', 'emi-calculator'],
    seoTitle: 'Retirement Calculator – Retirement Corpus & Savings Plan | Calci4U',
    seoDescription: 'Estimate retirement corpus needed and monthly savings required to retire comfortably. Calculate your nest egg goal based on current age, target retirement age, existing savings, and expected returns.',
    faqs: [
      {
        question: 'What is the 4% rule in retirement planning?',
        answer: 'The 4% rule suggests you can safely withdraw 4% of your retirement corpus in the first year of retirement, adjusting for inflation thereafter, with a high probability of the money lasting 30 years.'
      },
      {
        question: 'How does inflation affect retirement planning?',
        answer: 'Inflation reduces purchasing power over time. A ₹6,00,000 annual expense today may require significantly more in 20 years at 6% inflation, substantially increasing the corpus needed.'
      },
      {
        question: 'Should I include my EPF/PPF in current savings?',
        answer: 'Yes. Include all retirement-dedicated savings (EPF, PPF, mutual funds, NPS) in current savings for an accurate on-track assessment.'
      },
      {
        question: 'What does the calculator not account for?',
        answer: 'It assumes constant returns and inflation, and does not include taxes, medical emergencies, lifestyle changes, or pension/Social Security income.'
      },
      {
        question: 'Is the result a guarantee?',
        answer: 'No. It is a planning estimate based on the figures and assumptions you provide.'
      }
    ]
  },

  // ============================================================================
  // 2. Mathematics — Percentage Increase Calculator
  // ============================================================================
  {
    id: 'percentage-increase-calculator',
    slug: 'percentage-increase-calculator',
    title: 'Percentage Increase Calculator',
    shortDescription: 'Calculate percentage increase or decrease between two values with step-by-step working.',
    fullDescription: 'Find the percentage change from an original value to a new value. Useful for price changes, marks improvement, salary hikes, and growth tracking. The result shows whether the change is an increase or decrease.',
    categoryId: 'mathematics',
    categoryName: 'Mathematics Calculators',
    inputs: [
      { name: 'originalValue', label: 'Original Value', type: 'number', defaultValue: 200, min: -100000000, max: 100000000, step: 0.01 },
      { name: 'newValue', label: 'New Value', type: 'number', defaultValue: 250, min: -100000000, max: 100000000, step: 0.01 }
    ],
    formula: 'Percentage Change = ((New Value − Original Value) ÷ |Original Value|) × 100',
    formulaExplanation: 'Subtract the original value from the new value, divide by the absolute original value, and multiply by 100. A positive result is an increase; a negative result is a decrease.',
    example: 'A price rising from ₹200 to ₹250: ((250 − 200) ÷ 200) × 100 = 25% increase.',
    limitations: 'The original value cannot be zero (division by zero is undefined). Negative original values use the absolute value in the denominator.',
    relatedCalculatorSlugs: ['percentage-calculator', 'marks-percentage-calculator', 'profit-margin-calculator', 'percentage-decrease-calculator', 'percent-change-calculator'],
    faqs: [
      {
        question: 'How is percentage change calculated?',
        answer: 'Percentage Change = ((New Value − Original Value) ÷ |Original Value|) × 100. A positive result is an increase; a negative result is a decrease.'
      },
      {
        question: 'What if the new value is lower than the original?',
        answer: 'The result is a percentage decrease.'
      },
      {
        question: 'Can I use this for salary hikes?',
        answer: 'Yes — enter your old salary as the original value and the new salary as the new value.'
      },
      {
        question: 'Can the original value be zero?',
        answer: 'No. Division by zero is undefined, so the original value cannot be zero.'
      },
      {
        question: 'Are negative values supported?',
        answer: 'Yes. Negative original values use the absolute value in the denominator so the percentage change is still computable.'
      }
    ]
  },

  // ============================================================================
  // 2. Mathematics — Fraction Calculator
  // ============================================================================
  {
    id: 'fraction-calculator',
    slug: 'fraction-calculator',
    title: 'Fraction Calculator',
    shortDescription: 'Add, subtract, multiply, and divide any number of fractions with exact results, step-by-step working, and visual learning aids.',
    fullDescription: 'Build equations with as many fraction terms as you need — proper fractions, improper fractions, mixed numbers, whole numbers, decimals, and negatives — combined with addition, subtraction, multiplication, and division. Calculations use exact rational arithmetic (no floating-point rounding), respect standard operator precedence and parentheses, and are simplified automatically with the greatest common divisor. Every result shows the simplified fraction, mixed number, decimal value, and percentage, along with a detailed step-by-step solution and optional visual fraction models.',
    categoryId: 'mathematics',
    categoryName: 'Mathematics Calculators',
    isPopular: true,
    isRecommended: true,
    inputs: [
      { name: 'numeratorA', label: 'First Fraction — Numerator', type: 'number', defaultValue: 1, min: -1000000, max: 1000000, step: 1 },
      { name: 'denominatorA', label: 'First Fraction — Denominator', type: 'number', defaultValue: 2, min: -1000000, max: 1000000, step: 1 },
      { name: 'numeratorB', label: 'Second Fraction — Numerator', type: 'number', defaultValue: 1, min: -1000000, max: 1000000, step: 1 },
      { name: 'denominatorB', label: 'Second Fraction — Denominator', type: 'number', defaultValue: 3, min: -1000000, max: 1000000, step: 1 },
      { name: 'operation', label: 'Operation', type: 'select', defaultValue: 'add', options: [
        { label: 'Addition', value: 'add' },
        { label: 'Subtraction', value: 'subtract' },
        { label: 'Multiplication', value: 'multiply' },
        { label: 'Division', value: 'divide' }
      ] }
    ],
    formula: 'Expressions are evaluated with standard precedence: parentheses first, then multiplication and division (left to right), then addition and subtraction (left to right). Every fraction is reduced to lowest terms using the greatest common divisor (GCD), and common denominators use the least common multiple (LCM).',
    formulaExplanation: 'Example: 1/2 + 1/3 × 3/4 is calculated as 1/2 + (1/3 × 3/4) = 1/2 + 1/4 = 3/4. Addition and subtraction convert fractions to equivalent fractions with the least common denominator before combining numerators. Division multiplies by the reciprocal.',
    example: '1/2 + 1/3 = 5/6 ≈ 0.8333… (83.33…%). Try (1/2 + 1/3) × 3/4 = 5/8 to see parentheses and precedence in action.',
    limitations: 'Denominators cannot be zero, and division by zero is undefined. All arithmetic is exact with arbitrarily large integers; decimal and percentage displays round repeating values and show an ellipsis (…).',
    seoTitle: 'Fraction Calculator – Add, Subtract, Multiply & Divide Fractions | Calci4U',
    seoDescription: 'Calculate sums, differences, products and quotients of any number of fractions with exact results. Shows simplified fractions, mixed numbers, decimals, percentages and step-by-step working.',
    relatedCalculatorSlugs: ['percentage-calculator', 'lcm-gcd-calculator', 'average-calculator'],
    howItWorks: 'Enter fraction terms directly as stacked numerators over denominators, choose an operator between each term, and add as many terms as you like. The calculator parses the full expression, respects parentheses and operator precedence, and computes with exact rational arithmetic. Every step — common denominators, reciprocals, simplification by GCD — is shown in the detailed solution.',
    useCases: ['Adding or subtracting multiple fractions with different denominators', 'Multiplying and dividing proper, improper, and mixed fractions', 'Converting between fractions, mixed numbers, decimals, and percentages', 'Checking homework and showing the full mathematical working'],
    faqs: [
      {
        question: 'How many fractions can I calculate at once?',
        answer: 'As many as you need. The equation builder lets you add, remove, and reorder an unlimited number of fraction terms, each with its own operator.'
      },
      {
        question: 'Are the results exact?',
        answer: 'Yes. All fraction arithmetic is performed with exact integer numerators and denominators, so there is no floating-point rounding error. Results are simplified to lowest terms automatically.'
      },
      {
        question: 'Does it handle mixed numbers and decimals?',
        answer: 'Yes. You can enter whole numbers, mixed numbers (e.g. 1 3/4), negative fractions, and decimal values. Results are shown as a simplified fraction, mixed number, decimal, and percentage.'
      },
      {
        question: 'What about parentheses and order of operations?',
        answer: 'Parentheses are evaluated first, then multiplication and division from left to right, then addition and subtraction from left to right — exactly as in standard mathematics.'
      },
      {
        question: 'What happens if a denominator is zero?',
        answer: 'A denominator of zero (or division by zero) is invalid and the calculator shows a clear error instead of a misleading result.'
      }
    ]
  },

  // ============================================================================
  // 3. Everyday Life — Time Calculator
  // ============================================================================
  {
    id: 'time-calculator',
    slug: 'time-calculator',
    title: 'Time Calculator',
    shortDescription: 'Add or subtract time durations in hours, minutes, and seconds.',
    fullDescription: 'Add or subtract two time durations (HH:MM:SS). Ideal for tracking work hours, cooking times, workout durations, or project time estimates. Results show the total time and its equivalent in minutes and seconds.',
    categoryId: 'everyday-life',
    categoryName: 'Everyday Life Calculators',
    inputs: [
      { name: 'hours1', label: 'First Duration — Hours', type: 'number', defaultValue: 2, min: 0, max: 10000, step: 1, unit: 'Hours' },
      { name: 'minutes1', label: 'First Duration — Minutes', type: 'number', defaultValue: 30, min: 0, max: 59, step: 1, unit: 'Min' },
      { name: 'seconds1', label: 'First Duration — Seconds', type: 'number', defaultValue: 0, min: 0, max: 59, step: 1, unit: 'Sec' },
      { name: 'operation', label: 'Operation', type: 'select', defaultValue: 'add', options: [
        { label: 'Add', value: 'add' },
        { label: 'Subtract', value: 'subtract' }
      ] },
      { name: 'hours2', label: 'Second Duration — Hours', type: 'number', defaultValue: 1, min: 0, max: 10000, step: 1, unit: 'Hours' },
      { name: 'minutes2', label: 'Second Duration — Minutes', type: 'number', defaultValue: 45, min: 0, max: 59, step: 1, unit: 'Min' },
      { name: 'seconds2', label: 'Second Duration — Seconds', type: 'number', defaultValue: 0, min: 0, max: 59, step: 1, unit: 'Sec' }
    ],
    formula: 'Total Seconds = (Hours × 3600) + (Minutes × 60) + Seconds',
    formulaExplanation: 'Both durations are converted to seconds, added or subtracted, then converted back into hours, minutes, and seconds.',
    example: '2 hours 30 minutes + 1 hour 45 minutes = 4 hours 15 minutes (15,300 seconds).',
    limitations: 'Subtraction that results in a negative duration is clamped to zero.',
    relatedCalculatorSlugs: ['hours-calculator', 'age-calculator', 'date-difference-calculator'],
    faqs: [
      {
        question: 'How do I add or subtract time durations?',
        answer: 'Enter two durations in hours, minutes, and seconds, choose Add or Subtract, and the calculator converts both to seconds, combines them, and converts the result back into hours, minutes, and seconds.'
      },
      {
        question: 'Can I subtract a longer duration from a shorter one?',
        answer: 'The result is clamped to zero; negative durations are not shown.'
      },
      {
        question: 'What units can I enter?',
        answer: 'Hours, minutes, and seconds for each of the two durations.'
      },
      {
        question: 'Is the result shown in other units too?',
        answer: 'Yes. The result is shown in hours, minutes, seconds, and its total equivalent in seconds.'
      },
      {
        question: 'What is it useful for?',
        answer: 'Tracking work hours, cooking times, workout durations, or project time estimates.'
      }
    ]
  },

  // ============================================================================
  // 3. Everyday Life — Hours Calculator
  // ============================================================================
  {
    id: 'hours-calculator',
    slug: 'hours-calculator',
    title: 'Hour Calculator',
    shortDescription: 'Calculate hours and minutes between two clock times, with optional break deduction.',
    fullDescription: 'Find the exact duration between a start time and end time. Deduct break time (e.g., lunch) to get net working hours. Useful for timesheets, shift planning, and work-hour tracking.',
    categoryId: 'everyday-life',
    categoryName: 'Everyday Life Calculators',
    urlPath: '/hour-calculator/',
    inputs: [
      { name: 'startTime', label: 'Start Time', type: 'time', defaultValue: '09:00' },
      { name: 'endTime', label: 'End Time', type: 'time', defaultValue: '17:00' },
      { name: 'breakMinutes', label: 'Break Duration', type: 'number', defaultValue: 30, min: 0, max: 480, step: 5, unit: 'Minutes' }
    ],
    formula: 'Duration = End Time − Start Time − Break Time',
    formulaExplanation: 'Both clock times are converted to minutes from midnight. If the end time is earlier than the start time, it is treated as running past midnight (next day). Break minutes are subtracted from the raw duration.',
    example: '9:00 AM to 5:00 PM with a 30-minute break = 7 hours 30 minutes (7.50 hours).',
    limitations: 'Assumes a single continuous shift spanning at most 24 hours. Overnight shifts roll over to the next day.',
    seoTitle: 'Hour Calculator – Calculate Hours Between Two Times | Calci4U',
    seoDescription: 'Calculate hours between two times, subtract breaks, and get net working hours in hours, minutes, and decimal format. Free and overnight-shift ready.',
    howItWorks: 'Enter your start time and end time, then optionally enter a break duration. The calculator finds the total time between the two clock times, subtracts unpaid break time, and shows net working hours in hours-minutes and decimal hours. End times earlier than the start time are treated as overnight shifts rolling past midnight. Add an hourly rate to estimate earnings, with optional overtime.',
    useCases: ['Tracking daily work hours for timesheets', 'Calculating shift duration including overnight shifts', 'Estimating earnings from hourly rate and hours worked', 'Deducting paid or unpaid lunch breaks from work time'],
    relatedCalculatorSlugs: ['time-calculator', 'working-days-calculator', 'date-difference-calculator', 'salary-calculator'],
    faqs: [
      {
        question: 'How do I calculate working hours?',
        answer: 'Enter your start time and end time, then your break duration. The calculator subtracts the break from the total time between the two clock times to give your net working hours.'
      },
      {
        question: 'How do I calculate hours between two times?',
        answer: 'Both times are converted to minutes from midnight. The difference is the raw duration; subtract any unpaid break to get net working hours.'
      },
      {
        question: 'How do I subtract lunch breaks?',
        answer: 'Enter your lunch duration in the Break Duration field. An unpaid break is deducted from your shift; a paid break counts as paid time.'
      },
      {
        question: 'How do I calculate hours worked overnight?',
        answer: 'Enter an end time earlier than the start time (for example, 10:00 PM to 6:00 AM). The calculator treats it as a shift that runs past midnight into the next day.'
      },
      {
        question: 'How do I calculate hourly pay?',
        answer: 'Enter your hourly pay rate. The calculator multiplies your payable hours by the hourly rate to estimate your total earnings.'
      }
    ]
  },

  // ============================================================================
  // 4. Education — GPA Calculator
  // ============================================================================
  {
    id: 'gpa-calculator',
    slug: 'gpa-calculator',
    title: 'GPA Calculator',
    shortDescription: 'Weighted GPA calculator: enter course grades and credits to get your GPA, percentage equivalent, and the average you need on remaining credits to hit a target.',
    fullDescription: 'Free GPA calculator for college and high-school students. Add each course with its letter grade and credit hours, choose your institution\'s grading scale (4.0, 4.0 with +/-, 10.0, or 5.0), and see your weighted grade point average, its percentage equivalent, a course-by-course breakdown, and exactly what average you need on future credits to reach a target GPA.',
    categoryId: 'education',
    categoryName: 'Education Calculators',
    isPopular: true,
    isRecommended: true,
    inputs: [
      { name: 'gradingScale', label: 'Grading Scale', type: 'select', defaultValue: 'scale-4.0-pm', options: [
        { label: '4.0 Scale with +/-', value: 'scale-4.0-pm' },
        { label: '4.0 Scale (Standard)', value: 'scale-4.0' },
        { label: '10.0 Scale', value: 'scale-10.0' },
        { label: '5.0 Scale', value: 'scale-5.0' }
      ] },
      { name: 'courseEntries', label: 'Courses (Grade: Credits)', type: 'text', defaultValue: 'A: 3, B+: 4, A-: 3, B: 3', helpText: 'Enter comma-separated pairs like A: 3, B+: 4, C: 3' },
      { name: 'targetGpa', label: 'Target GPA (optional)', type: 'number', defaultValue: 3.5, min: 0, max: 4, step: 0.01 },
      { name: 'futureCredits', label: 'Future Credits Remaining', type: 'number', defaultValue: 15, min: 0, max: 300, step: 1, helpText: 'Credits still to complete in your programme' }
    ],
    formula: 'GPA = Σ(Grade Points × Credits) ÷ Σ Credits  |  Required Avg = [Target × (Done + Remaining) − Earned Quality] ÷ Remaining Credits',
    formulaExplanation: 'Each letter grade is converted to grade points on the selected scale, multiplied by the course credits to get quality points. Sum every course\'s quality points and divide by total credits for the GPA. The target planner isolates the average grade point per remaining credit needed to finish with your desired GPA.',
    example: 'Calculus (A, 4 cr), Physics (B+, 4 cr), Chemistry (A−, 3 cr), Elective (B, 3 cr) on the 4.0 +/- scale → (4.0×4 + 3.3×4 + 3.7×3 + 3.0×3) ÷ 14 = 49.3 ÷ 14 = 3.52 GPA.',
    limitations: 'Grade-to-point mappings follow common conventions; some universities use different mappings. The percentage equivalent assumes the GPA is a fraction of the scale maximum and may differ from your institution\'s official conversion.',
    seoTitle: 'GPA Calculator – Weighted Grade Point Average & Target Planner | Calci4U',
    seoDescription: 'Free GPA calculator. Enter course grades and credits to get your weighted grade point average, percentage equivalent, and exactly what average you need on remaining credits to reach your target GPA.',
    relatedCalculatorSlugs: ['cgpa-calculator', 'grade-calculator', 'marks-percentage-calculator', 'cgpa-to-percentage-calculator'],
    howItWorks: 'The calculator converts each letter grade into grade points using your chosen scale, multiplies by the course\'s credit hours, and sums the quality points across all courses. Dividing that sum by total credits gives your credit-weighted GPA, and dividing by the scale maximum gives a percentage equivalent.',
    useCases: [
      'Computing a semester or term GPA from course grades and credits',
      'Checking your standing against a scholarship or honours GPA threshold',
      'Planning what average you need on remaining credits to reach a target GPA',
      'Comparing weighted GPAs across different grading scales'
    ],
    faqs: [
      {
        question: 'What is a weighted GPA?',
        answer: 'A weighted GPA multiplies each course\'s grade points by its credits, so a 4-credit course counts twice as much as a 2-credit course. This GPA calculator is credit-weighted.'
      },
      {
        question: 'Which grading scale should I choose?',
        answer: 'Pick the scale your institution uses. Most US universities use a 4.0 scale (with or without +/-); many Indian universities use a 10.0 scale. Changing the scale relabels the grades without changing your credits.'
      },
      {
        question: 'How do I calculate the GPA I need on remaining courses?',
        answer: 'Enter your target GPA and the credits you still have left. The planner works out the average grade point per remaining credit required, and the lowest single letter grade that still clears your target.'
      },
      {
        question: 'How is GPA different from CGPA?',
        answer: 'GPA usually refers to one term or semester; CGPA is the cumulative average across your whole programme. Use the CGPA calculator to combine multiple semester GPAs.'
      },
      {
        question: 'Is my data saved?',
        answer: 'No. Calculations run in your browser; nothing is uploaded.'
      }
    ]
  },

  // ============================================================================
  // 4. Education — CGPA to Percentage Calculator
  // ============================================================================
  {
    id: 'cgpa-to-percentage-calculator',
    slug: 'cgpa-to-percentage-calculator',
    title: 'CGPA to Percentage Calculator',
    shortDescription: 'Convert CGPA to percentage using configurable scales and multipliers (CBSE/AICTE, 4.0, 7.0, 5.0, or custom).',
    fullDescription: 'Convert your Cumulative Grade Point Average (CGPA) into an equivalent percentage. Select your university\'s scale and multiplier — including the CBSE/AICTE 9.5× rule — so the conversion matches your institution\'s guidelines.',
    categoryId: 'education',
    categoryName: 'Education Calculators',
    inputs: [
      { name: 'cgpa', label: 'CGPA', type: 'number', defaultValue: 8.4, min: 0, max: 10, step: 0.1 },
      { name: 'gradingScale', label: 'Grading Scale', type: 'select', defaultValue: 'scale-10.0-cbse', options: [
        { label: '10.0 Scale × 9.5 (CBSE/AICTE)', value: 'scale-10.0-cbse' },
        { label: '10.0 Scale × 10', value: 'scale-10.0-x10' },
        { label: '4.0 Scale', value: 'scale-4.0' },
        { label: '7.0 Scale', value: 'scale-7.0' },
        { label: '5.0 Scale', value: 'scale-5.0' },
        { label: 'Custom Multiplier', value: 'custom' }
      ] },
      { name: 'customMultiplier', label: 'Custom Multiplier', type: 'number', defaultValue: 9.5, min: 0.1, max: 50, step: 0.1, helpText: 'Used only when Custom Multiplier scale is selected' }
    ],
    formula: 'Percentage = CGPA × Multiplier (scale-dependent)',
    formulaExplanation: 'CBSE/AICTE: Percentage = CGPA × 9.5. Other scales convert CGPA to a percentage of the maximum: (CGPA ÷ Scale Max) × 100. Custom uses your entered multiplier.',
    example: 'CGPA 8.4 on the 10.0 CBSE/AICTE scale → 8.4 × 9.5 = 79.8% (First Class with Distinction).',
    limitations: 'Some universities use their own conversion formula. Verify with your official transcript or academic handbook.',
    relatedCalculatorSlugs: ['gpa-calculator', 'cgpa-calculator', 'marks-percentage-calculator'],
    faqs: [
      {
        question: 'How is CGPA converted to percentage?',
        answer: 'Percentage = CGPA × Multiplier, where the multiplier depends on your chosen scale. For CBSE/AICTE it is CGPA × 9.5.'
      },
      {
        question: 'Why does CBSE multiply by 9.5?',
        answer: 'The 9.5 multiplier was derived from the average percentage of candidates scoring between 91 and 100 marks.'
      },
      {
        question: 'Is 79.8% First Class with Distinction?',
        answer: 'Under common Indian classifications, 75%+ is First Class with Distinction; classifications vary by university.'
      },
      {
        question: 'What if my university uses a different conversion?',
        answer: 'Choose the Custom Multiplier scale and enter the factor your institution uses.'
      },
      {
        question: 'Are the results official?',
        answer: 'No. Some universities use their own conversion formula; verify with your official transcript or academic handbook.'
      }
    ]
  },

  // ============================================================================
  // 3. Everyday Life — Fuel Mileage Calculator
  // ============================================================================
  {
    id: 'fuel-mileage-calculator',
    slug: 'fuel-mileage-calculator',
    title: 'Fuel Mileage Calculator',
    shortDescription: 'Calculate vehicle fuel mileage (km per litre), consumption per 100 km, and fuel cost per kilometre.',
    fullDescription: 'Find your car or bike\'s real-world mileage from the distance travelled and fuel consumed. Also see fuel consumption in litres per 100 km and the cost per kilometre at current fuel prices.',
    categoryId: 'everyday-life',
    categoryName: 'Everyday Life Calculators',
    inputs: [
      { name: 'distanceKm', label: 'Distance Travelled', type: 'number', defaultValue: 350, min: 1, max: 100000, step: 10, unit: 'km' },
      { name: 'fuelConsumed', label: 'Fuel Consumed', type: 'number', defaultValue: 22, min: 0.1, max: 100000, step: 0.1, unit: 'Litres' },
      { name: 'fuelPrice', label: 'Fuel Price per Litre', type: 'number', defaultValue: 102, min: 1, max: 500, step: 1, unit: '₹' }
    ],
    formula: 'Mileage = Distance ÷ Fuel Consumed  |  Consumption = (Fuel Consumed ÷ Distance) × 100  |  Cost per km = (Fuel Consumed × Price) ÷ Distance',
    formulaExplanation: 'Kilometres per litre shows distance travelled per litre of fuel. Litres per 100 km is the international consumption metric. Cost per kilometre divides total fuel spend by distance travelled.',
    example: '350 km travelled on 22 litres of fuel at ₹102/litre → mileage ≈ 15.91 km/L (≈ 6.29 L/100 km), cost ≈ ₹6.41 per km.',
    limitations: 'Real-world mileage varies with driving conditions, traffic, vehicle load, and maintenance.',
    relatedCalculatorSlugs: ['fuel-cost-calculator', 'electricity-bill-calculator'],
    faqs: [
      {
        question: 'How is fuel mileage calculated?',
        answer: 'Mileage = Distance Travelled ÷ Fuel Consumed. The calculator also shows consumption in litres per 100 km and cost per kilometre at current fuel prices.'
      },
      {
        question: 'How is km/L different from L/100km?',
        answer: 'km/L is distance per unit fuel (higher is better); L/100km is fuel per fixed distance (lower is better).'
      },
      {
        question: 'What affects real-world mileage?',
        answer: 'Driving conditions, traffic, air conditioning, vehicle load, and maintenance all change real-world fuel economy versus the rated figure.'
      },
      {
        question: 'How do I get cost per kilometre?',
        answer: 'Cost per km = (Fuel Consumed × Price per Litre) ÷ Distance Travelled.'
      },
      {
        question: 'Is the mileage exact?',
        answer: 'No. It is a real-world estimate; actual figures vary with how and where you drive.'
      }
    ]
  },

  // ============================================================================
  // 2. Age & Date — Age Difference Calculator
  // ============================================================================
  {
    id: 'age-difference-calculator',
    slug: 'age-difference-calculator',
    title: 'Age Difference Calculator',
    shortDescription: 'Calculate the exact age difference between two people in years, months, and days.',
    fullDescription: 'Enter two dates of birth to find the exact age gap between two people. The result shows who is older, the difference in years/months/days, and the total days between the birth dates.',
    categoryId: 'age-date',
    categoryName: 'Age & Date Calculators',
    inputs: [
      { name: 'dob1', label: 'Person A — Date of Birth', type: 'date', defaultValue: '1995-01-01' },
      { name: 'dob2', label: 'Person B — Date of Birth', type: 'date', defaultValue: '2000-03-15' }
    ],
    formula: 'Age Difference = Calendar-aware difference between the two dates of birth',
    formulaExplanation: 'The difference is computed calendar-aware (accounting for varying month lengths and leap years) and expressed in years, months, and days, plus total days between the dates.',
    example: 'Person A born on 1 January 1995 and Person B born on 15 March 2000 → Person A is older by 5 years, 2 months, and 14 days.',
    limitations: 'Both dates must be valid dates not in the future. The result is the difference between birth dates, not current ages.',
    relatedCalculatorSlugs: ['age-calculator', 'date-difference-calculator', 'working-days-calculator'],
    faqs: [
      {
        question: 'How is the age difference calculated?',
        answer: 'It finds the calendar-aware difference between two dates of birth, expressed in years, months, and days, plus total days between the dates. Leap years and varying month lengths are handled.'
      },
      {
        question: 'Does it account for leap years?',
        answer: 'Yes, the calendar-aware calculation handles leap years and varying month lengths.'
      },
      {
        question: 'Does it show who is older?',
        answer: 'Yes. The result identifies the older person and the gap between their birth dates.'
      },
      {
        question: 'Can I enter future dates?',
        answer: 'No. Both dates must be valid and not in the future.'
      },
      {
        question: 'Is this the same as current age difference?',
        answer: 'No. It shows the difference between the two birth dates, not their current ages.'
      }
    ]
  },
  {
    id: 'scientific-calculator',
    slug: 'scientific-calculator',
    title: 'Scientific Calculator',
    shortDescription: 'Evaluate advanced mathematical expressions with trigonometric, logarithmic, exponential, and algebraic functions.',
    fullDescription: 'A browser-based scientific calculator supporting sin, cos, tan, log, ln, square roots, powers, factorials, and constants (π, e). Toggle between degrees and radians for trigonometric calculations. Results update live as you type.',
    categoryId: 'mathematics',
    categoryName: 'Mathematics Calculators',
    inputs: [
      { name: 'expression', label: 'Expression', type: 'text', defaultValue: 'sin(30) + log(100)', helpText: 'Use sin, cos, tan, log, ln, sqrt, ^, !, π, e, and parentheses' },
      { name: 'angleMode', label: 'Angle Mode', type: 'select', defaultValue: 'DEG', options: [
        { label: 'Degrees (DEG)', value: 'DEG' },
        { label: 'Radians (RAD)', value: 'RAD' }
      ] }
    ],
    formula: 'Expression parser: sin/cos/tan (DEG/RAD), log₁₀, ln, eˣ, √, xʸ, x², x³, n!, |x|, π, e',
    formulaExplanation: 'Parses standard infix mathematical expressions with operator precedence, parentheses, implicit multiplication, and unary minus. Trigonometric functions respect the selected angle mode.',
    example: 'sin(30°) + log(100) = 0.5 + 2 = 2.5 | √144 = 12 | 5! = 120',
    limitations: 'Real-valued domain only: log/ln require positive arguments, sqrt requires non-negative input, factorial requires non-negative integers. Division by zero returns an error.',
    relatedCalculatorSlugs: ['square-root-calculator', 'percentage-calculator', 'average-calculator'],
    faqs: [
      {
        question: 'What functions are supported?',
        answer: 'Trigonometry (sin, cos, tan, asin, acos, atan), logarithms (log base 10, ln natural), exponentials (eˣ), roots (√, ∛), powers (xʸ), factorial (n!), absolute value, and constants π and e.'
      },
      {
        question: 'How does the angle mode work?',
        answer: 'DEG interprets trigonometric inputs and outputs in degrees; RAD uses radians. Switch modes to match your problem context.'
      },
      {
        question: 'Can I use implicit multiplication?',
        answer: 'Yes, expressions like 2π, π(3+4), and 2(3+4) are automatically treated as multiplication.'
      },
      {
        question: 'Are there domain restrictions?',
        answer: 'Yes. Log and ln need positive arguments, sqrt needs non-negative input, factorial needs non-negative integers, and division by zero returns an error.'
      },
      {
        question: 'Do results update live?',
        answer: 'Yes. Results update as you type in the browser-based calculator.'
      }
    ]
  },
  {
    id: 'probability-calculator',
    slug: 'probability-calculator',
    title: 'Probability Calculator',
    shortDescription: 'Compute single-event, combined, conditional, binomial probabilities, and combinations/permutations.',
    fullDescription: 'Calculate probabilities for events, unions, intersections, conditional probabilities, binomial distributions, and combinatorics (nCr, nPr). Ideal for students and analysts working with odds and statistics.',
    categoryId: 'mathematics',
    categoryName: 'Mathematics Calculators',
    inputs: [
      { name: 'mode', label: 'Mode', type: 'select', defaultValue: 'single', options: [
        { label: 'Single Event P(A)', value: 'single' },
        { label: 'Combined P(A ∪ B)', value: 'combined' },
        { label: 'Conditional P(B \| A)', value: 'conditional' },
        { label: 'Combinations (nCr)', value: 'combinations' },
        { label: 'Permutations (nPr)', value: 'permutations' },
        { label: 'Binomial P(X=k)', value: 'binomial' }
      ] },
      { name: 'pA', label: 'P(A)', type: 'number', defaultValue: 0.4, min: 0, max: 1, step: 0.01 },
      { name: 'pB', label: 'P(B)', type: 'number', defaultValue: 0.5, min: 0, max: 1, step: 0.01 },
      { name: 'pAandB', label: 'P(A ∩ B)', type: 'number', defaultValue: 0.2, min: 0, max: 1, step: 0.01 },
      { name: 'n', label: 'n (total)', type: 'number', defaultValue: 5, min: 0, max: 1000, step: 1 },
      { name: 'r', label: 'r / k (chosen)', type: 'number', defaultValue: 2, min: 0, max: 1000, step: 1 },
      { name: 'p', label: 'p (success prob.)', type: 'number', defaultValue: 0.5, min: 0, max: 1, step: 0.01 }
    ],
    formula: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B) | P(B\|A) = P(A ∩ B) / P(A) | nCr = n!/(r!(n−r)!) | Binomial: C(n,k)·pᵏ·(1−p)^(n−k)',
    formulaExplanation: 'Supports single event, combined union, conditional probability, combinations, permutations, and binomial distribution. Each mode uses the standard probability formula with step-by-step working.',
    example: 'P(A∪B) with P(A)=0.4, P(B)=0.5, P(A∩B)=0.2 → 0.4 + 0.5 − 0.2 = 0.7 (70%).',
    limitations: 'Probabilities must be in [0, 1]. Conditional probability requires P(A) > 0. Combinations/permutations require 0 ≤ r ≤ n. Binomial requires 0 ≤ p ≤ 1 and 0 ≤ k ≤ n.',
    relatedCalculatorSlugs: ['average-calculator', 'percentage-calculator'],
    faqs: [
      {
        question: 'What probability modes does it support?',
        answer: 'Single event, combined union (P(A ∪ B)), conditional probability (P(B|A)), combinations (nCr), permutations (nPr), and binomial distribution (P(X=k)).'
      },
      {
        question: 'What is the difference between combinations and permutations?',
        answer: 'Combinations (nCr) count selections where order does not matter. Permutations (nPr) count arrangements where order matters.'
      },
      {
        question: 'How is conditional probability calculated?',
        answer: 'P(B|A) = P(A ∩ B) / P(A), the probability of B given that A has already occurred.'
      },
      {
        question: 'Are there input restrictions?',
        answer: 'Probabilities must be between 0 and 1. Conditional probability needs P(A) > 0, and combinations need 0 ≤ r ≤ n.'
      },
      {
        question: 'Can I use it for binomial probability?',
        answer: 'Yes. Select the Binomial mode and enter n trials, k successes, and the success probability p.'
      }
    ]
  },
  {
    id: 'lcm-gcd-calculator',
    slug: 'lcm-gcd-calculator',
    title: 'LCM & GCD Calculator',
    shortDescription: 'Find the Greatest Common Divisor (GCD/HCF) and Least Common Multiple (LCM) of two or more integers.',
    fullDescription: 'Computes GCD via the Euclidean algorithm and LCM for lists of positive integers. Shows prime factorization context and verifies the identity LCM × GCD = a × b for two numbers.',
    categoryId: 'mathematics',
    categoryName: 'Mathematics Calculators',
    inputs: [
      { name: 'numbers', label: 'Numbers', type: 'text', defaultValue: '12, 18', helpText: 'Positive integers separated by commas or spaces' },
      { name: 'operation', label: 'Operation', type: 'select', defaultValue: 'both', options: [
        { label: 'Both GCD & LCM', value: 'both' },
        { label: 'GCD only', value: 'gcd only' },
        { label: 'LCM only', value: 'lcm only' }
      ] }
    ],
    formula: 'gcd(a,b) via Euclidean: gcd(a,b) = gcd(b, a mod b), gcd(a,0) = a | lcm(a,b) = |a × b| / gcd(a,b)',
    formulaExplanation: 'For multiple numbers, GCD and LCM are computed iteratively (pairwise reduction). Displays Euclidean algorithm steps and verifies LCM × GCD = a × b for two-number inputs.',
    example: '12, 18 → GCD = 6, LCM = 36. Verification: 6 × 36 = 216 = 12 × 18.',
    limitations: 'Accepts positive integers only. Zero is not allowed for LCM. At least two numbers required. Very large results may exceed safe integer limits.',
    relatedCalculatorSlugs: ['ratio-calculator', 'fraction-calculator', 'percentage-calculator'],
    faqs: [
      {
        question: 'What is the difference between GCD and LCM?',
        answer: 'GCD (Greatest Common Divisor) is the largest number dividing all inputs. LCM (Least Common Multiple) is the smallest number divisible by all inputs.'
      },
      {
        question: 'Can I enter more than two numbers?',
        answer: 'Yes. Enter any count of positive integers separated by commas or spaces; GCD and LCM are computed across the whole list.'
      },
      {
        question: 'Which algorithm does it use?',
        answer: 'GCD is computed with the Euclidean algorithm, and LCM uses the identity LCM(a, b) = |a × b| ÷ GCD(a, b).'
      },
      {
        question: 'Are there input restrictions?',
        answer: 'Positive integers only. Zero is not allowed for LCM, and at least two numbers are required.'
      },
      {
        question: 'Is the LCM × GCD = a × b identity verified?',
        answer: 'Yes. For two-number inputs the calculator verifies that LCM × GCD equals the product of the two numbers.'
      }
    ]
  },
  {
    id: 'statistics-calculator',
    slug: 'statistics-calculator',
    title: 'Statistics Calculator',
    shortDescription: 'Compute descriptive statistics: mean, median, mode, variance, standard deviation, quartiles, and range.',
    fullDescription: 'Analyze numeric datasets with measures of central tendency and dispersion. Choose between sample and population variance/std deviation. Identifies quartiles, mode (including multimodal), and range.',
    categoryId: 'mathematics',
    categoryName: 'Mathematics Calculators',
    inputs: [
      { name: 'numbers', label: 'Numbers', type: 'text', defaultValue: '2, 4, 4, 4, 5, 5, 7, 9', helpText: 'Numbers separated by commas or spaces' },
      { name: 'datasetType', label: 'Dataset Type', type: 'select', defaultValue: 'sample', options: [
        { label: 'Sample', value: 'sample' },
        { label: 'Population', value: 'population' }
      ] }
    ],
    formula: 'mean = Σx/n | variance (sample) = Σ(x−x̄)²/(n−1) | variance (population) = Σ(x−μ)²/n | std dev = √variance',
    formulaExplanation: 'Computes mean, median, mode, range, variance, standard deviation, min, max, count, sum, and quartiles (Q1, Q3). Sample vs population toggle adjusts the variance denominator.',
    example: '{2, 4, 4, 4, 5, 5, 7, 9} → mean = 5, median = 4.5, mode = 4, sample std dev ≈ 2.138.',
    limitations: 'Requires at least one numeric value. Sample variance requires n ≥ 2. Non-numeric entries are ignored. All-identical values yield zero variance/std dev.',
    relatedCalculatorSlugs: ['average-calculator', 'percentage-calculator'],
    faqs: [
      {
        question: 'How is this different from the Average Calculator?',
        answer: 'The Average Calculator covers mean, median, mode, sum, count, and range. The Statistics Calculator adds variance, standard deviation (sample/population), and quartiles for distribution analysis.'
      },
      {
        question: 'When do I use sample vs population variance?',
        answer: 'Use sample when your data is a subset of a larger population (denominator n−1). Use population when you have the complete dataset (denominator n).'
      },
      {
        question: 'What statistics does it return?',
        answer: 'Mean, median, mode, range, variance, standard deviation, min, max, count, sum, and quartiles (Q1, Q3).'
      },
      {
        question: 'Are non-numeric entries allowed?',
        answer: 'No. Non-numeric entries are ignored, and at least one numeric value is required.'
      },
      {
        question: 'What happens if all values are identical?',
        answer: 'Variance and standard deviation are zero because there is no spread in the data.'
      }
    ]
  },
  {
    id: 'quadratic-equation-calculator',
    slug: 'quadratic-equation-calculator',
    title: 'Quadratic Equation Solver',
    shortDescription: 'Solve quadratic equations ax² + bx + c = 0 with real or complex roots, discriminant, and vertex.',
    fullDescription: 'Finds the roots of any quadratic equation using the quadratic formula. Classifies roots by discriminant (two real, one repeated, or complex), and computes the vertex and axis of symmetry.',
    categoryId: 'mathematics',
    categoryName: 'Mathematics Calculators',
    inputs: [
      { name: 'a', label: 'a (x² coefficient)', type: 'number', defaultValue: 1, min: -1000000, max: 1000000, step: 1 },
      { name: 'b', label: 'b (x coefficient)', type: 'number', defaultValue: -5, min: -1000000, max: 1000000, step: 1 },
      { name: 'c', label: 'c (constant)', type: 'number', defaultValue: 6, min: -1000000, max: 1000000, step: 1 }
    ],
    formula: 'x = (−b ± √(b² − 4ac)) / (2a) | D = b² − 4ac | Vertex: h = −b/(2a), k = f(h)',
    formulaExplanation: 'Computes the discriminant D to determine root nature, applies the quadratic formula for roots, and derives the vertex and axis of symmetry for graphing context.',
    example: 'x² − 5x + 6 = 0 → D = 1, roots x = 2 and x = 3, vertex (2.5, −0.25).',
    limitations: 'Coefficient a cannot be zero (not a quadratic equation). Negative discriminant yields complex roots in a ± bi format. Very large coefficients may lose precision.',
    relatedCalculatorSlugs: ['percentage-calculator', 'square-root-calculator'],
    faqs: [
      {
        question: 'How does the quadratic solver work?',
        answer: 'It solves ax² + bx + c = 0 using the quadratic formula x = (−b ± √(b² − 4ac)) / (2a) and classifies the roots by the discriminant.'
      },
      {
        question: 'What does the discriminant tell me?',
        answer: 'D > 0 gives two distinct real roots, D = 0 gives one repeated real root, and D < 0 gives two complex conjugate roots.'
      },
      {
        question: 'What if a = 0?',
        answer: 'The equation is no longer quadratic (it becomes linear). Enter a non-zero value for a.'
      },
      {
        question: 'Does it show the vertex?',
        answer: 'Yes. It computes the vertex (h = −b/(2a), k = f(h)) and axis of symmetry for graphing context.'
      },
      {
        question: 'Are complex roots supported?',
        answer: 'Yes. A negative discriminant returns complex roots in a ± bi format.'
      }
    ]
  },

  // ============================================================================
  // 9. Finance & Money — EPF Calculator
  // ============================================================================
  {
    id: 'epf-calculator',
    slug: 'epf-calculator',
    title: 'EPF Calculator',
    shortDescription: 'Estimate your EPF retirement corpus from basic salary, dearness allowance, employee and employer contributions, interest rate and remaining service.',
    fullDescription: 'Project the growth of your Employees’ Provident Fund balance until retirement. Enter your monthly basic salary and dearness allowance, current EPF balance, contribution percentages and the applicable interest rate to estimate your retirement corpus, total contributions and interest earned.',
    categoryId: 'finance',
    categoryName: 'Finance & Money Calculators',
    isPopular: true,
    isRecentlyAdded: true,
    inputs: [
      { name: 'monthlyBasic', label: 'Monthly Basic Salary', type: 'number', defaultValue: 25000, min: 0, max: 1000000, step: 500, unit: '₹' },
      { name: 'dearnessAllowance', label: 'Monthly Dearness Allowance (DA)', type: 'number', defaultValue: 0, min: 0, max: 1000000, step: 500, unit: '₹' },
      { name: 'employeeContributionPct', label: 'Employee Contribution', type: 'number', defaultValue: 12, min: 0, max: 100, step: 0.5, unit: '%' },
      { name: 'employerContributionPct', label: 'Employer Contribution', type: 'number', defaultValue: 12, min: 0, max: 100, step: 0.5, unit: '%' },
      { name: 'currentEpfBalance', label: 'Current EPF Balance', type: 'number', defaultValue: 100000, min: 0, max: 100000000, step: 5000, unit: '₹' },
      { name: 'annualInterestRate', label: 'Annual Interest Rate', type: 'number', defaultValue: 8.25, min: 0, max: 20, step: 0.05, unit: '%', helpText: 'EPF interest rate declared for the financial year' },
      { name: 'remainingYears', label: 'Remaining Employment Years', type: 'number', defaultValue: 25, min: 0, max: 45, step: 1, unit: 'Years' }
    ],
    formula: 'Corpus = PV × (1 + r/12)^(12n) + C × [((1 + r/12)^(12n) − 1) ÷ (r/12)] × (1 + r/12)',
    formulaExplanation: 'PV is the current EPF balance, C is the combined monthly employee + employer contribution, r is the annual interest rate and n is the remaining years of service. Contributions are assumed to be made monthly and interest is compounded monthly.',
    example: 'Basic ₹25,000, DA ₹0, 12% + 12% contributions (₹6,000/month), current balance ₹1,00,000, 8.25% interest and 25 years of service gives an estimated retirement corpus of approximately ₹67.6 lakh.',
    limitations: 'Assumes a constant interest rate, uninterrupted service and monthly contributions on the full basic + DA. Statutory EPF coverage applies to establishments with 20 or more employees and a ₹15,000 monthly wage ceiling for mandatory membership; higher contributions are voluntary. Employer EPS bifurcation, withdrawals and transfers are not modelled.',
    relatedCalculatorSlugs: ['pf-calculator', 'ppf-calculator', 'nps-calculator', 'gratuity-calculator'],
    faqs: [
      {
        question: 'What is the current EPF interest rate?',
        answer: 'The EPF interest rate is declared by EPFO for each financial year. The rate for FY 2024-25 was 8.25%. Enter the rate applicable to your account — this calculator does not fetch live rates.'
      },
      {
        question: 'What is the difference between EPF and EPS?',
        answer: 'EPF is the employee\'s provident fund account. Out of the employer\'s 12% contribution, 8.33% (up to a ceiling) is diverted to the Employees\' Pension Scheme (EPS) and the remainder goes to EPF.'
      },
      {
        question: 'Is the EPF interest rate fixed for the whole career?',
        answer: 'No. EPFO revises the rate annually, so the actual corpus will differ from this projection. Use the calculator as a planning estimate.'
      },
      {
        question: "Does the calculator model EPS withdrawals or transfers?",
        answer: 'No. Employer EPS bifurcation, withdrawals, and transfers are not modelled; it projects the combined contribution growing at a constant rate.'
      },
      {
        question: 'What assumptions does it make?',
        answer: 'It assumes a constant interest rate, uninterrupted service, and monthly contributions on the full basic plus dearness allowance.'
      }
    ]
  },

  // ============================================================================
  // 9. Finance & Money — PF Calculator
  // ============================================================================
  {
    id: 'pf-calculator',
    slug: 'pf-calculator',
    title: 'PF Calculator',
    shortDescription: 'Project a general or recognised provident fund balance from salary, employee and employer contribution rates, interest and duration.',
    fullDescription: 'Estimate the accumulated value of a Recognised Provident Fund (RPF) or other private provident fund. Enter your monthly salary, employee and employer contribution percentages, existing balance, interest rate and duration to see total contributions, interest earned and the final accumulated amount.',
    categoryId: 'finance',
    categoryName: 'Finance & Money Calculators',
    isRecentlyAdded: true,
    inputs: [
      { name: 'monthlySalary', label: 'Monthly Salary', type: 'number', defaultValue: 20000, min: 0, max: 1000000, step: 500, unit: '₹' },
      { name: 'employeeContributionPct', label: 'Employee Contribution', type: 'number', defaultValue: 12, min: 0, max: 100, step: 0.5, unit: '%' },
      { name: 'employerContributionPct', label: 'Employer Contribution', type: 'number', defaultValue: 12, min: 0, max: 100, step: 0.5, unit: '%' },
      { name: 'existingBalance', label: 'Existing PF Balance', type: 'number', defaultValue: 50000, min: 0, max: 100000000, step: 5000, unit: '₹' },
      { name: 'interestRate', label: 'Annual Interest Rate', type: 'number', defaultValue: 7.5, min: 0, max: 20, step: 0.05, unit: '%', helpText: 'Rate declared by the fund / trust' },
      { name: 'durationYears', label: 'Contribution Duration', type: 'number', defaultValue: 10, min: 0, max: 40, step: 1, unit: 'Years' }
    ],
    formula: 'Accumulated = PV × (1 + r/12)^(12n) + C × [((1 + r/12)^(12n) − 1) ÷ (r/12)] × (1 + r/12)',
    formulaExplanation: 'PV is the existing balance, C is the combined monthly employee + employer contribution, r is the annual interest rate and n is the duration in years. Interest is compounded monthly.',
    example: 'Monthly salary ₹20,000 with 12% + 12% contributions (₹4,800/month), an existing balance of ₹50,000, 7.5% interest and 10 years gives an accumulated amount of approximately ₹9.65 lakh.',
    limitations: 'A general PF calculation is not the same as the statutory EPF calculation. Recognised and private provident funds may follow different interest declaration cycles and trust rules. Assumes a constant interest rate and monthly compounding.',
    relatedCalculatorSlugs: ['epf-calculator', 'ppf-calculator', 'nps-calculator'],
    faqs: [
      {
        question: 'What is the difference between EPF and PF?',
        answer: 'EPF (Employees\' Provident Fund) is the statutory scheme for establishments covered by the EPF Act, with a fixed 12% employee and 12% employer contribution. PF is a broader term that includes Recognised Provident Funds run by private trusts, which may offer different interest rates and contribution structures.'
      },
      {
        question: 'Is the employer contribution always 12%?',
        answer: 'For EPF it is 12% of basic + DA by statute. Private trusts may differ, so this calculator lets you enter any employer percentage.'
      },
      {
        question: 'How is interest calculated on a PF account?',
        answer: 'Interest is normally calculated on the running balance each month and credited annually. This calculator compounds monthly, which closely matches that convention.'
      },
      {
        question: "Is this the same as the statutory EPF calculation?",
        answer: 'No. A general PF calculation differs from statutory EPF; recognised and private funds may follow different interest cycles and trust rules.'
      },
      {
        question: 'Does it assume a constant interest rate?',
        answer: 'Yes. It assumes a constant interest rate and monthly compounding.'
      }
    ]
  },

  // ============================================================================
  // 9. Finance & Money — Gratuity Calculator
  // ============================================================================
  {
    id: 'gratuity-calculator',
    slug: 'gratuity-calculator',
    title: 'Gratuity Calculator',
    shortDescription: 'Estimate gratuity under the Payment of Gratuity Act from last drawn basic + DA and completed years of service.',
    fullDescription: 'Calculate the gratuity payable under the Payment of Gratuity Act, 1972. Enter your last drawn basic salary, dearness allowance and years of service to see eligibility, the 15-days-wage calculation, the statutory ceiling and the tax-exempt portion.',
    categoryId: 'finance',
    categoryName: 'Finance & Money Calculators',
    isPopular: true,
    isRecentlyAdded: true,
    inputs: [
      { name: 'lastBasic', label: 'Last Drawn Basic Salary', type: 'number', defaultValue: 50000, min: 0, max: 1000000, step: 1000, unit: '₹' },
      { name: 'dearnessAllowance', label: 'Dearness Allowance (DA)', type: 'number', defaultValue: 10000, min: 0, max: 1000000, step: 1000, unit: '₹' },
      { name: 'yearsOfService', label: 'Years of Service', type: 'number', defaultValue: 10, min: 0, max: 45, step: 0.5, unit: 'Years' }
    ],
    formula: 'Gratuity = (Basic + DA) × 15/26 × Completed Years of Service (minimum 5 years)',
    formulaExplanation: 'The Act defines a day’s wage as the monthly basic + DA divided by 26. Gratuity is 15 days’ wage for each completed year of service. Payment requires at least 5 completed years of continuous service, and the statutory ceiling is ₹20,00,000.',
    example: 'Basic ₹50,000 + DA ₹10,000 = ₹60,000/month with 10 completed years: 15 days’ wage = ₹60,000 × 15/26 = ₹34,615; gratuity = ₹34,615 × 10 = ₹3,46,154 (below the ₹20 lakh ceiling).',
    limitations: 'Only the central Act formula is modelled. Government employees covered by separate rules, and employees in states with a higher ceiling, may receive different amounts. The tax exemption shown follows the standard least-of-three rule for non-government employees; consult a tax professional.',
    relatedCalculatorSlugs: ['epf-calculator', 'pf-calculator', 'retirement-calculator'],
    faqs: [
      {
        question: 'Who is eligible for gratuity?',
        answer: 'An employee who has completed at least 5 years of continuous service with an employer covered by the Payment of Gratuity Act is eligible. Exceptions apply in cases of death or disablement.'
      },
      {
        question: 'Is gratuity taxable?',
        answer: 'For non-government employees, the exempt amount is the least of the actual gratuity, ₹20,00,000 and 15 days\' salary × completed years. Any excess is taxable as salary income.'
      },
      {
        question: 'Is DA included in the gratuity calculation?',
        answer: 'Yes. The Act uses the last drawn basic salary plus dearness allowance. Other allowances such as HRA are generally excluded.'
      },
      {
        question: 'What is the statutory ceiling?',
        answer: 'The gratuity ceiling under the Payment of Gratuity Act is ₹20,00,000.'
      },
      {
        question: 'Which formula does it use?',
        answer: 'Gratuity = (Basic + DA) × 15/26 × completed years of service, with a minimum of 5 years of continuous service.'
      }
    ]
  },

  // ============================================================================
  // 9. Finance & Money — PPF Calculator
  // ============================================================================
  {
    id: 'ppf-calculator',
    slug: 'ppf-calculator',
    title: 'PPF Calculator',
    shortDescription: 'Estimate PPF maturity value from annual investment, investment period and the applicable interest rate.',
    fullDescription: 'Project the maturity value of a Public Provident Fund (PPF) account. Enter your annual investment, the investment period and the interest rate to see the total amount invested, interest earned and the final maturity amount.',
    categoryId: 'finance',
    categoryName: 'Finance & Money Calculators',
    isPopular: true,
    isRecentlyAdded: true,
    inputs: [
      { name: 'annualInvestment', label: 'Annual Investment', type: 'number', defaultValue: 150000, min: 500, max: 1500000, step: 1000, unit: '₹' },
      { name: 'investmentPeriod', label: 'Investment Period', type: 'number', defaultValue: 15, min: 1, max: 50, step: 1, unit: 'Years' },
      { name: 'interestRate', label: 'Annual Interest Rate', type: 'number', defaultValue: 7.1, min: 0, max: 15, step: 0.1, unit: '%', helpText: 'PPF rate notified by the government' }
    ],
    formula: 'Maturity = P × [((1 + r)^n − 1) ÷ r] × (1 + r)',
    formulaExplanation: 'P is the annual subscription, r is the annual interest rate (decimal) and n is the number of years. PPF interest is compounded annually and credited at the end of each financial year; each subscription is treated as invested at the start of the year.',
    example: '₹1,50,000 invested every year for 15 years at 7.1% interest gives a total investment of ₹22,50,000 and an estimated maturity amount of approximately ₹40.7 lakh.',
    limitations: 'The interest rate is notified by the government and can change; the calculator assumes a constant rate. PPF has a 15-year lock-in with partial withdrawal and loan rules that are not modelled. The annual investment limit is ₹1,50,000 under Section 80C.',
    relatedCalculatorSlugs: ['epf-calculator', 'nps-calculator', 'fd-calculator', 'retirement-calculator'],
    faqs: [
      {
        question: 'What is the current PPF interest rate?',
        answer: 'The PPF rate is set by the government. It was 7.1% for FY 2024-25. Enter the rate applicable to your projections — this calculator does not fetch live rates.'
      },
      {
        question: 'Can I invest more than ₹1,50,000 in a year?',
        answer: 'The maximum eligible investment is ₹1,50,000 per financial year for Section 80C purposes. Amounts above that still earn interest but are not tax-deductible.'
      },
      {
        question: 'How is PPF interest calculated?',
        answer: 'Interest is calculated on the lowest balance between the 5th and the last day of each month and is credited annually. This calculator uses a simplified annual compounding model.'
      },
      {
        question: 'What is the PPF lock-in period?',
        answer: 'PPF has a 15-year lock-in, with partial withdrawal and loan rules that are not modelled in this calculator.'
      },
      {
        question: 'Is the interest rate fixed?',
        answer: 'No. The government-notified rate can change, so the calculator assumes a constant rate for estimation.'
      }
    ]
  },

  // ============================================================================
  // 9. Finance & Money — NPS Calculator
  // ============================================================================
  {
    id: 'nps-calculator',
    slug: 'nps-calculator',
    title: 'NPS Calculator',
    shortDescription: 'Estimate your NPS retirement corpus, annuity portion, lump sum and monthly pension.',
    fullDescription: 'Project the value of your National Pension System (NPS) account at retirement. Enter your monthly contribution, current and retirement age, expected return, annuity allocation and annuity rate to see the estimated corpus, annuity amount, lump sum and monthly pension.',
    categoryId: 'finance',
    categoryName: 'Finance & Money Calculators',
    isPopular: true,
    isRecentlyAdded: true,
    inputs: [
      { name: 'monthlyContribution', label: 'Monthly Contribution', type: 'number', defaultValue: 5000, min: 0, max: 1000000, step: 500, unit: '₹' },
      { name: 'currentAge', label: 'Current Age', type: 'number', defaultValue: 30, min: 18, max: 70, step: 1, unit: 'Years' },
      { name: 'retirementAge', label: 'Retirement Age', type: 'number', defaultValue: 60, min: 30, max: 80, step: 1, unit: 'Years' },
      { name: 'expectedReturn', label: 'Expected Annual Return', type: 'number', defaultValue: 10, min: 1, max: 20, step: 0.5, unit: '%' },
      { name: 'annuityAllocationPct', label: 'Annuity Allocation', type: 'number', defaultValue: 40, min: 0, max: 100, step: 1, unit: '%', helpText: 'Minimum 40% must be annuitised at retirement' },
      { name: 'annuityRate', label: 'Annuity Rate', type: 'number', defaultValue: 6, min: 1, max: 15, step: 0.25, unit: '%', helpText: 'Assumed annual return on the annuity' },
      { name: 'annuityYears', label: 'Annuity Period', type: 'number', defaultValue: 25, min: 5, max: 40, step: 1, unit: 'Years' }
    ],
    formula: 'Corpus = C × [((1 + i)^n − 1) ÷ i] × (1 + i); Pension = Annuity × r ÷ (1 − (1 + r)^−m)',
    formulaExplanation: 'C is the monthly contribution, i is the monthly expected return and n is the number of months to retirement. At retirement the annuity portion is converted into a monthly pension using an annuity rate over the assumed annuity period; the remainder is paid as a lump sum.',
    example: 'A 30-year-old contributing ₹5,000/month until age 60 at 10% return accumulates approximately ₹1.14 crore. With 40% annuitised at 6% over 25 years, the monthly pension is about ₹29,400 and the lump sum is about ₹68.4 lakh.',
    limitations: 'NPS returns are market-linked and not guaranteed. At age 60, at least 40% of the corpus must be used to purchase an annuity and up to 60% can be withdrawn as a lump sum (tax treatment applies). Annuity rates vary by provider and are assumed constant here.',
    relatedCalculatorSlugs: ['epf-calculator', 'ppf-calculator', 'retirement-calculator', 'sip-calculator'],
    faqs: [
      {
        question: 'What is the minimum annuity allocation in NPS?',
        answer: 'At retirement, at least 40% of the accumulated corpus must be used to purchase an annuity. The remaining amount can be withdrawn as a lump sum, subject to tax rules.'
      },
      {
        question: 'Are NPS returns guaranteed?',
        answer: 'No. NPS invests in market-linked funds (equity, corporate bonds and government securities), so returns depend on fund performance.'
      },
      {
        question: 'Can I contribute more than ₹5,000 a month?',
        answer: 'Yes. There is no upper limit on NPS contributions, though tax deductions are subject to limits under Sections 80CCD(1B) and 80CCD(2).'
      },
      {
        question: 'How is the monthly pension estimated?',
        answer: 'The annuity portion of the corpus is converted into a monthly pension using your assumed annuity rate over the chosen annuity period.'
      },
      {
        question: 'Is this an official NPS projection?',
        answer: 'No. It is an estimate based on the figures you enter; actual annuity rates and returns vary by provider.'
      }
    ]
  },

  // ============================================================================
  // 10. Precious Metals — Gold Calculator
  // ============================================================================
  {
    id: 'gold-calculator',
    slug: 'gold-calculator',
    title: 'Gold Calculator',
    shortDescription: 'Estimate the final gold jewellery price from weight, purity, rate per gram, making charges, wastage and GST.',
    fullDescription: 'Work out the estimated purchase price of gold jewellery. Enter the gold weight, purity (24K, 22K, 18K or 14K), the 24K rate per gram, making charges, wastage and GST to see the purity-adjusted metal value, charges and final price.',
    categoryId: 'precious-metals',
    categoryName: 'Precious Metals Calculators',
    isPopular: true,
    isRecentlyAdded: true,
    inputs: [
      { name: 'goldWeight', label: 'Gold Weight', type: 'number', defaultValue: 10, min: 0, max: 100000, step: 0.1, unit: 'Grams' },
      {
        name: 'purity',
        label: 'Gold Purity',
        type: 'select',
        defaultValue: 22,
        options: [
          { label: '24K (99.9% pure)', value: 24 },
          { label: '22K (91.6% pure)', value: 22 },
          { label: '18K (75.0% pure)', value: 18 },
          { label: '14K (58.5% pure)', value: 14 }
        ]
      },
      { name: 'pricePerGram', label: '24K Gold Rate per Gram', type: 'number', defaultValue: 7500, min: 0, max: 1000000, step: 10, unit: '₹/g' },
      { name: 'makingCharges', label: 'Making Charges', type: 'number', defaultValue: 10, min: 0, max: 100, step: 0.5, unit: '%' },
      { name: 'wastageCharges', label: 'Wastage Charges', type: 'number', defaultValue: 2, min: 0, max: 100, step: 0.5, unit: '%' },
      { name: 'gstRate', label: 'GST Rate', type: 'number', defaultValue: 3, min: 0, max: 100, step: 0.5, unit: '%' }
    ],
    formula: 'Metal Value = Weight × (24K Rate × Purity ÷ 24); Final = (Metal Value + Making + Wastage) × (1 + GST%)',
    formulaExplanation: 'The 24K rate is adjusted by the purity fraction (22K = 22/24, 18K = 18/24, 14K = 14/24). Making charges and wastage are calculated as a percentage of the metal value, and GST is applied to the total of metal value, making charges and wastage.',
    example: '10 g of 22K gold at a 24K rate of ₹7,500/g, 10% making charges, 2% wastage and 3% GST: metal value ₹68,750 + making ₹6,875 + wastage ₹1,375 = ₹77,000 taxable; GST ₹2,310; final price ₹79,310.',
    limitations: 'The rate you enter is used exactly as given — Calci4U does not fetch live market rates. Making charges, wastage and GST vary by jeweller and region. Hallmarking and additional charges such as stones or packaging are not included.',
    relatedCalculatorSlugs: ['silver-calculator', 'gold-rate-calculator', 'gold-loan-calculator', 'gst-calculator'],
    faqs: [
      {
        question: 'How is the purity of gold jewellery expressed?',
        answer: 'Gold purity is expressed in carats (K). 24K is 99.9% pure, 22K is 91.6%, 18K is 75% and 14K is 58.5%. The calculator converts the 24K rate using the carat fraction.'
      },
      {
        question: 'Are making charges a fixed amount or a percentage?',
        answer: 'Jewellers usually quote making charges as a percentage of the gold value, though some charge per gram. This calculator uses a percentage.'
      },
      {
        question: 'Is GST included in the displayed jewellery price?',
        answer: 'GST is added on top of the metal value plus making charges and wastage. Enter your applicable GST rate (3% for gold jewellery in India).'
      },
      {
        question: "Does Calci4U use live gold rates?",
        answer: 'No. The rate you enter is used exactly as given. Making charges, wastage and GST vary by jeweller and region.'
      },
      {
        question: 'Are hallmarking and stone charges included?',
        answer: 'No. Hallmarking and additional charges such as stones, packaging or design fees are not included.'
      }
    ]
  },

  // ============================================================================
  // 10. Precious Metals — Silver Calculator
  // ============================================================================
  {
    id: 'silver-calculator',
    slug: 'silver-calculator',
    title: 'Silver Calculator',
    shortDescription: 'Estimate silver jewellery or bar value from weight, purity, rate per gram, making charges and GST.',
    fullDescription: 'Calculate the estimated value of silver articles. Enter the silver weight, purity, the fine-silver rate per gram, making charges and GST to see the purity-adjusted metal value and final price.',
    categoryId: 'precious-metals',
    categoryName: 'Precious Metals Calculators',
    isRecentlyAdded: true,
    inputs: [
      { name: 'silverWeight', label: 'Silver Weight', type: 'number', defaultValue: 100, min: 0, max: 1000000, step: 1, unit: 'Grams' },
      {
        name: 'purity',
        label: 'Silver Purity',
        type: 'select',
        defaultValue: 925,
        options: [
          { label: '999 Fine (99.9% pure)', value: 999 },
          { label: '925 Sterling (92.5% pure)', value: 925 },
          { label: '900 (90.0% pure)', value: 900 },
          { label: '800 (80.0% pure)', value: 800 }
        ]
      },
      { name: 'ratePerGram', label: 'Fine Silver Rate per Gram', type: 'number', defaultValue: 95, min: 0, max: 1000000, step: 1, unit: '₹/g' },
      { name: 'makingCharges', label: 'Making Charges', type: 'number', defaultValue: 8, min: 0, max: 100, step: 0.5, unit: '%' },
      { name: 'gstRate', label: 'GST Rate', type: 'number', defaultValue: 3, min: 0, max: 100, step: 0.5, unit: '%' }
    ],
    formula: 'Metal Value = Weight × (Fine Rate × Purity ÷ 999); Final = (Metal Value + Making) × (1 + GST%)',
    formulaExplanation: 'The rate per gram is treated as the 999 (99.9% fine) silver rate. Purity options include 999 fine, 925 sterling, 900 and 800. Making charges are a percentage of the metal value and GST is applied to the metal value plus making charges.',
    example: '100 g of 925 sterling silver at a fine rate of ₹95/g, 8% making charges and 3% GST: metal value ₹8,796 + making ₹704 = ₹9,500 taxable; GST ₹285; final price ₹9,785.',
    limitations: 'Silver rates are user-entered and not fetched live. Making charges and GST vary by jeweller. Industrial or investment-grade silver may be priced differently from jewellery.',
    relatedCalculatorSlugs: ['gold-calculator', 'gold-rate-calculator', 'gst-calculator'],
    faqs: [
      {
        question: 'What does 925 sterling silver mean?',
        answer: '925 sterling silver is 92.5% pure silver, with the remaining 7.5% usually copper. It is one of the most common jewellery silver standards.'
      },
      {
        question: 'Is silver priced per gram or per kilogram?',
        answer: 'Both are used in India. This calculator works in grams; multiply a per-10g rate by 10 before entering it, or divide a per-kg rate by 1,000.'
      },
      {
        question: 'Is GST applicable on silver jewellery?',
        answer: 'Yes, GST applies to silver jewellery in India, generally at 3% on the metal value plus making charges.'
      },
      {
        question: 'Does Calci4U use live silver rates?',
        answer: 'No. Silver rates are user-entered and not fetched live.'
      },
      {
        question: 'Are making charges included?',
        answer: 'Yes. Making charges are a percentage of the metal value, and GST is applied to metal value plus making charges.'
      }
    ]
  },

  // ============================================================================
  // 10. Precious Metals — Gold Loan Calculator
  // ============================================================================
  {
    id: 'gold-loan-calculator',
    slug: 'gold-loan-calculator',
    title: 'Gold Loan Calculator',
    shortDescription: 'Estimate gold loan eligibility, EMI and total interest from gold weight, purity, rate, LTV ratio and tenure.',
    fullDescription: 'Find out how much you can borrow against pledged gold and what it will cost. Enter the gold weight, purity, market rate, loan-to-value ratio, interest rate and tenure to see the eligible loan amount, monthly EMI, total interest and total repayment.',
    categoryId: 'precious-metals',
    categoryName: 'Precious Metals Calculators',
    isRecentlyAdded: true,
    inputs: [
      { name: 'goldWeight', label: 'Gold Weight Pledged', type: 'number', defaultValue: 20, min: 0, max: 100000, step: 0.1, unit: 'Grams' },
      {
        name: 'purity',
        label: 'Gold Purity',
        type: 'select',
        defaultValue: 22,
        options: [
          { label: '24K (99.9% pure)', value: 24 },
          { label: '22K (91.6% pure)', value: 22 },
          { label: '18K (75.0% pure)', value: 18 },
          { label: '14K (58.5% pure)', value: 14 }
        ]
      },
      { name: 'goldRate', label: '24K Gold Rate per Gram', type: 'number', defaultValue: 7500, min: 0, max: 1000000, step: 10, unit: '₹/g' },
      { name: 'ltvRatio', label: 'Loan-to-Value (LTV) Ratio', type: 'number', defaultValue: 75, min: 0, max: 100, step: 1, unit: '%' },
      { name: 'interestRate', label: 'Annual Interest Rate', type: 'number', defaultValue: 12, min: 1, max: 36, step: 0.1, unit: '%' },
      { name: 'tenureMonths', label: 'Loan Tenure', type: 'number', defaultValue: 12, min: 1, max: 60, step: 1, unit: 'Months' }
    ],
    formula: 'Eligible Loan = Weight × (Rate × Purity ÷ 24) × LTV%; EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1)',
    formulaExplanation: 'The pledged gold is valued at the purity-adjusted rate. The eligible loan amount is that value multiplied by the LTV ratio (up to 75% under current RBI guidelines for gold loans). EMI uses the standard reducing-balance formula with the entered interest rate and tenure.',
    example: '20 g of 22K gold at ₹7,500/g (24K) is valued at ₹1,37,500. At 75% LTV the eligible loan is ₹1,03,125. At 12% interest for 12 months the EMI is ₹9,163 and total interest is ₹6,826.',
    limitations: 'LTV limits, interest rates and loan tenures are set by individual lenders and RBI guidelines. The calculator uses a fixed LTV and reducing-balance EMI; processing fees, valuation charges and insurance are excluded. Actual eligibility depends on the lender’s assessment.',
    relatedCalculatorSlugs: ['gold-calculator', 'gold-rate-calculator', 'emi-calculator', 'loan-calculator'],
    faqs: [
      {
        question: 'What is the maximum LTV for a gold loan?',
        answer: 'The Reserve Bank of India permits gold loan LTV up to 75% for loans from banks. Some NBFCs may offer different ratios within regulatory limits.'
      },
      {
        question: 'Is the gold valued at 24K or my jewellery’s purity?',
        answer: 'Lenders value pledged gold at its actual purity. This calculator adjusts the 24K rate using the selected carat, which matches that practice.'
      },
      {
        question: 'What happens if gold prices fall during the loan?',
        answer: 'Lenders may ask for additional collateral or part repayment if the loan-to-value ratio rises above the permitted limit. Check your lender’s margin requirements.'
      },
      {
        question: 'Does the calculator include processing fees?',
        answer: 'No. It uses a fixed LTV and reducing-balance EMI; processing fees, valuation charges and insurance are excluded.'
      },
      {
        question: 'Is actual eligibility guaranteed?',
        answer: 'No. Actual eligibility depends on the lender\'s assessment and the purity they verify.'
      }
    ]
  },

  // ============================================================================
  // 10. Precious Metals — Gold Rate Calculator
  // ============================================================================
  {
    id: 'gold-rate-calculator',
    slug: 'gold-rate-calculator',
    title: 'Gold Rate Calculator',
    shortDescription: 'Convert a 24K gold rate into 22K, 18K and 14K prices and estimate the value of any gold weight.',
    fullDescription: 'Convert a 24K gold rate into 22K, 18K and 14K rates per gram and estimate the total value of your gold. Enter the base 24K rate, the purity you hold and the weight to see per-gram and total values, including a per-sovereign figure.',
    categoryId: 'precious-metals',
    categoryName: 'Precious Metals Calculators',
    isRecentlyAdded: true,
    inputs: [
      {
        name: 'purity',
        label: 'Gold Purity',
        type: 'select',
        defaultValue: 22,
        options: [
          { label: '24K (99.9% pure)', value: 24 },
          { label: '22K (91.6% pure)', value: 22 },
          { label: '18K (75.0% pure)', value: 18 },
          { label: '14K (58.5% pure)', value: 14 }
        ]
      },
      { name: 'baseRate24k', label: '24K Gold Rate per Gram', type: 'number', defaultValue: 7500, min: 0, max: 1000000, step: 10, unit: '₹/g', helpText: 'Enter the rate you have — no live market feed is used' },
      { name: 'weight', label: 'Gold Weight', type: 'number', defaultValue: 10, min: 0, max: 100000, step: 0.1, unit: 'Grams' }
    ],
    formula: 'Rate(kK) = 24K Rate × k ÷ 24; Total Value = Weight × Rate(selected purity)',
    formulaExplanation: 'Gold of lower carat is valued as a fraction of the 24K rate: 22K = 22/24, 18K = 18/24 and 14K = 14/24. The total value multiplies the purity-adjusted rate by the weight in grams.',
    example: 'A 24K rate of ₹7,500/g gives 22K = ₹6,875/g, 18K = ₹5,625/g and 14K = ₹4,375/g. For 10 g of 22K gold the total value is ₹68,750.',
    limitations: 'The rate you enter is used exactly as given. Calci4U does not fetch live market rates, and the result is an indicative value only. Actual buyer and seller rates differ by city, GST and jeweller margins.',
    relatedCalculatorSlugs: ['gold-calculator', 'silver-calculator', 'gold-loan-calculator'],
    faqs: [
      {
        question: 'Is the rate shown per gram or per 10 grams?',
        answer: 'All rates in this calculator are per gram. In India, gold is often quoted per 10 grams, so multiply the per-10g rate by 0.1 before entering it.'
      },
      {
        question: 'Why is 22K cheaper than 24K?',
        answer: '22K gold is 91.6% pure, so its value is 22/24 of the 24K rate. The remaining metal is typically an alloy such as copper or zinc.'
      },
      {
        question: 'Does this calculator include making charges?',
        answer: 'No. This tool converts the metal rate only. Use the Gold Calculator to add making charges, wastage and GST.'
      },
      {
        question: "Does Calci4U use live gold rates?",
        answer: 'No. The rate you enter is used exactly as given, and the result is an indicative value only.'
      },
      {
        question: 'Do actual buyer and seller rates differ?',
        answer: 'Yes. Actual rates vary by city, GST, and jeweller margins.'
      }
    ]
  },

  // ============================================================================
  // 11. Health & Fitness — Maintenance Calories Calculator
  // ============================================================================
  {
    id: 'maintenance-calories-calculator',
    slug: 'maintenance-calories-calculator',
    title: 'Maintenance Calories Calculator',
    shortDescription: 'Calculate maintenance (TDEE) calories from BMR and activity level, plus weight-loss and weight-gain targets.',
    fullDescription: 'Find out how many calories you need to maintain your current weight. Enter your age, sex, height, weight and activity level to see your BMR, maintenance calories (TDEE) and suggested targets for mild or standard weight loss and gain.',
    categoryId: 'health-fitness',
    categoryName: 'Health & Fitness Calculators',
    isRecentlyAdded: true,
    inputs: [
      { name: 'age', label: 'Age', type: 'number', defaultValue: 25, min: 10, max: 100, step: 1, unit: 'Years' },
      {
        name: 'gender',
        label: 'Biological Sex',
        type: 'select',
        defaultValue: 'male',
        options: [
          { label: 'Male', value: 'male' },
          { label: 'Female', value: 'female' }
        ]
      },
      { name: 'height', label: 'Height', type: 'number', defaultValue: 175, min: 100, max: 250, step: 1, unit: 'cm' },
      { name: 'weight', label: 'Weight', type: 'number', defaultValue: 70, min: 30, max: 250, step: 0.5, unit: 'kg' },
      {
        name: 'activityMultiplier',
        label: 'Activity Level',
        type: 'select',
        defaultValue: 1.375,
        options: [
          { label: 'Sedentary (desk job, little exercise)', value: 1.2 },
          { label: 'Light (exercise 1-3 times/week)', value: 1.375 },
          { label: 'Moderate (exercise 4-5 times/week)', value: 1.55 },
          { label: 'Active (intense exercise 6-7 times/week)', value: 1.725 },
          { label: 'Very Active (physical job + daily exercise)', value: 1.9 }
        ]
      }
    ],
    formula: 'BMR = 10W + 6.25H − 5A + s; TDEE = BMR × Activity Multiplier',
    formulaExplanation: 'W is weight in kg, H is height in cm, A is age in years and s is +5 for men and −161 for women (Mifflin-St Jeor equation). The activity multiplier scales BMR to your total daily energy expenditure; deficit and surplus targets adjust maintenance by 250–500 kcal.',
    example: 'A 25-year-old male weighing 70 kg at 175 cm with light activity (1.375×) has a BMR of 1,674 kcal and a maintenance target of 2,302 kcal. Weight loss at −500 kcal is 1,802 kcal and weight gain at +500 kcal is 2,802 kcal.',
    limitations: 'Results are estimates, not medical advice. Actual energy needs vary with body composition, health conditions and metabolism. Food labelling has natural variance, so monitor your progress over several weeks and consult a qualified professional before major dietary changes.',
    relatedCalculatorSlugs: ['bmr-calculator', 'calorie-calculator', 'bmi-calculator', 'water-intake-calculator'],
    faqs: [
      {
        question: 'What is the difference between BMR and maintenance calories?',
        answer: 'BMR is the energy your body uses at complete rest. Maintenance calories (TDEE) multiply BMR by an activity factor to include daily movement and exercise.'
      },
      {
        question: 'How big a calorie deficit is safe?',
        answer: 'A deficit of 300–500 kcal below maintenance is commonly recommended for gradual fat loss of about 0.25–0.5 kg per week.'
      },
      {
        question: 'Should I eat below my BMR?',
        answer: 'Regularly eating below your BMR is generally not advised, as it can reduce metabolic rate and lean mass. Use the maintenance and deficit figures as planning guides.'
      },
      {
        question: 'Are these figures medical advice?',
        answer: 'No. Results are estimates; actual energy needs vary with body composition, health conditions, and metabolism.'
      },
      {
        question: 'How do activity levels change maintenance calories?',
        answer: 'A higher activity multiplier raises maintenance calories; a desk job needs far fewer than an active or very active lifestyle.'
      }
    ]
  },

  // ============================================================================
  // 12. Age & Date — Experience Calculator
  // ============================================================================
  {
    id: 'experience-calculator',
    slug: 'experience-calculator',
    title: 'Experience Calculator',
    shortDescription: 'Calculate total work experience in years, months and days across multiple jobs, merging overlapping periods.',
    fullDescription: 'Add up your total professional experience across one or more employment periods. Enter your current or most recent role, add any previous periods, and the calculator merges overlapping dates so no time is counted twice.',
    categoryId: 'age-date',
    categoryName: 'Age & Date Calculators',
    isRecentlyAdded: true,
    inputs: [
      { name: 'startDate', label: 'Employment Start Date', type: 'date', defaultValue: '2018-01-01' },
      {
        name: 'employmentStatus',
        label: 'Employment Status',
        type: 'select',
        defaultValue: 'currently-employed',
        options: [
          { label: 'Currently employed', value: 'currently-employed' },
          { label: 'Employment ended', value: 'left' }
        ]
      },
      { name: 'endDate', label: 'Employment End Date', type: 'date', defaultValue: '2025-12-31', helpText: 'Used only when the employment has ended' },
      { name: 'additionalPeriods', label: 'Additional Employment Periods', type: 'text', defaultValue: '', helpText: 'Optional — e.g. 2015-04-01:2018-06-30, 2019-01-15:2020-12-31' }
    ],
    formula: 'Total Experience = Σ (merged period durations) expressed in years, months and days',
    formulaExplanation: 'Each period is converted into a start and end date. Overlapping and duplicate periods are merged into continuous spans, the elapsed days are summed, and the total is expressed in years, months and days (using 30-day months for the final conversion).',
    example: 'Employment from 1 Jan 2018 to today, plus a previous role from 1 Apr 2015 to 30 Jun 2018, gives a combined experience of roughly 11 years and 8 months (the exact figure depends on today’s date).',
    limitations: 'The calculator uses calendar dates and excludes gaps between jobs. Notice periods, sabbaticals and part-time or freelance work are not distinguished. Months are normalised at 30 days for the final breakdown.',
    relatedCalculatorSlugs: ['age-calculator', 'date-difference-calculator', 'working-days-calculator'],
    faqs: [
      {
        question: 'How do I add more than one job?',
        answer: 'Use the Additional Employment Periods field and enter each job as a start:end pair, for example 2015-04-01:2018-06-30. Separate multiple periods with commas.'
      },
      {
        question: 'Are overlapping periods counted twice?',
        answer: 'No. The calculator merges overlapping and directly adjacent periods into continuous spans before summing, so no day is double-counted.'
      },
      {
        question: 'Does the calculator include the current job?',
        answer: 'Yes. If your employment status is “currently employed”, the first period runs from its start date to today\'s date.'
      },
      {
        question: 'Does it count gaps between jobs?',
        answer: 'No. Only the periods you enter are added; gaps or notice periods are not counted.'
      },
      {
        question: 'How is experience expressed?',
        answer: 'Total experience is summed across all merged periods and shown in years, months and days (months are normalized at 30 days).'
      }
    ]
  },

  // ============================================================================
  // 13. Competitive Exams — JEE Main Marks Calculator
  // ============================================================================
  {
    id: 'jee-main-marks-calculator',
    slug: 'jee-main-marks-calculator',
    title: 'JEE Main Marks Calculator',
    shortDescription: 'Estimate JEE Main marks from subject-wise correct, incorrect and unattempted responses with configurable marking.',
    fullDescription: 'Estimate your JEE Main score from your subject-wise responses. Enter correct, incorrect and unattempted counts for Physics, Chemistry and Mathematics, and adjust the marking scheme to match the year’s pattern. The result shows subject-wise marks, total marks and percentage.',
    categoryId: 'competitive-exams',
    categoryName: 'Competitive Exams Calculators',
    isPopular: true,
    isRecentlyAdded: true,
    inputs: [
      { name: 'marksCorrect', label: 'Marks per Correct Answer', type: 'number', defaultValue: 4, min: -10, max: 20, step: 0.5 },
      { name: 'marksIncorrect', label: 'Marks per Incorrect Answer', type: 'number', defaultValue: -1, min: -10, max: 10, step: 0.5, helpText: 'Enter a negative value for negative marking (e.g. -1)' },
      { name: 'questionsPerSubject', label: 'Questions per Subject', type: 'number', defaultValue: 25, min: 1, max: 100, step: 1 },
      { name: 'physicsCorrect', label: 'Physics — Correct', type: 'number', defaultValue: 18, min: 0, max: 100, step: 1 },
      { name: 'physicsIncorrect', label: 'Physics — Incorrect', type: 'number', defaultValue: 4, min: 0, max: 100, step: 1 },
      { name: 'physicsUnattempted', label: 'Physics — Unattempted', type: 'number', defaultValue: 3, min: 0, max: 100, step: 1 },
      { name: 'chemistryCorrect', label: 'Chemistry — Correct', type: 'number', defaultValue: 16, min: 0, max: 100, step: 1 },
      { name: 'chemistryIncorrect', label: 'Chemistry — Incorrect', type: 'number', defaultValue: 5, min: 0, max: 100, step: 1 },
      { name: 'chemistryUnattempted', label: 'Chemistry — Unattempted', type: 'number', defaultValue: 4, min: 0, max: 100, step: 1 },
      { name: 'mathsCorrect', label: 'Mathematics — Correct', type: 'number', defaultValue: 15, min: 0, max: 100, step: 1 },
      { name: 'mathsIncorrect', label: 'Mathematics — Incorrect', type: 'number', defaultValue: 6, min: 0, max: 100, step: 1 },
      { name: 'mathsUnattempted', label: 'Mathematics — Unattempted', type: 'number', defaultValue: 4, min: 0, max: 100, step: 1 }
    ],
    formula: 'Marks = (Correct × Marks Correct) + (Incorrect × Marks Incorrect); Unattempted = 0',
    formulaExplanation: 'Each subject’s marks are calculated separately and then summed. Unattempted questions score zero. Negative marking is applied only to incorrect answers. Adjust marks per correct answer, negative marks and questions per subject to match different examination years.',
    example: 'Physics 18 correct / 4 incorrect, Chemistry 16 / 5, Mathematics 15 / 6, with 25 questions per subject at +4 / −1: Physics 68, Chemistry 59, Mathematics 54, total 181 out of 300 (60.33%).',
    limitations: 'JEE Main patterns change between years, including the number of questions and the split between MCQs and numerical-answer questions. Numerical questions often carry no negative marking. Configure the marking scheme to match the official information bulletin for your year.',
    relatedCalculatorSlugs: ['jee-advanced-marks-calculator', 'neet-marks-calculator', 'marks-percentage-calculator', 'upsc-prelims-marks-calculator'],
    faqs: [
      {
        question: 'What is the JEE Main marking scheme?',
        answer: 'Correct answers carry 4 marks and incorrect MCQ answers lose 1 mark, while numerical-answer questions usually have no negative marking. The total is 300 marks.'
      },
      {
        question: 'How many questions are there in JEE Main?',
        answer: 'Paper 1 (B.E/B.Tech) has 75 questions across Physics, Chemistry and Mathematics for 300 marks, though the exact MCQ and numerical split has varied by year.'
      },
      {
        question: 'Does this calculator predict my rank?',
        answer: 'No. It only estimates raw marks from your responses. Rank depends on the difficulty of the paper and the performance of all candidates.'
      },
      {
        question: 'Can I adjust the marking scheme?',
        answer: 'Yes. Marks per correct answer, negative marks, and questions per subject are all configurable to match different exam years.'
      },
      {
        question: 'Do numerical-answer questions carry negative marking?',
        answer: 'Usually no. Configure the negative-mark field to 0 for subjects where numerical questions have no negative marking.'
      }
    ]
  },

  // ============================================================================
  // 13. Competitive Exams — JEE Advanced Marks Calculator
  // ============================================================================
  {
    id: 'jee-advanced-marks-calculator',
    slug: 'jee-advanced-marks-calculator',
    title: 'JEE Advanced Marks Calculator',
    shortDescription: 'Estimate JEE Advanced Paper 1 and Paper 2 scores with subject-wise responses and configurable marking.',
    fullDescription: 'Estimate your JEE Advanced score across Paper 1 and Paper 2. Enter correct and incorrect responses for Physics, Chemistry and Mathematics in each paper, set the marking scheme and optional partial-credit marks, and see per-paper, per-subject and combined totals.',
    categoryId: 'competitive-exams',
    categoryName: 'Competitive Exams Calculators',
    isRecentlyAdded: true,
    inputs: [
      { name: 'marksCorrect', label: 'Marks per Correct Answer', type: 'number', defaultValue: 4, min: -10, max: 20, step: 0.5 },
      { name: 'marksIncorrect', label: 'Marks per Incorrect Answer', type: 'number', defaultValue: -2, min: -10, max: 10, step: 0.5, helpText: 'Enter a negative value for negative marking (e.g. -2)' },
      { name: 'partialMarks', label: 'Partial Credit Marks', type: 'number', defaultValue: 0, min: 0, max: 10, step: 0.5, helpText: 'Marks for partially correct answers (0 if not applicable)' },
      { name: 'questionsPerSubject', label: 'Questions per Subject (per paper)', type: 'number', defaultValue: 15, min: 1, max: 100, step: 1 },
      { name: 'p1PhysicsCorrect', label: 'Paper 1 — Physics Correct', type: 'number', defaultValue: 12, min: 0, max: 100, step: 1 },
      { name: 'p1PhysicsIncorrect', label: 'Paper 1 — Physics Incorrect', type: 'number', defaultValue: 2, min: 0, max: 100, step: 1 },
      { name: 'p1ChemistryCorrect', label: 'Paper 1 — Chemistry Correct', type: 'number', defaultValue: 10, min: 0, max: 100, step: 1 },
      { name: 'p1ChemistryIncorrect', label: 'Paper 1 — Chemistry Incorrect', type: 'number', defaultValue: 3, min: 0, max: 100, step: 1 },
      { name: 'p1MathsCorrect', label: 'Paper 1 — Mathematics Correct', type: 'number', defaultValue: 14, min: 0, max: 100, step: 1 },
      { name: 'p1MathsIncorrect', label: 'Paper 1 — Mathematics Incorrect', type: 'number', defaultValue: 1, min: 0, max: 100, step: 1 },
      { name: 'p2PhysicsCorrect', label: 'Paper 2 — Physics Correct', type: 'number', defaultValue: 11, min: 0, max: 100, step: 1 },
      { name: 'p2PhysicsIncorrect', label: 'Paper 2 — Physics Incorrect', type: 'number', defaultValue: 3, min: 0, max: 100, step: 1 },
      { name: 'p2ChemistryCorrect', label: 'Paper 2 — Chemistry Correct', type: 'number', defaultValue: 12, min: 0, max: 100, step: 1 },
      { name: 'p2ChemistryIncorrect', label: 'Paper 2 — Chemistry Incorrect', type: 'number', defaultValue: 2, min: 0, max: 100, step: 1 },
      { name: 'p2MathsCorrect', label: 'Paper 2 — Mathematics Correct', type: 'number', defaultValue: 13, min: 0, max: 100, step: 1 },
      { name: 'p2MathsIncorrect', label: 'Paper 2 — Mathematics Incorrect', type: 'number', defaultValue: 2, min: 0, max: 100, step: 1 },
      { name: 'p1PartialCorrect', label: 'Paper 1 — Partially Correct Answers', type: 'number', defaultValue: 0, min: 0, max: 100, step: 1 },
      { name: 'p2PartialCorrect', label: 'Paper 2 — Partially Correct Answers', type: 'number', defaultValue: 0, min: 0, max: 100, step: 1 }
    ],
    formula: 'Score = Σ (Correct × +m) + Σ (Incorrect × −n) + (Partial × partial marks)',
    formulaExplanation: 'Each paper and subject is scored separately, then combined. Negative marking applies to incorrect answers, and partial-credit marks can be added for questions with multiple correct options. Configure marks per correct answer, negative marks, partial marks and questions per subject to reflect the year’s pattern.',
    example: 'Paper 1: Physics 12/2, Chemistry 10/3, Mathematics 14/1; Paper 2: Physics 11/3, Chemistry 12/2, Mathematics 13/2; with 15 questions per subject at +4 / −2 gives a combined total of 262 out of 360 (72.78%).',
    limitations: 'JEE Advanced changes its pattern frequently, including the number of questions, sections and marking rules. Partial marking rules differ by question type. This calculator is a configurable estimator, not an official scoring tool.',
    relatedCalculatorSlugs: ['jee-main-marks-calculator', 'neet-marks-calculator', 'upsc-prelims-marks-calculator', 'marks-percentage-calculator'],
    faqs: [
      {
        question: 'Is the JEE Advanced pattern the same every year?',
        answer: 'No. The number of questions, sections and marking scheme have changed across years. Always configure the calculator to match the official paper pattern for your year.'
      },
      {
        question: 'What is partial marking?',
        answer: 'Some JEE Advanced questions award partial credit when only some correct options are marked. Enter the partial-credit mark value and the number of such answers to include it.'
      },
      {
        question: 'How many papers are there?',
        answer: 'JEE Advanced is conducted in two papers (Paper 1 and Paper 2), each covering Physics, Chemistry and Mathematics.'
      },
      {
        question: 'Does it predict my rank?',
        answer: 'No. It estimates a combined score from your responses; rank depends on paper difficulty and candidate performance.'
      },
      {
        question: 'Can I set different marks per correct answer?',
        answer: 'Yes. Marks per correct answer, negative marks, partial marks and questions per subject are all configurable.'
      }
    ]
  },

  // ============================================================================
  // 13. Competitive Exams — NEET Marks Calculator
  // ============================================================================
  {
    id: 'neet-marks-calculator',
    slug: 'neet-marks-calculator',
    title: 'NEET Marks Calculator',
    shortDescription: 'Estimate NEET UG score from Physics, Chemistry and Biology responses with configurable marking.',
    fullDescription: 'Estimate your NEET UG score from subject-wise responses. Enter correct, incorrect and unattempted counts for Physics, Chemistry and Biology, set the marks per correct answer and negative marking, and see subject-wise marks and your total out of 720.',
    categoryId: 'competitive-exams',
    categoryName: 'Competitive Exams Calculators',
    isPopular: true,
    isRecentlyAdded: true,
    inputs: [
      { name: 'marksCorrect', label: 'Marks per Correct Answer', type: 'number', defaultValue: 4, min: -10, max: 20, step: 0.5 },
      { name: 'marksIncorrect', label: 'Marks per Incorrect Answer', type: 'number', defaultValue: -1, min: -10, max: 10, step: 0.5, helpText: 'Enter a negative value for negative marking (e.g. -1)' },
      { name: 'physicsCorrect', label: 'Physics — Correct', type: 'number', defaultValue: 38, min: 0, max: 100, step: 1 },
      { name: 'physicsIncorrect', label: 'Physics — Incorrect', type: 'number', defaultValue: 5, min: 0, max: 100, step: 1 },
      { name: 'physicsUnattempted', label: 'Physics — Unattempted', type: 'number', defaultValue: 7, min: 0, max: 100, step: 1 },
      { name: 'chemistryCorrect', label: 'Chemistry — Correct', type: 'number', defaultValue: 40, min: 0, max: 100, step: 1 },
      { name: 'chemistryIncorrect', label: 'Chemistry — Incorrect', type: 'number', defaultValue: 6, min: 0, max: 100, step: 1 },
      { name: 'chemistryUnattempted', label: 'Chemistry — Unattempted', type: 'number', defaultValue: 4, min: 0, max: 100, step: 1 },
      { name: 'biologyCorrect', label: 'Biology — Correct', type: 'number', defaultValue: 82, min: 0, max: 200, step: 1 },
      { name: 'biologyIncorrect', label: 'Biology — Incorrect', type: 'number', defaultValue: 8, min: 0, max: 200, step: 1 },
      { name: 'biologyUnattempted', label: 'Biology — Unattempted', type: 'number', defaultValue: 10, min: 0, max: 200, step: 1 }
    ],
    formula: 'Score = (Correct × +4) + (Incorrect × −1); Total out of 720',
    formulaExplanation: 'Each correct answer adds the marks per correct answer and each incorrect answer subtracts the negative mark. Unattempted questions score zero. Biology combines Botany and Zoology. The official NEET maximum is 720 marks.',
    example: 'Physics 38/5, Chemistry 40/6, Biology 82/8 out of 200 questions at +4 / −1: Physics 147, Chemistry 154, Biology 320, total 621 out of 720 (86.25%).',
    limitations: 'NEET’s question pattern and marking scheme can change. The official total is 720 marks from 200 questions (50 Physics, 50 Chemistry, 100 Biology). This calculator is an estimator and does not predict ranks or admission.',
    relatedCalculatorSlugs: ['jee-main-marks-calculator', 'jee-advanced-marks-calculator', 'upsc-prelims-marks-calculator', 'marks-percentage-calculator'],
    faqs: [
      {
        question: 'What is the NEET marking scheme?',
        answer: 'Each correct answer is worth 4 marks and each incorrect answer loses 1 mark. Unattempted questions score zero. The total is 720 marks.'
      },
      {
        question: 'How many questions are in NEET?',
        answer: 'NEET UG has 200 questions: 50 Physics, 50 Chemistry and 100 Biology (Botany and Zoology), for a maximum of 720 marks.'
      },
      {
        question: 'Does NEET have negative marking?',
        answer: 'Yes. One mark is deducted for every incorrect answer, so guessing without elimination can reduce your score.'
      },
      {
        question: 'Does it predict my NEET rank?',
        answer: 'No. It estimates total marks only; rank depends on the difficulty of the paper and all candidates\' performance.'
      },
      {
        question: 'Can I change the marks per correct answer?',
        answer: 'Yes. The marking scheme is configurable if NEET updates its pattern for a given year.'
      }
    ]
  },

  // ============================================================================
  // 13. Competitive Exams — UPSC Prelims Marks Calculator
  // ============================================================================
  {
    id: 'upsc-prelims-marks-calculator',
    slug: 'upsc-prelims-marks-calculator',
    title: 'UPSC Prelims Marks Calculator',
    shortDescription: 'Estimate UPSC Prelims GS Paper I and CSAT scores with negative marking and CSAT qualifying status.',
    fullDescription: 'Estimate your UPSC Civil Services Preliminary Examination score. Enter correct and incorrect counts for General Studies Paper I and CSAT Paper II, set the marks per question and negative-marking percentage, and see both paper scores, the combined total and whether the CSAT qualifying threshold is met.',
    categoryId: 'competitive-exams',
    categoryName: 'Competitive Exams Calculators',
    isPopular: true,
    isRecentlyAdded: true,
    inputs: [
      { name: 'marksPerQuestion', label: 'Marks per Question', type: 'number', defaultValue: 2, min: 0, max: 10, step: 0.5 },
      { name: 'negativeMarkingPct', label: 'Negative Marking', type: 'number', defaultValue: 33.33, min: 0, max: 100, step: 0.01, unit: '%', helpText: 'UPSC deducts one-third of the marks per wrong answer' },
      { name: 'gsQuestions', label: 'GS Paper I — Total Questions', type: 'number', defaultValue: 100, min: 1, max: 200, step: 1 },
      { name: 'csatQuestions', label: 'CSAT Paper II — Total Questions', type: 'number', defaultValue: 80, min: 1, max: 200, step: 1 },
      { name: 'csatQualifyingPct', label: 'CSAT Qualifying Percentage', type: 'number', defaultValue: 33, min: 0, max: 100, step: 1, unit: '%' },
      { name: 'gsCorrect', label: 'GS Paper I — Correct', type: 'number', defaultValue: 70, min: 0, max: 200, step: 1 },
      { name: 'gsIncorrect', label: 'GS Paper I — Incorrect', type: 'number', defaultValue: 15, min: 0, max: 200, step: 1 },
      { name: 'csatCorrect', label: 'CSAT Paper II — Correct', type: 'number', defaultValue: 55, min: 0, max: 200, step: 1 },
      { name: 'csatIncorrect', label: 'CSAT Paper II — Incorrect', type: 'number', defaultValue: 10, min: 0, max: 200, step: 1 }
    ],
    formula: 'Score = (Correct × +m) − (Incorrect × m × 33.33%); CSAT qualifying = 33% of total',
    formulaExplanation: 'Each paper awards the marks per question for correct answers and deducts one-third of that for incorrect answers. CSAT is qualifying in nature: you must score at least 33% of its total marks. GS Paper I has no fixed qualifying cutoff and is used for merit ranking.',
    example: 'GS Paper I 70 correct / 15 incorrect and CSAT 55 correct / 10 incorrect at 2 marks per question: GS = 140 − 10 = 130, CSAT = 110 − 3.3 = 106.7, combined 236.7. CSAT qualifying marks are 52.8, so the threshold is met.',
    limitations: 'UPSC may change the number of questions, marks and negative-marking rules. The GS Paper I cutoff varies each year based on difficulty and vacancies. This calculator does not determine official qualification — only UPSC can declare results.',
    relatedCalculatorSlugs: ['jee-main-marks-calculator', 'neet-marks-calculator', 'marks-percentage-calculator', 'jee-advanced-marks-calculator'],
    faqs: [
      {
        question: 'What is the UPSC Prelims marking scheme?',
        answer: 'Both GS Paper I and CSAT Paper II award 2 marks per correct answer and deduct one-third of a mark (about 0.66) for each incorrect answer.'
      },
      {
        question: 'Is CSAT qualifying or merit-based?',
        answer: 'CSAT is qualifying only. You need at least 33% of the CSAT total to have your GS Paper I evaluated; GS Paper I determines the merit list.'
      },
      {
        question: 'Does this calculator predict the final result?',
        answer: 'No. It only estimates raw scores. Final qualification depends on the official cutoff, vacancies, and UPSC rules.'
      },
      {
        question: 'Is there a fixed GS Paper I cutoff?',
        answer: 'No. The GS cutoff varies each year based on difficulty and vacancies, so this calculator does not predict qualification.'
      },
      {
        question: 'How many questions are in each paper?',
        answer: 'GS Paper I has 100 questions (200 marks) and CSAT Paper II has 80 questions (160 marks).'
      }
    ]
  },

  // ============================================================================
  // 14. Finance & Money — Currency Converter
  // ============================================================================
  {
    id: 'currency-converter',
    slug: 'currency-converter',
    title: 'Currency Converter',
    shortDescription: 'Convert between major global currencies using indicative exchange rates (USD, INR, EUR, GBP, JPY and more).',
    fullDescription: 'Instantly convert amounts between popular currencies including US Dollar, Indian Rupee, Euro, British Pound, Japanese Yen, UAE Dirham, Singapore Dollar and others. Rates are indicative and user-entered — Calci4U does not fetch live market data.',
    categoryId: 'finance',
    categoryName: 'Finance & Money Calculators',
    inputs: [
      { name: 'amount', label: 'Amount', type: 'number', defaultValue: 1000, min: 0, max: 100000000, step: 1, unit: '' },
      {
        name: 'fromCurrency',
        label: 'From Currency',
        type: 'select',
        defaultValue: 'USD',
        options: [
          { label: 'US Dollar (USD)', value: 'USD' },
          { label: 'Indian Rupee (INR)', value: 'INR' },
          { label: 'Euro (EUR)', value: 'EUR' },
          { label: 'British Pound (GBP)', value: 'GBP' },
          { label: 'Japanese Yen (JPY)', value: 'JPY' },
          { label: 'UAE Dirham (AED)', value: 'AED' },
          { label: 'Singapore Dollar (SGD)', value: 'SGD' },
          { label: 'Canadian Dollar (CAD)', value: 'CAD' },
          { label: 'Australian Dollar (AUD)', value: 'AUD' },
          { label: 'Swiss Franc (CHF)', value: 'CHF' },
          { label: 'Chinese Yuan (CNY)', value: 'CNY' }
        ]
      },
      {
        name: 'toCurrency',
        label: 'To Currency',
        type: 'select',
        defaultValue: 'INR',
        options: [
          { label: 'Indian Rupee (INR)', value: 'INR' },
          { label: 'US Dollar (USD)', value: 'USD' },
          { label: 'Euro (EUR)', value: 'EUR' },
          { label: 'British Pound (GBP)', value: 'GBP' },
          { label: 'Japanese Yen (JPY)', value: 'JPY' },
          { label: 'UAE Dirham (AED)', value: 'AED' },
          { label: 'Singapore Dollar (SGD)', value: 'SGD' },
          { label: 'Canadian Dollar (CAD)', value: 'CAD' },
          { label: 'Australian Dollar (AUD)', value: 'AUD' },
          { label: 'Swiss Franc (CHF)', value: 'CHF' },
          { label: 'Chinese Yuan (CNY)', value: 'CNY' }
        ]
      }
    ],
    formula: 'Converted Amount = Amount × (To Currency Rate / From Currency Rate)',
    formulaExplanation: 'Each currency carries an indicative rate relative to 1 US Dollar. The source amount is first expressed in USD, then converted into the destination currency.',
    example: 'Converting USD 1,000 to Indian Rupees at 1 USD = ₹83.50 gives ₹83,500.',
    limitations: 'Rates are fixed indicative values and are not live market rates. Enter the rate applicable to your transaction. Actual bank or exchange rates may include margins and fees.',
    relatedCalculatorSlugs: ['investment-calculator', 'compound-interest-calculator', 'emi-calculator'],
    faqs: [
      {
        question: 'Does Calci4U fetch live currency rates?',
        answer: 'No. This calculator uses fixed indicative rates that you can adjust. It does not connect to live market data feeds.'
      },
      {
        question: 'Which currencies are supported?',
        answer: 'USD, INR, EUR, GBP, JPY, AED, SGD, CAD, AUD, CHF and CNY, all quoted relative to 1 US Dollar.'
      },
      {
        question: 'How is the conversion calculated?',
        answer: 'Converted Amount = Amount × (To Currency Rate ÷ From Currency Rate), expressing both currencies relative to 1 US Dollar.'
      },
      {
        question: 'Are these live market rates?',
        answer: 'No. Rates are indicative and fixed; enter the rate applicable to your transaction. Actual bank rates may include margins and fees.'
      },
      {
        question: 'Can I convert between any two listed currencies?',
        answer: 'Yes. Pick any source and destination currency from the dropdowns to convert between them.'
      }
    ]
  },

  // ============================================================================
  // 15. Finance & Money — CAGR Calculator
  // ============================================================================
  {
    id: 'cagr-calculator',
    slug: 'cagr-calculator',
    title: 'CAGR Calculator',
    shortDescription: 'Calculate the Compound Annual Growth Rate (CAGR) of an investment over a time period.',
    fullDescription: 'Find the mean annual growth rate of an investment from its beginning value to its ending value over a specified number of years. Useful for comparing mutual funds, stocks, and business growth.',
    categoryId: 'finance',
    categoryName: 'Finance & Money Calculators',
    inputs: [
      { name: 'beginningValue', label: 'Beginning Value', type: 'number', defaultValue: 100000, min: 1, max: 100000000, step: 1000, unit: '₹' },
      { name: 'endingValue', label: 'Ending Value', type: 'number', defaultValue: 200000, min: 1, max: 100000000, step: 1000, unit: '₹' },
      { name: 'years', label: 'Time Period (Years)', type: 'number', defaultValue: 5, min: 0.1, max: 100, step: 0.1, unit: 'Years' }
    ],
    formula: 'CAGR = (Ending Value / Beginning Value)^(1 / Years) − 1',
    formulaExplanation: 'Raises the ratio of ending to beginning value to the power of one over the number of years, then subtracts one and expresses as a percentage.',
    example: 'An investment growing from ₹1,00,000 to ₹2,00,000 over 5 years has a CAGR of approximately 14.87%.',
    limitations: 'CAGR smooths returns and does not reflect year-to-year volatility or the actual path of the investment.',
    relatedCalculatorSlugs: ['compound-interest-calculator', 'investment-calculator', 'rule-of-72-calculator'],
    faqs: [
      {
        question: 'How is CAGR calculated?',
        answer: 'CAGR = (Ending Value ÷ Beginning Value)^(1 ÷ Years) − 1, expressed as a percentage.'
      },
      {
        question: 'How is CAGR different from absolute returns?',
        answer: 'Absolute returns measure total growth over the whole period; CAGR expresses that growth as a smoothed annual rate, making investments of different durations comparable.'
      },
      {
        question: 'Does CAGR reflect year-to-year volatility?',
        answer: 'No. CAGR smooths the path and does not show the ups and downs in between.'
      },
      {
        question: 'Can I use it for any investment?',
        answer: 'Yes. It works for mutual funds, stocks, business growth, or any investment with a known beginning and ending value.'
      },
      {
        question: 'What if the ending value is lower than the beginning value?',
        answer: 'The CAGR will be negative, indicating a decline over the period.'
      }
    ]
  },

  // ============================================================================
  // 16. Finance & Money — Rule of 72 Calculator
  // ============================================================================
  {
    id: 'rule-of-72-calculator',
    slug: 'rule-of-72-calculator',
    title: 'Rule of 72 Calculator',
    shortDescription: 'Estimate how many years it takes for an investment to double at a given annual return rate.',
    fullDescription: 'The Rule of 72 is a quick mental shortcut: divide 72 by the annual interest or return rate to estimate the doubling time. Also shows the exact logarithmic result for comparison.',
    categoryId: 'finance',
    categoryName: 'Finance & Money Calculators',
    inputs: [
      { name: 'annualReturnPercent', label: 'Annual Return Rate', type: 'number', defaultValue: 12, min: 0.1, max: 100, step: 0.1, unit: '%' }
    ],
    formula: 'Years to Double ≈ 72 ÷ Annual Return Rate',
    formulaExplanation: 'Divides 72 by the annual percentage rate to approximate the number of years required for an investment to double in value.',
    example: 'At a 12% annual return, your money doubles in roughly 72 ÷ 12 = 6 years.',
    limitations: 'The rule is an approximation and is most accurate for rates between 6% and 10%. Use the exact logarithmic result for precision.',
    relatedCalculatorSlugs: ['cagr-calculator', 'compound-interest-calculator', 'investment-calculator'],
    faqs: [
      {
        question: 'Why 72?',
        answer: '72 is used because it has many divisors (2, 3, 4, 6, 8, 9, 12) making mental math easy, and it approximates ln(2) × 100 ≈ 69.3 reasonably well across common interest rates.'
      }
    ]
  },

  // ============================================================================
  // 17. Finance & Money — Home Affordability Calculator
  // ============================================================================
  {
    id: 'home-affordability-calculator',
    slug: 'home-affordability-calculator',
    title: 'Home Affordability Calculator',
    shortDescription: 'Estimate the maximum home price you can afford based on income, debt, down payment, interest rate and loan term.',
    fullDescription: 'Determine your home-buying budget using the standard 28/36 debt-to-income rules: housing costs should stay within 28% of gross monthly income, and total debt within 36%.',
    categoryId: 'finance',
    categoryName: 'Finance & Money Calculators',
    inputs: [
      { name: 'monthlyIncome', label: 'Gross Monthly Income', type: 'number', defaultValue: 60000, min: 0, max: 10000000, step: 1000, unit: '₹' },
      { name: 'monthlyDebt', label: 'Monthly Debt Payments', type: 'number', defaultValue: 10000, min: 0, max: 10000000, step: 500, unit: '₹' },
      { name: 'downPayment', label: 'Down Payment', type: 'number', defaultValue: 500000, min: 0, max: 100000000, step: 50000, unit: '₹' },
      { name: 'annualInterestRate', label: 'Home Loan Interest Rate', type: 'number', defaultValue: 8.5, min: 1, max: 30, step: 0.1, unit: '%' },
      { name: 'loanTermYears', label: 'Loan Term', type: 'number', defaultValue: 20, min: 1, max: 30, step: 1, unit: 'Years' }
    ],
    formula: 'Max Housing Payment = min(28% of income, 36% of income − debt) | Max Loan = PV of that payment | Max Price = Loan + Down Payment',
    formulaExplanation: 'Applies front-end (28%) and back-end (36%) debt-to-income caps, derives the affordable monthly housing payment, then computes the loan present value and adds the down payment.',
    example: 'With ₹60,000 monthly income, ₹10,000 debt, ₹5,00,000 down payment at 8.5% for 20 years, you can afford roughly ₹18.4 lakh including the down payment.',
    limitations: 'Uses standard 28/36 DTI rules. Lenders also consider credit score, employment history, property taxes, insurance and local regulations.',
    relatedCalculatorSlugs: ['emi-calculator', 'mortgage-calculator'],
    faqs: [
      {
        question: 'What are the 28/36 rules?',
        answer: 'Spend no more than 28% of gross monthly income on housing and no more than 36% on total debt (including housing). These are common lender guidelines, not guarantees.'
      }
    ]
  },

  // ============================================================================
  // 18. Finance & Money — Credit Card Payoff Calculator
  // ============================================================================
  {
    id: 'credit-card-payoff-calculator',
    slug: 'credit-card-payoff-calculator',
    title: 'Credit Card Payoff Calculator',
    shortDescription: 'Estimate how long it takes to pay off a credit card balance and the total interest you will pay.',
    fullDescription: 'Enter your outstanding balance, annual interest rate and monthly payment to see the number of months to become debt-free, total interest cost and total amount paid.',
    categoryId: 'finance',
    categoryName: 'Finance & Money Calculators',
    inputs: [
      { name: 'balance', label: 'Outstanding Balance', type: 'number', defaultValue: 100000, min: 0, max: 10000000, step: 1000, unit: '₹' },
      { name: 'annualInterestRate', label: 'Annual Interest Rate', type: 'number', defaultValue: 18, min: 1, max: 60, step: 0.5, unit: '%' },
      { name: 'monthlyPayment', label: 'Monthly Payment', type: 'number', defaultValue: 5000, min: 0, max: 1000000, step: 500, unit: '₹' }
    ],
    formula: 'Months = −log(1 − r × B / P) ÷ log(1 + r), where r = monthly rate, B = balance, P = monthly payment',
    formulaExplanation: 'Solves the reducing-balance amortization equation for the number of periods, then simulates month-by-month to compute total interest and total paid.',
    example: 'A ₹1,00,000 balance at 18% p.a. with a ₹5,000 monthly payment takes about 24 months and costs roughly ₹20,000 in interest.',
    limitations: 'Assumes a fixed monthly payment and fixed interest rate. Does not include new charges, annual fees, or minimum-payment rules that change as the balance falls.',
    relatedCalculatorSlugs: ['emi-calculator', 'loan-calculator'],
    faqs: [
      {
        question: 'What if my payment is less than the monthly interest?',
        answer: 'The balance will never decrease. You must pay more than the interest charged each month to make progress.'
      }
    ]
  },

  // ============================================================================
  // 19. Health & Fitness — Body Fat Calculator
  // ============================================================================
  {
    id: 'body-fat-calculator',
    slug: 'body-fat-calculator',
    title: 'Body Fat Calculator',
    shortDescription: 'Estimate body fat percentage using the U.S. Navy circumference method.',
    fullDescription: 'Estimate your body fat percentage from height, waist, neck and (for women) hip measurements using the clinically used U.S. Navy formula, with classification by fitness category.',
    categoryId: 'health-fitness',
    categoryName: 'Health & Fitness Calculators',
    inputs: [
      {
        name: 'gender',
        label: 'Biological Sex',
        type: 'select',
        defaultValue: 'male',
        options: [
          { label: 'Male', value: 'male' },
          { label: 'Female', value: 'female' }
        ]
      },
      { name: 'height', label: 'Height', type: 'number', defaultValue: 175, min: 100, max: 250, step: 1, unit: 'cm' },
      { name: 'waist', label: 'Waist Circumference (at navel)', type: 'number', defaultValue: 82, min: 20, max: 250, step: 0.5, unit: 'cm' },
      { name: 'neck', label: 'Neck Circumference', type: 'number', defaultValue: 38, min: 10, max: 100, step: 0.5, unit: 'cm' },
      { name: 'hip', label: 'Hip Circumference (at widest point)', type: 'number', defaultValue: 95, min: 20, max: 250, step: 0.5, unit: 'cm', helpText: 'Required for females' }
    ],
    formula: 'Men: 86.010·log₁₀(waist − neck) − 70.041·log₁₀(height) + 36.76 | Women: 163.205·log₁₀(waist + hip − neck) − 97.684·log₁₀(height) + 36.76',
    formulaExplanation: 'The U.S. Navy method estimates body fat percentage from circumference measurements, with separate equations for men and women.',
    example: 'A 175 cm male with an 82 cm waist and 38 cm neck has an estimated body fat of roughly 21% (average range).',
    limitations: 'This is an estimation method, not a clinical measurement. Accuracy varies with hydration, measurement technique and body composition.',
    relatedCalculatorSlugs: ['bmi-calculator', 'bmr-calculator', 'ideal-weight-calculator'],
    faqs: [
      {
        question: 'How accurate is the Navy method?',
        answer: 'It typically estimates within 3–4 percentage points of hydrostatic weighing for most people, but results vary by individual.'
      },
      {
        question: 'Where do I measure the waist?',
        answer: 'Measure horizontally at the level of the navel, breathing out normally, without pulling the tape tight.'
      }
    ]
  },

  // ============================================================================
  // 20. Health & Fitness — Target Heart Rate Calculator
  // ============================================================================
  {
    id: 'target-heart-rate-calculator',
    slug: 'target-heart-rate-calculator',
    title: 'Target Heart Rate Calculator',
    shortDescription: 'Calculate safe target heart rate zones for exercise based on age and resting heart rate.',
    fullDescription: 'Uses the Karvonen formula to determine your maximum heart rate and heart-rate-reserve training zones: very light, fat burn, cardio, anaerobic and maximum.',
    categoryId: 'health-fitness',
    categoryName: 'Health & Fitness Calculators',
    inputs: [
      { name: 'age', label: 'Age', type: 'number', defaultValue: 30, min: 10, max: 100, step: 1, unit: 'Years' },
      { name: 'restingHeartRate', label: 'Resting Heart Rate', type: 'number', defaultValue: 60, min: 30, max: 120, step: 1, unit: 'bpm' }
    ],
    formula: 'Max HR = 220 − Age | Target HR = Resting HR + (Max HR − Resting HR) × Intensity %',
    formulaExplanation: 'Subtracts age from 220 for maximum heart rate, computes heart rate reserve, then applies intensity percentages for each training zone.',
    example: 'A 30-year-old with a 60 bpm resting heart rate has a max of 190 bpm; the fat-burn zone (60–70%) is roughly 138–151 bpm.',
    limitations: 'The 220 − age formula is an estimate. Actual maximum heart rate varies; consult a medical professional before beginning intense exercise.',
    relatedCalculatorSlugs: ['bmr-calculator', 'calorie-calculator', 'maintenance-calories-calculator'],
    faqs: [
      {
        question: 'What is heart rate reserve?',
        answer: 'Heart rate reserve is your maximum heart rate minus your resting heart rate. It is used in the Karvonen formula to personalize training zones.'
      }
    ]
  },

  // ============================================================================
  // 21. Health & Fitness — Pregnancy Due Date Calculator
  // ============================================================================
  {
    id: 'pregnancy-due-date-calculator',
    slug: 'pregnancy-due-date-calculator',
    title: 'Pregnancy Due Date Calculator',
    shortDescription: 'Estimate your baby\'s due date from the first day of your last menstrual period (LMP).',
    fullDescription: 'Uses Naegele\'s rule to estimate the expected date of delivery (EDD), typically 280 days (40 weeks) from the first day of your last period. Shows current pregnancy week and trimester.',
    categoryId: 'health-fitness',
    categoryName: 'Health & Fitness Calculators',
    inputs: [
      { name: 'lastMenstrualPeriod', label: 'First Day of Last Period', type: 'date', defaultValue: new Date().toISOString().slice(0, 10) }
    ],
    formula: 'Due Date = Last Menstrual Period + 280 days (Naegele\'s rule)',
    formulaExplanation: 'Adds 280 days (40 weeks) to the first day of the last menstrual period, the standard clinical estimate for a full-term pregnancy.',
    example: 'If your last period began on January 1, your estimated due date is around October 8 (40 weeks later).',
    limitations: 'Only about 4% of babies are born on their exact due date. This is an estimate — consult your healthcare provider for confirmation.',
    relatedCalculatorSlugs: ['age-calculator', 'date-difference-calculator'],
    faqs: [
      {
        question: 'Is the due date exact?',
        answer: 'No. It is an estimate based on a 28-day cycle; actual delivery can occur a few weeks before or after.'
      }
    ]
  },

  // ============================================================================
  // 22. Age & Date — Birthday Calculator
  // ============================================================================
  {
    id: 'birthday-calculator',
    slug: 'birthday-calculator',
    title: 'Birthday Calculator',
    shortDescription: 'Find the day of the week you were born, your exact age, days lived and countdown to your next birthday.',
    fullDescription: 'Enter your date of birth to learn the day of the week you were born, your precise age in years, months and days, total days lived, and when your next birthday falls.',
    categoryId: 'age-date',
    categoryName: 'Age & Date Calculators',
    inputs: [
      { name: 'birthDate', label: 'Date of Birth', type: 'date', defaultValue: new Date().toISOString().slice(0, 10) }
    ],
    formula: 'Age = Today − Date of Birth (calendar-aware); Next Birthday = next occurrence of month/day',
    formulaExplanation: 'Computes exact elapsed time from birth to today accounting for leap years and month lengths, then locates the next annual birthday.',
    example: 'Someone born on a Monday has lived over 10,000 days and their next birthday arrives in a few months.',
    limitations: 'Age is calculated to the current calendar date; exact time of birth is not factored in.',
    relatedCalculatorSlugs: ['age-calculator', 'age-difference-calculator', 'date-difference-calculator'],
    faqs: [
      {
        question: 'Does it handle leap year birthdays (Feb 29)?',
        answer: 'Yes. Leap-day birthdays are recognized, and the next birthday is computed against the calendar year in progress.'
      }
    ]
  },

  // ============================================================================
  // 23. Age & Date — Date Add / Subtract Calculator
  // ============================================================================
  {
    id: 'date-add-subtract-calculator',
    slug: 'date-add-subtract-calculator',
    title: 'Date Add / Subtract Calculator',
    shortDescription: 'Add or subtract years, months and days from any date to find a past or future date.',
    fullDescription: 'Start from any date and add or subtract a span of years, months and days. Useful for calculating contract expiry dates, project deadlines, anniversaries or historical dates.',
    categoryId: 'age-date',
    categoryName: 'Age & Date Calculators',
    inputs: [
      { name: 'baseDate', label: 'Base Date', type: 'date', defaultValue: new Date().toISOString().slice(0, 10) },
      {
        name: 'operation',
        label: 'Operation',
        type: 'select',
        defaultValue: 'add',
        options: [
          { label: 'Add time', value: 'add' },
          { label: 'Subtract time', value: 'subtract' }
        ]
      },
      { name: 'years', label: 'Years', type: 'number', defaultValue: 0, min: 0, max: 100, step: 1, unit: 'Years' },
      { name: 'months', label: 'Months', type: 'number', defaultValue: 0, min: 0, max: 100, step: 1, unit: 'Months' },
      { name: 'days', label: 'Days', type: 'number', defaultValue: 0, min: 0, max: 365, step: 1, unit: 'Days' }
    ],
    formula: 'Result Date = Base Date ± (Years + Months + Days) (calendar-aware)',
    formulaExplanation: 'Shifts the base date forward or backward by the requested years, months and days, handling month rollovers and leap years.',
    example: 'Adding 1 year and 30 days to January 15, 2025 gives February 14, 2026.',
    limitations: 'Calendar-aware month arithmetic may shift the day-of-month at month boundaries (e.g., one month after January 31 is February 28/29).',
    relatedCalculatorSlugs: ['date-difference-calculator', 'birthday-calculator', 'working-days-calculator'],
    faqs: [
      {
        question: 'Can I calculate dates in the past?',
        answer: 'Yes. Choose "Subtract time" to move the base date backward into the past.'
      }
    ]
  },

  // ============================================================================
  // 24. Mathematics — Area Calculator
  // ============================================================================
  {
    id: 'area-calculator',
    slug: 'area-calculator',
    title: 'Area Calculator',
    shortDescription: 'Calculate the area and perimeter of circles, rectangles, triangles and squares.',
    fullDescription: 'Enter dimensions for a circle (radius), rectangle (length × width), triangle (base × height) or square (side) to instantly get the area and perimeter.',
    categoryId: 'mathematics',
    categoryName: 'Mathematics Calculators',
    inputs: [
      {
        name: 'shape',
        label: 'Shape',
        type: 'select',
        defaultValue: 'circle',
        options: [
          { label: 'Circle', value: 'circle' },
          { label: 'Rectangle', value: 'rectangle' },
          { label: 'Triangle', value: 'triangle' },
          { label: 'Square', value: 'square' }
        ]
      },
      { name: 'dimensionA', label: 'Dimension A (radius / length / base / side)', type: 'number', defaultValue: 10, min: 0, max: 1000000, step: 0.1 },
      { name: 'dimensionB', label: 'Dimension B (width / height)', type: 'number', defaultValue: 10, min: 0, max: 1000000, step: 0.1, helpText: 'Used for rectangle and triangle' }
    ],
    formula: 'Circle: A = πr² | Rectangle: A = l × w | Triangle: A = ½ × b × h | Square: A = s²',
    formulaExplanation: 'Each shape uses its standard geometric formula; perimeter is the circumference (circle), boundary length (rectangle/triangle), or 4 × side (square).',
    example: 'A circle of radius 10 has an area of approximately 314.16 square units and a circumference of 62.83 units.',
    limitations: 'Results are in generic square units; enter all dimensions in the same unit for meaningful output.',
    relatedCalculatorSlugs: ['square-root-calculator', 'percentage-calculator'],
    faqs: [
      {
        question: 'What units does the result use?',
        answer: 'Generic square units. If you enter centimeters, the area is in square centimeters; keep all inputs in one unit.'
      }
    ]
  },

  // ============================================================================
  // 25. Mathematics — Exponent / Power Calculator
  // ============================================================================
  {
    id: 'exponent-calculator',
    slug: 'exponent-calculator',
    title: 'Exponent Calculator',
    shortDescription: 'Raise a base number to any exponent power (x^y).',
    fullDescription: 'Computes base raised to the power of exponent. Handles positive and negative exponents, fractional powers and large results.',
    categoryId: 'mathematics',
    categoryName: 'Mathematics Calculators',
    inputs: [
      { name: 'base', label: 'Base (x)', type: 'number', defaultValue: 2, min: -1000000, max: 1000000, step: 0.1 },
      { name: 'exponent', label: 'Exponent (y)', type: 'number', defaultValue: 10, min: -1000, max: 1000, step: 0.1 }
    ],
    formula: 'Result = x^y',
    formulaExplanation: 'Multiplies the base by itself exponent times for positive integers; uses standard power rules for fractional and negative exponents.',
    example: '2 raised to the power of 10 equals 1,024.',
    limitations: 'Very large results may lose precision; negative bases with fractional exponents can produce complex results not shown here.',
    relatedCalculatorSlugs: ['square-root-calculator', 'scientific-calculator'],
    faqs: [
      {
        question: 'What does a negative exponent mean?',
        answer: 'A negative exponent means the reciprocal: x^(−y) = 1 / (x^y).'
      }
    ]
  },

  // ============================================================================
  // 26. Business — Invoice Calculator
  // ============================================================================
  {
    id: 'invoice-calculator',
    slug: 'invoice-calculator',
    title: 'Invoice Calculator',
    shortDescription: 'Create an invoice total from line items, with optional discount and tax.',
    fullDescription: 'Enter line items as description:quantity:unitPrice pairs, add a discount percentage and tax rate, and get the subtotal, discount, tax and grand total instantly.',
    categoryId: 'business',
    categoryName: 'Business Calculators',
    inputs: [
      { name: 'lineItems', label: 'Line Items (Description:Qty:Price)', type: 'text', defaultValue: 'Web Design: 1: 5000, Hosting: 12: 500', helpText: 'Comma-separated pairs like Web Design: 1: 5000, Domain: 1: 1200' },
      { name: 'taxPercent', label: 'Tax Rate', type: 'number', defaultValue: 18, min: 0, max: 100, step: 0.5, unit: '%' },
      { name: 'discountPercent', label: 'Discount', type: 'number', defaultValue: 0, min: 0, max: 100, step: 0.5, unit: '%' }
    ],
    formula: 'Total = (Σ quantity × unitPrice) × (1 − discount%) × (1 + tax%)',
    formulaExplanation: 'Sums all line item amounts, applies the discount to the subtotal, then applies tax to the discounted amount.',
    example: 'Items worth ₹11,000 with 10% discount and 18% tax: subtotal ₹11,000 − discount ₹1,100 + tax ₹1,782 = total ₹11,682.',
    limitations: 'Discount is applied before tax. Line items must follow the description:quantity:price format.',
    relatedCalculatorSlugs: ['profit-margin-calculator', 'gst-calculator', 'vat-calculator'],
    faqs: [
      {
        question: 'Is discount applied before or after tax?',
        answer: 'Discount is applied to the subtotal first, and tax is calculated on the discounted amount.'
      }
    ]
  },

  // ============================================================================
  // 27. Business — Payback Period Calculator
  // ============================================================================
  {
    id: 'payback-period-calculator',
    slug: 'payback-period-calculator',
    title: 'Payback Period Calculator',
    shortDescription: 'Calculate how long it takes to recover an initial investment from annual cash flows.',
    fullDescription: 'Divide the initial investment by the annual cash inflow to find the payback period in years and months. Helpful for evaluating projects, equipment purchases and business investments.',
    categoryId: 'business',
    categoryName: 'Business Calculators',
    inputs: [
      { name: 'initialInvestment', label: 'Initial Investment', type: 'number', defaultValue: 500000, min: 0, max: 100000000, step: 10000, unit: '₹' },
      { name: 'annualCashFlow', label: 'Annual Cash Flow', type: 'number', defaultValue: 100000, min: 0, max: 10000000, step: 1000, unit: '₹' }
    ],
    formula: 'Payback Period = Initial Investment ÷ Annual Cash Flow',
    formulaExplanation: 'Divides the upfront investment by the steady annual cash inflow to estimate how many years (and fractional months) until the investment is recovered.',
    example: 'An investment of ₹5,00,000 generating ₹1,00,000 per year pays back in 5 years.',
    limitations: 'Ignores the time value of money, cash flows after payback, and irregular or variable inflows. Use NPV or IRR for full investment appraisal.',
    relatedCalculatorSlugs: ['roi-calculator', 'break-even-calculator', 'cagr-calculator'],
    faqs: [
      {
        question: 'What is the main drawback of payback period?',
        answer: 'It ignores the time value of money and any returns earned after the payback date, so it should not be the only investment criterion.'
      }
    ]
  },

  // ============================================================================
  // 28. Everyday Life — Cooking Measurement Converter
  // ============================================================================
  {
    id: 'cooking-converter-calculator',
    slug: 'cooking-converter-calculator',
    title: 'Cooking Measurement Converter',
    shortDescription: 'Convert cooking measurements between teaspoons, tablespoons, cups, milliliters, liters and more.',
    fullDescription: 'Convert recipe measurements across US customary and metric units: teaspoons, tablespoons, fluid ounces, cups, pints, quarts, gallons, milliliters and liters.',
    categoryId: 'everyday-life',
    categoryName: 'Everyday Life Calculators',
    inputs: [
      { name: 'value', label: 'Value', type: 'number', defaultValue: 1, min: 0, max: 1000000, step: 0.1 },
      {
        name: 'fromUnit',
        label: 'From Unit',
        type: 'select',
        defaultValue: 'cup',
        options: [
          { label: 'Teaspoon (tsp)', value: 'teaspoon' },
          { label: 'Tablespoon (tbsp)', value: 'tablespoon' },
          { label: 'Fluid Ounce (fl oz)', value: 'fluid-ounce' },
          { label: 'Cup (cup)', value: 'cup' },
          { label: 'Pint (pt)', value: 'pint' },
          { label: 'Quart (qt)', value: 'quart' },
          { label: 'Gallon (gal)', value: 'gallon' },
          { label: 'Milliliter (ml)', value: 'milliliter' },
          { label: 'Liter (L)', value: 'liter' }
        ]
      },
      {
        name: 'toUnit',
        label: 'To Unit',
        type: 'select',
        defaultValue: 'milliliter',
        options: [
          { label: 'Milliliter (ml)', value: 'milliliter' },
          { label: 'Liter (L)', value: 'liter' },
          { label: 'Teaspoon (tsp)', value: 'teaspoon' },
          { label: 'Tablespoon (tbsp)', value: 'tablespoon' },
          { label: 'Fluid Ounce (fl oz)', value: 'fluid-ounce' },
          { label: 'Cup (cup)', value: 'cup' },
          { label: 'Pint (pt)', value: 'pint' },
          { label: 'Quart (qt)', value: 'quart' },
          { label: 'Gallon (gal)', value: 'gallon' }
        ]
      }
    ],
    formula: 'Converted = Value × (From Unit in mL ÷ To Unit in mL)',
    formulaExplanation: 'Converts the source value to milliliters using standard US cooking measures, then divides by the target unit\'s milliliter equivalent.',
    example: '1 cup equals 236.59 milliliters or about 16 tablespoons.',
    limitations: 'Uses US customary volumes; imperial (UK) measures differ slightly. Results are rounded for recipe practicality.',
    relatedCalculatorSlugs: ['length-converter', 'weight-converter'],
    faqs: [
      {
        question: 'How many teaspoons in a tablespoon?',
        answer: 'There are 3 teaspoons in 1 tablespoon.'
      }
    ]
  },

  // ============================================================================
  // 29. Mathematics — Percentage Decrease Calculator
  // ============================================================================
  {
    id: 'percentage-decrease-calculator',
    slug: 'percentage-decrease-calculator',
    title: 'Percentage Decrease Calculator',
    shortDescription: 'Calculate how much a value has dropped as a percentage of its original amount, with step-by-step working.',
    seoDescription: 'Calculate percentage decrease between an original and new value using the percentage decrease formula, with a worked example and step-by-step results.',
    fullDescription: 'Find how much a value has dropped as a percentage of its original amount. Enter the original and new values to get the percentage decrease instantly, along with the exact amount of the drop and a clear step-by-step working. It is ideal for markdowns, falling prices, shrinking budgets, and any comparison where a number moves downward.',
    categoryId: 'mathematics',
    categoryName: 'Mathematics Calculators',
    isRecentlyAdded: true,
    inputs: [
      { name: 'originalValue', label: 'Original Value', type: 'number', defaultValue: 200, min: -100000000, max: 100000000, step: 0.01 },
      { name: 'newValue', label: 'New Value', type: 'number', defaultValue: 150, min: -100000000, max: 100000000, step: 0.01 }
    ],
    formula: 'Percentage Decrease = ((Original − New) ÷ Original) × 100',
    formulaExplanation: 'Subtract the new value from the original value, divide the difference by the original value, and multiply by 100. A positive result is a decrease; a negative result means the value actually increased.',
    example: 'A price falling from ₹200 to ₹150: ((200 − 150) ÷ 200) × 100 = 25% decrease.',
    limitations: 'The original value cannot be zero, because division by zero is undefined. Enter values in the same unit so the difference is meaningful.',
    relatedCalculatorSlugs: ['percent-change-calculator', 'percentage-increase-calculator', 'discount-calculator', 'reverse-percentage-calculator'],
    howItWorks: 'The calculator subtracts the new value from the original value, divides that difference by the original value, then multiplies by 100 to express the drop as a percentage. A positive answer is a decrease, while a negative answer means the value rose instead.',
    useCases: [
      'Working out the discount percentage on a marked-down product.',
      'Measuring a fall in price, salary, weight, or website traffic.',
      'Comparing a budget cut against the previous period.'
    ],
    faqs: [
      {
        question: 'How do you calculate percentage decrease?',
        answer: 'Subtract the new value from the original value, divide by the original value, and multiply by 100: ((Original − New) ÷ Original) × 100.'
      },
      {
        question: 'What is the percentage decrease formula?',
        answer: 'Percentage Decrease = ((Original Value − New Value) ÷ Original Value) × 100. The original value must not be zero.'
      },
      {
        question: 'Can I use this as a discount percentage calculator?',
        answer: 'Yes. Enter the original price and the sale price to find the percentage discount applied.'
      },
      {
        question: 'What if the new value is higher than the original?',
        answer: 'The result becomes negative, which indicates a percentage increase rather than a decrease.'
      }
    ]
  },

  // ============================================================================
  // 30. Mathematics — Percent Change Calculator
  // ============================================================================
  {
    id: 'percent-change-calculator',
    slug: 'percent-change-calculator',
    title: 'Percent Change Calculator',
    shortDescription: 'Calculate the signed percentage change between two values, showing positive and negative growth with working.',
    seoDescription: 'Calculate percent change between two values with the percentage change formula. See positive and negative percentage change with step-by-step working.',
    fullDescription: 'Measure the relative change between an original value and a new one, whether it rises or falls. This calculator returns a signed percentage change using the absolute original value as the baseline, so positive results mean growth and negative results mean decline. Enter both figures to see the difference, direction, and full working instantly.',
    categoryId: 'mathematics',
    categoryName: 'Mathematics Calculators',
    isRecentlyAdded: true,
    inputs: [
      { name: 'originalValue', label: 'Original Value', type: 'number', defaultValue: 200, min: -100000000, max: 100000000, step: 0.01 },
      { name: 'newValue', label: 'New Value', type: 'number', defaultValue: 250, min: -100000000, max: 100000000, step: 0.01 }
    ],
    formula: 'Percent Change = ((New − Original) ÷ |Original|) × 100',
    formulaExplanation: 'Subtract the original value from the new value, divide by the absolute original value, and multiply by 100. The sign of the answer shows the direction: positive is an increase, negative is a decrease.',
    example: 'A value rising from 200 to 250: ((250 − 200) ÷ 200) × 100 = +25% (a 25% increase).',
    limitations: 'The original value cannot be zero. Using the absolute value in the denominator keeps the sign meaningful when the original value is negative.',
    relatedCalculatorSlugs: ['percentage-increase-calculator', 'percentage-decrease-calculator', 'percent-difference-calculator', 'percentage-calculator'],
    howItWorks: 'The calculator finds the difference between the new and original values, divides it by the absolute original value, and multiplies by 100. Keeping the sign makes positive and negative percentage change immediately clear.',
    useCases: [
      'Tracking revenue, profit, or user growth month over month.',
      'Comparing this year’s figures with last year’s results.',
      'Measuring positive and negative percentage change in test scores or prices.'
    ],
    faqs: [
      {
        question: 'How do you calculate percent change?',
        answer: 'Percent Change = ((New Value − Original Value) ÷ |Original Value|) × 100. The absolute original value keeps the sign correct.'
      },
      {
        question: 'What is the percentage change formula?',
        answer: 'Percentage Change = ((New − Original) ÷ |Original|) × 100. A positive result is an increase and a negative result is a decrease.'
      },
      {
        question: 'What is positive and negative percentage change?',
        answer: 'A positive percentage change means the value grew; a negative percentage change means it shrank. The sign shows direction at a glance.'
      },
      {
        question: 'How is percent change different from percent difference?',
        answer: 'Percent change measures movement from an original baseline, so order matters. Percent difference compares two values equally and is always non-negative.'
      }
    ]
  },

  // ============================================================================
  // 31. Mathematics — Percent Difference Calculator
  // ============================================================================
  {
    id: 'percent-difference-calculator',
    slug: 'percent-difference-calculator',
    title: 'Percent Difference Calculator',
    shortDescription: 'Calculate the percentage difference between two values relative to their average, with full working.',
    seoDescription: 'Calculate the percentage difference between two values using the percentage difference formula, with a worked example and step-by-step results.',
    fullDescription: 'Compare two independent values and express how far apart they are as a percentage of their average. Unlike percent change, percentage difference treats both numbers equally and always returns a non-negative result, making it ideal for comparing two measurements, estimates, or experimental readings. Enter any two values to see the difference and step-by-step working.',
    categoryId: 'mathematics',
    categoryName: 'Mathematics Calculators',
    isRecentlyAdded: true,
    inputs: [
      { name: 'valueA', label: 'Value A', type: 'number', defaultValue: 120, min: -100000000, max: 100000000, step: 0.01 },
      { name: 'valueB', label: 'Value B', type: 'number', defaultValue: 150, min: -100000000, max: 100000000, step: 0.01 }
    ],
    formula: 'Percent Difference = (|A − B| ÷ ((|A| + |B|) ÷ 2)) × 100',
    formulaExplanation: 'Take the absolute difference of the two values, divide it by the average of their absolute values, and multiply by 100. The result is always non-negative because neither value is treated as the baseline.',
    example: 'Comparing 120 and 150: (|120 − 150| ÷ ((120 + 150) ÷ 2)) × 100 = (30 ÷ 135) × 100 ≈ 22.22%.',
    limitations: 'Percentage difference is undefined when both values are zero, because the average is zero. It is symmetric, so the order of the values does not matter.',
    relatedCalculatorSlugs: ['percent-change-calculator', 'percentage-calculator', 'average-calculator', 'percentage-decrease-calculator'],
    howItWorks: 'The calculator takes the absolute difference between the two values, divides it by their average, and multiplies by 100. Because it uses the average as the reference and ignores order, the answer is always the same size regardless of which value comes first.',
    useCases: [
      'Comparing two experimental or estimated measurements.',
      'Checking how far apart two suppliers’ quotes are.',
      'Measuring the spread between two data points in a report.'
    ],
    faqs: [
      {
        question: 'What is the percentage difference formula?',
        answer: 'Percentage Difference = (|A − B| ÷ ((|A| + |B|) ÷ 2)) × 100, where the denominator is the average of the two values.'
      },
      {
        question: 'How do you calculate percent difference?',
        answer: 'Find the absolute difference of the two values, divide by their average, and multiply by 100.'
      },
      {
        question: 'What is percentage difference vs percentage change?',
        answer: 'Percentage change measures movement from an original value and can be negative. Percentage difference compares two values symmetrically and is always non-negative.'
      },
      {
        question: 'Does the order of the values matter?',
        answer: 'No. Percentage difference is symmetric, so swapping the two values gives the same result.'
      }
    ]
  },

  // ============================================================================
  // 32. Mathematics — Reverse Percentage Calculator
  // ============================================================================
  {
    id: 'reverse-percentage-calculator',
    slug: 'reverse-percentage-calculator',
    title: 'Reverse Percentage Calculator',
    shortDescription: 'Work backwards to find the original value after an increase, decrease, or discount, or a whole from a part.',
    seoDescription: 'Reverse percentage calculator: find the original price before a discount, recover a value after an increase or decrease, or find a whole from a part.',
    fullDescription: 'Work backwards from a result to the number that produced it. Choose whether a value was increased, decreased, or discounted, or whether you know a part and its percentage and need the whole. This calculator recovers original prices before a discount, pre-increase amounts, and totals from a known percentage share, with instant step-by-step working.',
    categoryId: 'mathematics',
    categoryName: 'Mathematics Calculators',
    isRecentlyAdded: true,
    inputs: [
      {
        name: 'mode',
        label: 'Calculation Type',
        type: 'select',
        defaultValue: 'original-increase',
        options: [
          { label: 'Original value before an increase', value: 'original-increase' },
          { label: 'Original value before a decrease', value: 'original-decrease' },
          { label: 'Original price before a discount', value: 'original-discount' },
          { label: 'Whole from a known part and percentage', value: 'whole-from-part' }
        ]
      },
      { name: 'knownValue', label: 'Known Value', type: 'number', defaultValue: 125, min: -100000000, max: 100000000, step: 0.01, helpText: 'Final amount after the change, or the known part when finding a whole' },
      { name: 'percentage', label: 'Percentage', type: 'number', defaultValue: 25, min: -100, max: 100, step: 0.01, unit: '%' }
    ],
    formula: 'Increase: Original = Final ÷ (1 + p/100) | Decrease/Discount: Original = Final ÷ (1 − p/100) | Whole = Part × 100 ÷ p',
    formulaExplanation: 'Reverse the effect of a percentage change by dividing the final amount by one plus or minus the percentage rate. To find a whole from a part, multiply the part by 100 and divide by the known percentage.',
    example: 'A jacket costs ₹1,250 after a 20% discount, so the original price was 1250 ÷ (1 − 0.20) = ₹1,562.50. Likewise, if 25 is 20% of a number, the whole is 25 × 100 ÷ 20 = 125.',
    limitations: 'A decrease or discount percentage must be below 100%, and the percentage cannot be zero when finding a whole. Very small percentages can produce large original values.',
    relatedCalculatorSlugs: ['discount-calculator', 'percentage-decrease-calculator', 'percentage-calculator', 'percentage-increase-calculator'],
    howItWorks: 'The calculator identifies which reverse percentage problem you are solving, then rearranges the standard percentage formula to isolate the unknown original value or whole. Enter the final amount and the percentage rate, and the original figure is recovered instantly.',
    useCases: [
      'Finding the original price before a discount or sale.',
      'Recovering a pre-increase amount, such as a salary before a raise.',
      'Finding a whole when you know a part and its percentage share.'
    ],
    faqs: [
      {
        question: 'How do I calculate the original price before a discount?',
        answer: 'Divide the sale price by (1 − discount rate). For a 20% discount, divide by 0.80.'
      },
      {
        question: 'How do I find the original value from a percentage?',
        answer: 'For an increase, divide the final value by (1 + rate); for a decrease or discount, divide by (1 − rate).'
      },
      {
        question: 'Can this calculator find a whole from a part?',
        answer: 'Yes. Choose “Whole from a known part and percentage”, enter the part and its percentage, and the calculator returns the whole.'
      },
      {
        question: 'What if the discount is 100%?',
        answer: 'The original price cannot be recovered from a 100% discount, because the final price would be zero and the calculation is undefined.'
      }
    ]
  },

  // ============================================================================
  // 33. Mathematics — Percentage of a Number Calculator
  // ============================================================================
  {
    id: 'percentage-of-a-number-calculator',
    slug: 'percentage-of-a-number-calculator',
    title: 'Percentage of a Number Calculator',
    shortDescription: 'Calculate what any percentage of a number equals, with the formula and step-by-step working.',
    seoDescription: 'Calculate percentage of a number instantly. Find what is X percent of Y with the percentage formula, a worked example, and step-by-step working.',
    fullDescription: 'Calculate exactly what a given percentage of any number is. Enter a percentage and a number to get the portion instantly, whether it is 15% of 200, a 7.5% tax on an amount, or a percentage of a measurement. The result includes the formula and a worked breakdown for easy verification.',
    categoryId: 'mathematics',
    categoryName: 'Mathematics Calculators',
    isRecentlyAdded: true,
    inputs: [
      { name: 'percentage', label: 'Percentage', type: 'number', defaultValue: 15, min: -100000000, max: 100000000, step: 0.01, unit: '%' },
      { name: 'number', label: 'Number', type: 'number', defaultValue: 200, min: -100000000, max: 100000000, step: 0.01 }
    ],
    formula: 'Result = (Percentage ÷ 100) × Number',
    formulaExplanation: 'Convert the percentage into a decimal by dividing by 100, then multiply by the number. The product is the portion that the percentage represents.',
    example: '15% of 200: (15 ÷ 100) × 200 = 0.15 × 200 = 30.',
    limitations: 'The percentage may be any real number, including values above 100% for markups or below 0% for reductions. The number may be negative, which makes the result negative.',
    relatedCalculatorSlugs: ['percentage-calculator', 'reverse-percentage-calculator', 'percent-change-calculator', 'discount-calculator'],
    howItWorks: 'The calculator divides the percentage by 100 to turn it into a decimal, then multiplies that decimal by the number. The result is the exact share that the percentage represents, with the formula shown for verification.',
    useCases: [
      'Finding X percent of Y, such as 15% of a bill.',
      'Calculating tax, tip, commission, or interest amounts.',
      'Working out a percentage of a measurement or target.'
    ],
    faqs: [
      {
        question: 'How do you calculate a percentage of a number?',
        answer: 'Convert the percentage to a decimal (divide by 100) and multiply by the number: (Percentage ÷ 100) × Number.'
      },
      {
        question: 'What is X percent of Y?',
        answer: '“X percent of Y” means (X ÷ 100) × Y. For example, 20 percent of 150 is (20 ÷ 100) × 150 = 30.'
      },
      {
        question: 'What is the percentage formula?',
        answer: 'The core percentage formula is Part = (Percentage ÷ 100) × Whole, which this calculator applies directly.'
      },
      {
        question: 'Can the percentage be more than 100%?',
        answer: 'Yes. Values above 100% represent more than the whole, such as a 150% markup, and are calculated the same way.'
      }
    ]
  }
];

export function getCalculatorBySlug(slug: string): Calculator | undefined {
  return calculators.find(c => c.slug === slug);
}

export function getCalculatorsByCategory(categoryId: string): Calculator[] {
  return calculators.filter(c => c.categoryId === categoryId);
}

export function getPopularCalculators(): Calculator[] {
  return calculators.filter(c => c.isPopular);
}

export function getRecentlyAddedCalculators(): Calculator[] {
  return calculators.filter(c => c.isRecentlyAdded);
}

export function getRecommendedCalculators(): Calculator[] {
  const recommended = calculators.filter(c => c.isRecommended);
  return [
    ...recommended.filter(c => !c.isPopular),
    ...recommended.filter(c => c.isPopular)
  ];
}
