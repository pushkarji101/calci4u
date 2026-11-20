export interface CategoryFaq {
  question: string;
  answer: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  shortTitle: string;
  description: string;
  longDescription: string;
  icon: string;
  color: string;
  popularTools: string[];
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  supportingKeywords: string[];
  ogImage: string;
  detailedIntro: string[];
  importanceGuide: string;
  selectionTips: string[];
  faqs: CategoryFaq[];
}

export const categories: Category[] = [
  {
    id: 'finance',
    slug: 'finance',
    name: 'Finance & Money Calculators',
    shortTitle: 'Finance',
    description: 'Calculate loans, monthly EMI, mortgages, compound interest, taxes, and investments.',
    longDescription: 'Plan your personal and family wealth with precision. From home loan EMIs and mortgage amortizations to compound growth and tax estimations, make informed financial decisions without spreadsheet formulas.',
    icon: '💰',
    color: '#0078d4',
    ogImage: 'https://calci4u.com/og-images/og-finance.svg',
    popularTools: ['emi-calculator', 'loan-calculator', 'compound-interest-calculator', 'mortgage-calculator', 'retirement-calculator'],
    metaTitle: 'Finance Calculators: Free Loan, EMI & Interest Tools | Calci4U',
    metaDescription: 'Free online finance calculators. Compute loan EMIs, mortgages, compound interest, salary deductions, and investment growth instantly with verified formulas.',
    primaryKeyword: 'finance calculator',
    supportingKeywords: ['EMI calculator', 'loan calculator', 'compound interest calculator', 'mortgage calculator', 'salary calculator', 'investment calculator', 'tax calculator'],
    detailedIntro: [
      'Managing personal finances and evaluating debt commitments requires absolute mathematical certainty. Whether you are preparing to secure a 30-year home mortgage, assessing an automobile installment plan, or forecasting the multi-decade compounding power of index fund investments, minor variations in interest rates and amortization schedules translate to tens of thousands of dollars in lifetime value.',
      'Calci4U’s suite of free online finance calculators provides instantaneous, bank-grade mathematical modeling. Instead of relying on opaque banking estimates or proprietary loan spreadsheets, our tools break down principal balances, accrued interest burdens, periodic payment milestones, and compounding frequencies transparently in your browser.',
      'Every calculation runs entirely client-side. None of your income details, credit numbers, or proposed borrowing amounts are ever transmitted across the internet, guaranteeing complete privacy for your financial planning.'
    ],
    importanceGuide: 'Choosing the right financial calculation tool ensures you never overpay on borrowing costs and helps you maximize investment yields through compound growth over time.',
    selectionTips: [
      'Use the EMI Calculator for equal monthly installments on personal, auto, and retail consumer loans.',
      'Choose the Mortgage Calculator when analyzing home purchases involving property taxes, insurance, and down payment ratios.',
      'Rely on the Compound Interest Calculator to simulate wealth accumulation across varying annual contribution schedules.',
      'Check the Salary Calculator to determine net take-home pay after statutory tax deductions and social contributions.'
    ],
    faqs: [
      {
        question: 'How is a loan EMI calculated mathematically?',
        answer: 'Equated Monthly Installments (EMI) are calculated using the universal amortization equation: EMI = [P × r × (1 + r)^n] / [(1 + r)^n - 1], where P is the principal loan amount, r is the periodic monthly interest rate (annual rate divided by 12 and 100), and n is the total number of monthly payments.'
      },
      {
        question: 'What is the practical difference between simple and compound interest?',
        answer: 'Simple interest accrues strictly on the initial principal balance throughout the duration of the loan or investment. Compound interest calculates interest on both the original principal and accumulated interest from previous periods, leading to exponential wealth generation over time.'
      },
      {
        question: 'Are Calci4U finance calculators accurate for banking comparisons?',
        answer: 'Yes. Our calculators use standard institutional formulas identical to those employed by commercial banks and financial lending institutions. Note that individual lenders may add ancillary processing fees, documentation charges, or credit insurance premiums.'
      }
    ]
  },
  {
    id: 'age-date',
    slug: 'age-date',
    name: 'Age & Date Calculators',
    shortTitle: 'Age & Date',
    description: 'Calculate exact chronological age, calendar differences, elapsed days, and working hours.',
    longDescription: 'Never second-guess dates again. Determine your exact age in years, months, days, hours, and minutes. Compute work days between two milestones, countdown to upcoming birthdays, or add/subtract intervals easily.',
    icon: '📅',
    color: '#0284c7',
    ogImage: 'https://calci4u.com/og-images/og-age-date.svg',
    popularTools: ['age-calculator', 'date-difference-calculator', 'age-difference-calculator', 'working-days-calculator'],
    metaTitle: 'Age & Date Calculators: Exact Age & Day Difference Tools | Calci4U',
    metaDescription: 'Calculate chronological age online down to the day, elapsed calendar differences, work days, and birthday countdowns instantly with free date tools.',
    primaryKeyword: 'age calculator',
    supportingKeywords: ['calculate age online', 'date calculator', 'date difference calculator', 'days between dates', 'birthday calculator', 'working days calculator'],
    detailedIntro: [
      'Calendar calculations are deceptively complicated due to calendar irregularities: leap year cycles, uneven month durations (28 to 31 days), daylight saving shifts, and differing workday schedules. Calculating exact milestones manually frequently introduces off-by-one errors.',
      'Our dedicated Age & Date calculators handle chronological precision with ease. Whether you need to verify eligibility for governmental programs, calculate legal age requirements, determine exact project milestones between project start and completion dates, or exclude weekends for payroll, our tools do the math in milliseconds.',
      'From simple birthday countdowns to multi-month date difference queries, each tool gives you both broad calendar units (years and months) and granular metrics (total weeks, elapsed days, hours, and seconds).'
    ],
    importanceGuide: 'Accurate date arithmetic is vital for contract lifecycles, regulatory deadlines, visa application filings, and milestone celebrations.',
    selectionTips: [
      'Use the Age Calculator to find exact age in years, months, days, and seconds from any date of birth.',
      'Use the Date Difference Calculator to compare two historical or future calendar points with breakdown by days, weeks, and months.',
      'Select the Working Days Calculator to exclude Saturdays and Sundays when scheduling project deliverables.',
      'Check the Birthday Calculator to see the day of the week you were born and count down to your next anniversary.'
    ],
    faqs: [
      {
        question: 'How does the Age Calculator account for leap years?',
        answer: 'Our age calculation algorithms examine the exact leap year status (years divisible by 4, except century years unless divisible by 400) for every February traversed between your birth date and the reference date, guaranteeing true astronomical day accuracy.'
      },
      {
        question: 'Can I calculate the number of business days between two dates?',
        answer: 'Yes. The Working Days Calculator automatically filters out standard weekend days (Saturdays and Sundays) so project managers and human resource teams can estimate actual productive time.'
      },
      {
        question: 'Can I compute dates backwards to find historical events?',
        answer: 'Yes. Our date calculators support both future countdowns and historical retrospectives, allowing you to subtract days or months to pinpoint the exact origin date.'
      }
    ]
  },
  {
    id: 'health-fitness',
    slug: 'health-fitness',
    name: 'Health & Fitness Calculators',
    shortTitle: 'Health & Fitness',
    description: 'Track BMI, Basal Metabolic Rate (BMR), daily calorie needs, ideal body weight, and water intake.',
    longDescription: 'Empower your wellness journey with scientifically validated biometric calculators based on WHO, Mifflin-St Jeor, and Devine equations. Plan nutritional targets and monitor body metrics accurately.',
    icon: '🏃',
    color: '#107c41',
    ogImage: 'https://calci4u.com/og-images/og-health-fitness.svg',
    popularTools: ['bmi-calculator', 'bmr-calculator', 'calorie-calculator', 'ideal-weight-calculator'],
    metaTitle: 'Health & Fitness Calculators: BMI, BMR & Calorie Tools | Calci4U',
    metaDescription: 'Free online health calculators. Compute Body Mass Index (BMI), Basal Metabolic Rate (BMR), daily calorie targets, ideal weight, and hydration needs instantly.',
    primaryKeyword: 'BMI calculator',
    supportingKeywords: ['BMR calculator', 'calorie calculator', 'ideal weight calculator', 'body fat calculator', 'water intake calculator', 'fitness calculators'],
    detailedIntro: [
      'Effective health and athletic training starts with quantifiable biometric insight. Guessing daily caloric requirements or relying on arbitrary weight targets can stall progress and compromise physical health.',
      'Calci4U’s health calculators are built strictly around peer-reviewed, clinical biometric formulas. We incorporate the World Health Organization Body Mass Index scale, the Mifflin-St Jeor equation for basal metabolism (recognized by the Academy of Nutrition and Dietetics as the most reliable BMR formula), and Dr. Ben Devine’s formula for ideal body weight.',
      'All calculations are performed with strict user privacy. Your height, weight, age, and activity parameters are never stored or tracked, allowing you to evaluate your biometric milestones in total confidence.'
    ],
    importanceGuide: 'Establishing baseline biometric numbers helps you set sustainable caloric deficits or surpluses for weight loss, muscle gain, or endurance performance.',
    selectionTips: [
      'Start with the BMI Calculator to identify your clinical weight classification according to WHO international cutoffs.',
      'Compute the BMR Calculator to determine the absolute minimum calories your body requires at total rest.',
      'Use the Calorie Calculator to factor in physical activity levels (TDEE) and establish target intake for cutting or bulking.',
      'Check the Water Intake Calculator to identify your daily fluid hydration baseline based on body mass and exercise duration.'
    ],
    faqs: [
      {
        question: 'What is the difference between BMR and TDEE in calorie calculation?',
        answer: 'Basal Metabolic Rate (BMR) is the caloric energy expended by your body to sustain vital autonomic organs (heart, brain, respiration) in complete rest. Total Daily Energy Expenditure (TDEE) multiplies your BMR by an activity factor to reflect exercise, walking, digestion, and daily movement.'
      },
      {
        question: 'What are the limitations of the BMI calculation?',
        answer: 'BMI measures total body mass against height, but does not distinguish between lean skeletal muscle mass and adipose fat tissue. Muscular athletes may register as overweight on BMI charts despite low body fat percentages.'
      },
      {
        question: 'Which formula does the BMR Calculator use?',
        answer: 'Our BMR Calculator implements the Mifflin-St Jeor equation: For men: BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age) + 5. For women: BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age) - 161.'
      }
    ]
  },
  {
    id: 'mathematics',
    slug: 'mathematics',
    name: 'Mathematics Calculators',
    shortTitle: 'Mathematics',
    description: 'Solve percentages, averages, fractions, ratios, square roots, and basic algebra equations.',
    longDescription: 'Fast, step-by-step mathematical calculators for students, teachers, and researchers. Solve tricky proportions, find mean/median averages, simplify fractions, and evaluate statistical probabilities with full explanations.',
    icon: '📐',
    color: '#7c3aed',
    ogImage: 'https://calci4u.com/og-images/og-mathematics.svg',
    popularTools: ['percentage-calculator', 'average-calculator', 'fraction-calculator', 'ratio-calculator'],
    metaTitle: 'Math Calculators: Percentage, Fraction & Average Tools | Calci4U',
    metaDescription: 'Free online mathematics calculators. Calculate percentage increases, fractions, ratios, averages, square roots, and probabilities with step-by-step formulas.',
    primaryKeyword: 'percentage calculator',
    supportingKeywords: ['fraction calculator', 'average calculator', 'ratio calculator', 'square root calculator', 'probability calculator', 'math calculator online'],
    detailedIntro: [
      'Mathematics underpins quantitative analysis across science, programming, finance, and daily logic. Yet repetitive calculations such as determining percentage changes, reducing mixed fractions, balancing aspect ratios, or computing datasets can easily lead to human error.',
      'Calci4U’s mathematics calculators are designed with educational transparency. In addition to delivering instantaneous results, each tool displays the foundational mathematical equation and a step-by-step walkthrough explaining how the solution was derived.',
      'Whether you are a student double-checking homework assignments, a web designer scaling responsive canvas dimensions with ratios, or an analyst calculating statistical distributions, our tools deliver precision you can verify.'
    ],
    importanceGuide: 'Clear mathematical calculators help demystify algebraic relations and verify numerical accuracy in academic, professional, and everyday tasks.',
    selectionTips: [
      'Use the Percentage Calculator to solve three core problems: what is P% of X, X is what percent of Y, and the percentage change from X to Y.',
      'Choose the Average Calculator to compute arithmetic mean, median, mode, and range for any custom numeric dataset.',
      'Rely on the Fraction Calculator to add, subtract, multiply, and simplify proper, improper, and mixed fractions.',
      'Use the Ratio Calculator to solve proportional scaling problems for photography, graphic design, and engineering recipes.'
    ],
    faqs: [
      {
        question: 'How do you calculate a percentage increase or decrease?',
        answer: 'To find percentage change: subtract the initial value from the final value, divide the difference by the absolute initial value, and multiply by 100. Formula: Percentage Change = ((Final - Initial) / |Initial|) × 100%.'
      },
      {
        question: 'What is the difference between Mean, Median, and Mode in the Average Calculator?',
        answer: 'The Mean is the arithmetic sum of all values divided by the count. The Median is the middle number when all values are sorted in numerical order. The Mode is the most frequently occurring value in the dataset.'
      },
      {
        question: 'Can the Fraction Calculator simplify results into lowest terms?',
        answer: 'Yes. Our fraction calculator determines the Greatest Common Divisor (GCD) between numerator and denominator to simplify output fractions to their irreducible lowest terms automatically.'
      }
    ]
  },
  {
    id: 'business',
    slug: 'business',
    name: 'Business Calculators',
    shortTitle: 'Business',
    description: 'Calculate profit margins, GST, VAT, Return on Investment (ROI), markup, and break-even points.',
    longDescription: 'Essential commercial tools for entrepreneurs, retailers, and executives. Accurately price products, forecast break-even volume, compute sales tax or VAT liability, and measure business campaign ROI.',
    icon: '📈',
    color: '#d97706',
    ogImage: 'https://calci4u.com/og-images/og-business.svg',
    popularTools: ['profit-margin-calculator', 'gst-calculator', 'roi-calculator', 'break-even-calculator'],
    metaTitle: 'Business Calculators: Profit Margin, ROI & VAT Tools | Calci4U',
    metaDescription: 'Free online business calculators for entrepreneurs and merchants. Calculate profit margins, ROI, markup vs margin, sales taxes, and break-even points.',
    primaryKeyword: 'profit margin calculator',
    supportingKeywords: ['ROI calculator', 'discount calculator', 'VAT calculator', 'markup calculator', 'break even calculator', 'business calculator'],
    detailedIntro: [
      'In commercial operations and e-commerce, small miscalculations in pricing or cost assumptions can erode profitability. Confusing gross margin with markup percentage, underestimating tax obligations, or miscalculating capital yield are among the most common reasons retail margins fail.',
      'Calci4U’s business calculator suite empowers founders, finance managers, and online sellers to price goods competitively while protecting bottom-line profitability. Each tool isolates key commercial variables: Cost of Goods Sold (COGS), gross revenue, fixed overhead, marketing investment, and applicable statutory taxes.',
      'Make data-backed decisions on product markups, advertising campaign yields, volume discounts, and break-even thresholds in seconds.'
    ],
    importanceGuide: 'Maintaining strict visibility into gross margins, customer acquisition ROI, and overhead break-even points ensures business resilience and growth.',
    selectionTips: [
      'Use the Profit Margin Calculator to calculate gross profit margin: Margin % = [(Revenue - Cost) / Revenue] × 100.',
      'Use the Markup Calculator when setting retail prices based on supplier cost: Markup % = [(Price - Cost) / Cost] × 100.',
      'Deploy the Break-Even Calculator to determine the exact unit volume needed to cover monthly fixed overhead.',
      'Check the ROI Calculator to measure the percentage return on marketing ad spend or capital investments.'
    ],
    faqs: [
      {
        question: 'What is the critical difference between Markup and Margin?',
        answer: 'Margin represents profit as a percentage of the selling price (Revenue). Markup represents profit as a percentage of your original cost (COGS). A 50% markup on a $100 product equals a $150 price, which yields a 33.3% gross profit margin.'
      },
      {
        question: 'How is Break-Even Point calculated?',
        answer: 'Break-Even Volume = Fixed Operating Costs / (Unit Selling Price - Variable Cost per Unit). The denominator represents your unit contribution margin.'
      },
      {
        question: 'Can the VAT and GST calculators handle inclusive and exclusive tax rates?',
        answer: 'Yes. You can toggle between calculating tax added to a net price (tax exclusive) or back-calculating the pre-tax base amount from a gross price (tax inclusive).'
      }
    ]
  },
  {
    id: 'education',
    slug: 'education',
    name: 'Education Calculators',
    shortTitle: 'Education',
    description: 'Convert marks to percentages, estimate GPA, calculate college CGPA, and track grades.',
    longDescription: 'Tailored for academic achievement. Calculate high school or collegiate Grade Point Averages (4.0 and 10.0 scales), convert raw scores to percentiles, and determine the exact marks required on final exams.',
    icon: '🎓',
    color: '#4f46e5',
    ogImage: 'https://calci4u.com/og-images/og-education.svg',
    popularTools: ['gpa-calculator', 'cgpa-calculator', 'marks-percentage-calculator', 'grade-calculator'],
    metaTitle: 'Education Calculators: GPA, CGPA & Marks Percentage Tools | Calci4U',
    metaDescription: 'Free academic calculators for students and educators. Calculate college GPA, CGPA conversions, semester marks percentage, and required final exam grades.',
    primaryKeyword: 'GPA calculator',
    supportingKeywords: ['CGPA calculator', 'marks percentage calculator', 'grade calculator', 'college GPA calculator', 'academic calculator'],
    detailedIntro: [
      'Academic progression and graduate school admissions depend on maintaining strong grade metrics. However, tracking credit-weighted GPAs, cumulative CGPAs across multiple semesters, and raw score percentages manually is tedious and error-prone.',
      'Calci4U’s education calculators provide students and faculty with straightforward tools to compute weighted Grade Point Averages (on the standard 4.0 scale as well as international 10.0 grading scales).',
      'Quickly convert raw test scores into percentages, calculate cumulative academic standings, and determine the exact score you need on an upcoming final exam to maintain your desired grade.'
    ],
    importanceGuide: 'Monitoring your credit-weighted GPA early in the semester enables proactive study planning before final grade cutoffs.',
    selectionTips: [
      'Use the GPA Calculator for weighted term averages based on individual course credit hours and letter grades.',
      'Use the CGPA Calculator to combine semester GPAs into an overarching cumulative college standing.',
      'Use the Marks Percentage Calculator to convert total exam points into standard percentage formats.'
    ],
    faqs: [
      {
        question: 'How does a credit-weighted GPA calculation work?',
        answer: 'Each course’s numerical grade point is multiplied by its course credit hours to obtain total quality points. The sum of all quality points is then divided by the total credit hours attempted during the semester.'
      },
      {
        question: 'How do you convert CGPA to a percentage?',
        answer: 'In many university systems (such as CBSE and standard collegiate guidelines), CGPA on a 10-point scale is converted to percentage by multiplying: Percentage = CGPA × 9.5.'
      }
    ]
  },
  {
    id: 'conversions',
    slug: 'conversions',
    name: 'Conversion Calculators',
    shortTitle: 'Conversions',
    description: 'Convert length, weight, temperature, speed, area, volume, and digital storage units instantly.',
    longDescription: 'Universal unit converters bridging metric, imperial, and digital standards. Whether converting kilograms to pounds, Celsius to Fahrenheit, or gigabytes to terabytes, get instant dual-precision conversions.',
    icon: '🔄',
    color: '#0891b2',
    ogImage: 'https://calci4u.com/og-images/og-conversions.svg',
    popularTools: ['length-converter', 'weight-converter', 'temperature-converter', 'data-storage-converter'],
    metaTitle: 'Unit Converter Calculators: Length, Weight & Temperature | Calci4U',
    metaDescription: 'Instant free unit converters. Convert length (meters, feet), weight (kg, lbs), temperature (C, F), and digital data storage units with high precision.',
    primaryKeyword: 'unit converter',
    supportingKeywords: ['length converter', 'weight converter', 'temperature converter', 'data storage converter', 'metric to imperial conversion'],
    detailedIntro: [
      'Converting measurements between imperial and metric systems is an everyday necessity in cooking, construction, international travel, science, and digital computing.',
      'Calci4U’s conversion calculators eliminate confusion by applying exact international conversion constants. Convert kilometers to miles, grams to ounces, Celsius to Fahrenheit, and binary data storage increments (MB, GB, TB) seamlessly.',
      'Outputs are displayed in dual precision so you have both practical rounded values and exact scientific figures.'
    ],
    importanceGuide: 'Applying accurate conversion factors prevents costly errors in engineering measurements, culinary recipes, and international shipping weights.',
    selectionTips: [
      'Use the Length Converter to transition between millimeters, centimeters, meters, kilometers, inches, feet, and miles.',
      'Use the Weight Converter to switch between kilograms, grams, pounds, ounces, and metric tons.',
      'Use the Temperature Converter to compute Celsius, Fahrenheit, and Kelvin scales instantly.'
    ],
    faqs: [
      {
        question: 'What is the exact conversion formula between Celsius and Fahrenheit?',
        answer: 'Fahrenheit = (Celsius × 9/5) + 32. To convert from Fahrenheit to Celsius: Celsius = (Fahrenheit - 32) × 5/9.'
      },
      {
        question: 'What is the difference between decimal (1000) and binary (1024) data storage units?',
        answer: 'Operating systems often measure data storage using binary prefixes (1 KiB = 1,024 bytes), whereas drive manufacturers advertise storage capacity in decimal units (1 KB = 1,000 bytes).'
      }
    ]
  },
  {
    id: 'everyday-life',
    slug: 'everyday-life',
    name: 'Everyday Life Calculators',
    shortTitle: 'Everyday Life',
    description: 'Split dining bills, calculate gratuity tips, estimate fuel travel expenses, and electricity consumption.',
    longDescription: 'Quick life-hack tools for daily scenarios. Calculate fair group bill splits with custom tips, estimate road trip gasoline costs based on mileage, and analyze home appliance power consumption before the bill arrives.',
    icon: '☕',
    color: '#ea580c',
    ogImage: 'https://calci4u.com/og-images/og-everyday-life.svg',
    popularTools: ['tip-calculator', 'split-bill-calculator', 'fuel-cost-calculator', 'electricity-bill-calculator'],
    metaTitle: 'Everyday Life Calculators: Tip, Bill Split & Fuel Cost | Calci4U',
    metaDescription: 'Free everyday life calculators. Split restaurant bills, calculate fair tips, estimate road trip fuel costs, and check household electricity expenses easily.',
    primaryKeyword: 'tip calculator',
    supportingKeywords: ['split bill calculator', 'fuel cost calculator', 'electricity bill calculator', 'everyday calculators', 'life hack tools'],
    detailedIntro: [
      'Everyday decisions—from splitting a restaurant dinner among friends to estimating the gas cost for an upcoming weekend road trip—should not require awkward mental arithmetic.',
      'Calci4U’s everyday life calculators provide quick solutions for common day-to-day scenarios. Calculate fair gratuity percentages, divide dining checks with tip included, forecast road trip fuel costs, and analyze electricity consumption for home appliances.',
      'Fast, mobile-friendly, and accessible from any smartphone or tablet.'
    ],
    importanceGuide: 'Everyday calculators help eliminate social awkwardness during group dining and allow you to budget routine household expenses accurately.',
    selectionTips: [
      'Use the Tip Calculator to compute gratuity and split the total bill across multiple dining companions.',
      'Use the Fuel Cost Calculator to estimate travel gasoline expenses based on trip distance, fuel economy, and fuel price.',
      'Use the Electricity Bill Calculator to evaluate the kilowatt-hour usage of air conditioners, heaters, and home appliances.'
    ],
    faqs: [
      {
        question: 'How does the Tip Calculator split bills evenly?',
        answer: 'The calculator multiplies the food bill by your chosen tip percentage to determine the tip amount, adds this to the subtotal, and divides the grand total equally across the specified number of diners.'
      },
      {
        question: 'How do I calculate road trip fuel costs?',
        answer: 'Fuel Cost = (Trip Distance / Vehicle Fuel Economy) × Price per Gallon or Liter of Fuel.'
      }
    ]
  },
  {
    id: 'precious-metals',
    slug: 'precious-metals',
    name: 'Precious Metals Calculators',
    shortTitle: 'Precious Metals',
    description: 'Calculate gold and silver jewellery value, making charges, GST, gold loan eligibility and converted purity rates.',
    longDescription: 'Price gold and silver with confidence. Estimate jewellery cost from weight, purity, making charges, wastage and GST, convert a 24K rate into 22K, 18K and 14K prices, and work out how much you can borrow against pledged gold.',
    icon: '🪙',
    color: '#b45309',
    ogImage: 'https://calci4u.com/og-images/og-precious-metals.svg',
    popularTools: ['gold-calculator', 'silver-calculator', 'gold-rate-calculator', 'gold-loan-calculator'],
    metaTitle: 'Precious Metals Calculators: Gold & Silver Price Tools | Calci4U',
    metaDescription: 'Free precious metals calculators. Compute gold and silver jewellery prices, purity-adjusted rates, making charges, GST and gold loan eligibility instantly.',
    primaryKeyword: 'gold calculator',
    supportingKeywords: ['silver calculator', 'gold rate calculator', 'gold loan calculator', '22K gold price', 'silver price today', 'gold jewellery price'],
    detailedIntro: [
      'Precious-metal pricing layers several charges on top of the base metal rate: purity adjustment, making charges, wastage and GST. A small difference in any of these inputs can change the final bill by thousands of rupees, so estimating the total before you buy is essential.',
      'Calci4U’s precious metals calculators let you model each component transparently. Convert a 24K gold rate into 22K, 18K and 14K prices, value silver at 999, 925 or other fineness levels, and add the charges your jeweller quotes.',
      'The same tools help borrowers estimate gold loan eligibility from the pledged weight, purity and the lender’s loan-to-value ratio, then compute the EMI and total interest on the eligible amount.'
    ],
    importanceGuide: 'Understanding the breakdown between metal value, making charges and tax prevents overpaying on jewellery purchases and helps you compare loan offers against the true value of your gold.',
    selectionTips: [
      'Use the Gold Calculator to estimate the final jewellery price including making charges, wastage and GST.',
      'Use the Gold Rate Calculator to convert a 24K rate into 22K, 18K and 14K prices per gram.',
      'Use the Silver Calculator for silver bars, coins and jewellery at different fineness levels.',
      'Use the Gold Loan Calculator to estimate eligible loan amount, EMI and total interest before pledging gold.'
    ],
    faqs: [
      {
        question: 'How is the final gold jewellery price calculated?',
        answer: 'The metal value is the weight multiplied by the purity-adjusted rate. Making charges and wastage are added as percentages of the metal value, and GST is applied to the total of metal value, making charges and wastage.'
      },
      {
        question: 'What is the difference between 24K, 22K, 18K and 14K gold?',
        answer: '24K is 99.9% pure, 22K is 91.6%, 18K is 75% and 14K is 58.5% pure. Lower carat gold is valued as the corresponding fraction of the 24K rate.'
      },
      {
        question: 'Do these calculators fetch live market rates?',
        answer: 'No. Calci4U does not pull live market data. You enter the rate you have, and the calculator applies purity, charges and GST exactly as configured.'
      }
    ]
  },
  {
    id: 'competitive-exams',
    slug: 'competitive-exams',
    name: 'Competitive Exams Calculators',
    shortTitle: 'Competitive Exams',
    description: 'Estimate JEE Main, JEE Advanced, NEET and UPSC Prelims scores with configurable marking schemes and negative marking.',
    longDescription: 'Turn your answer-sheet responses into an estimated score. These calculators handle subject-wise correct, incorrect and unattempted counts, apply positive and negative marking, and let you configure the scheme to match different examination years.',
    icon: '📝',
    color: '#0f766e',
    ogImage: 'https://calci4u.com/og-images/og-competitive-exams.svg',
    popularTools: ['jee-main-marks-calculator', 'jee-advanced-marks-calculator', 'neet-marks-calculator', 'upsc-prelims-marks-calculator'],
    metaTitle: 'Competitive Exams Calculators: JEE, NEET & UPSC Score Tools | Calci4U',
    metaDescription: 'Free competitive exam score calculators. Estimate JEE Main, JEE Advanced, NEET and UPSC Prelims marks with configurable marking schemes and negative marking.',
    primaryKeyword: 'JEE Main marks calculator',
    supportingKeywords: ['NEET marks calculator', 'JEE Advanced score calculator', 'UPSC Prelims marks calculator', 'exam score calculator', 'negative marking calculator'],
    detailedIntro: [
      'Competitive examinations in India use different marking schemes, and those schemes change between years. JEE Main, JEE Advanced, NEET and UPSC Prelims each apply their own mix of positive marks, negative marking and partial credit, so a raw count of correct answers is not enough to estimate a score.',
      'Calci4U’s competitive exam calculators let you enter subject-wise responses and configure the marking scheme to match the official pattern. The tools show per-subject and combined totals, percentages and, where applicable, qualifying status.',
      'Because patterns evolve, every calculator exposes the marks per correct answer, negative marks and question counts as inputs rather than hard-coding a single year’s paper.'
    ],
    importanceGuide: 'Estimating your score accurately helps you plan counselling, choose colleges and decide whether to attempt a re-test. Configuring the correct scheme is the key to a meaningful estimate.',
    selectionTips: [
      'Use the JEE Main Marks Calculator for Paper 1 B.E/B.Tech score estimation.',
      'Use the JEE Advanced Marks Calculator for Paper 1 and Paper 2 with optional partial credit.',
      'Use the NEET Marks Calculator for Physics, Chemistry and Biology out of 720 marks.',
      'Use the UPSC Prelims Marks Calculator for GS Paper I and the qualifying CSAT Paper II.'
    ],
    faqs: [
      {
        question: 'Are the marking schemes hard-coded for one year?',
        answer: 'No. Marks per correct answer, negative marks, partial credit and question counts are all configurable so you can match the official pattern for your examination year.'
      },
      {
        question: 'Can these calculators predict my rank or admission?',
        answer: 'No. They estimate raw marks from your responses only. Rank and admission depend on the difficulty of the paper, the performance of other candidates and official cutoffs.'
      },
      {
        question: 'How is negative marking applied?',
        answer: 'Incorrect answers subtract the configured negative mark, which is commonly 1 mark for JEE Main and NEET and one-third of the marks per question for UPSC Prelims.'
      }
    ]
  }
];

export function getCategoryById(id: string): Category | undefined {
  return categories.find(c => c.id === id || c.slug === id);
}
