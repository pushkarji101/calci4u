export * from './finance';
export * from './health';
export * from './age-date';
export * from './math';
export * from './business';
export * from './education';
export * from './conversions';
export * from './everyday';

import { calculateEMI, calculateCompoundInterest, calculateSimpleInterest, calculateMortgage, calculateSalary, calculateInvestment, calculateSIP, calculateFD, calculateRD, calculateIncomeTax, calculateEPF, calculatePF, calculateGratuity, calculatePPF, calculateNPS, calculateGoldJewellery, calculateSilverJewellery, calculateGoldLoan, calculateGoldRate, calculateCurrencyConvert, calculateCAGR, calculateRuleOf72, calculateHomeAffordability, calculateCreditCardPayoff, GRATUITY_STATUTORY_CAP } from './finance';
import { calculateBMI, calculateBMR, calculateTDEE, calculateIdealWeight, calculateWaterIntake, calculateMaintenanceCalories, calculateBodyFat, calculateTargetHeartRate, calculatePregnancyDueDate } from './health';
import { calculateAge, calculateDaysBetweenDates, calculateWorkingDays, calculateAgeDifference, calculateExperience, calculateBirthdayInfo, calculateDateAddSubtract, type ExperiencePeriod } from './age-date';
import { calculateWhatPercentageIs, calculateAverage, calculateSquareRoot, calculatePercentageIncrease, calculateFraction, evaluateExpression, calculateProbability, calculateGCDMulti, calculateLCMMulti, calculateStatistics, calculateQuadratic, calculateArea, calculateExponent, calculatePercentageDecrease, calculatePercentChange, calculatePercentDifference, calculateReversePercentage, calculatePercentageOfNumber } from './math';
import { solveRatio } from './ratio';
import { calculateProfitMargin, calculateTax, calculateROI, calculateBreakEven, calculateDiscount, calculateInvoice, calculatePaybackPeriod } from './business';
import { calculateMarksPercentage, calculateTargetExamScore, computeGpa, computeCgpa, calculateExamScore, calculateAdvancedExamScore, calculateUPSCPrelims, computeWeightedGrade, computeFinalGradePlan, type GradeComponentInput } from './education';
import { convertLength, convertWeight, convertTemperature, convertDataStorage } from './conversions';
import { calculateTip, calculateFuelCost, calculateElectricityCost, calculateTimeDuration, calculateHoursBetween, calculateFuelMileage, calculateCookingConversion } from './everyday';
import { formatCurrency, formatNumber } from '../../utils/currency';

export interface CalculationEngineResult {
  primaryResult: string;
  primaryLabel: string;
  breakdown: { label: string; value: string; highlight?: boolean }[];
  steps: string[];
}

function parseNum(val: any, fallback: number): number {
  if (val === undefined || val === null || val === '') return fallback;
  const n = Number(val);
  return isNaN(n) ? fallback : n;
}

/**
 * Universal calculation runner mapping calculator slugs to their pure math functions
 */
export function executeCalculator(slug: string, values: Record<string, any>): CalculationEngineResult {
  switch (slug) {
    // 1. Finance & Money
    case 'emi-calculator': {
      const currencyCode = values.currency || 'INR';
      // Number.isFinite keeps an explicit 0 (e.g. a 0% interest-free plan) intact
      // instead of falling through to the default the way `||` would.
      const p = Number.isFinite(Number(values.principal)) && Number(values.principal) > 0 ? Number(values.principal) : 1000000;
      const r = Number.isFinite(Number(values.interestRate)) && Number(values.interestRate) >= 0 ? Number(values.interestRate) : 8.5;
      const years = Number.isFinite(Number(values.tenureYears)) && Number(values.tenureYears) > 0 ? Number(values.tenureYears) : 10;
      const n = years * 12;
      const res = calculateEMI(p, r, n);
      return {
        primaryLabel: 'Monthly EMI',
        primaryResult: formatCurrency(res.monthlyEmi, currencyCode),
        breakdown: [
          { label: 'Principal Loan Amount', value: formatCurrency(p, currencyCode) },
          { label: 'Total Interest Payable', value: formatCurrency(res.totalInterest, currencyCode), highlight: true },
          { label: 'Total Payment (Principal + Interest)', value: formatCurrency(res.totalPayment, currencyCode) }
        ],
        steps: [
          `Monthly interest rate (r) = ${r}% / 12 / 100 = ${(r / 1200).toFixed(6)}`,
          `Number of monthly payments (n) = ${years} years × 12 = ${n} months`,
          `Applied standard EMI formula: EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`,
          `Computed monthly installment: ${formatCurrency(res.monthlyEmi, currencyCode)}`
        ]
      };
    }

    case 'loan-calculator': {
      const currencyCode = values.currency || 'INR';
      const p = Number(values.principal) || 500000;
      const r = Number(values.interestRate) || 9.5;
      const n = Number(values.tenureYears) * 12 || 60;
      const res = calculateEMI(p, r, n);
      return {
        primaryLabel: 'Estimated Monthly Payment',
        primaryResult: formatCurrency(res.monthlyEmi, currencyCode),
        breakdown: [
          { label: 'Loan Principal', value: formatCurrency(p, currencyCode) },
          { label: 'Total Interest', value: formatCurrency(res.totalInterest, currencyCode), highlight: true },
          { label: 'Total Repayment Cost', value: formatCurrency(res.totalPayment, currencyCode) }
        ],
        steps: [
          `Calculated amortization over ${values.tenureYears} years (${n} installments).`,
          `Total interest represents ${((res.totalInterest / p) * 100).toFixed(1)}% of your borrowed loan amount.`
        ]
      };
    }

    case 'compound-interest-calculator': {
      const currencyCode = values.currency || 'INR';
      const p = Number(values.principal) || 50000;
      const r = Number(values.annualRate) || 8;
      const y = Number(values.years) || 5;
      const n = Number(values.compoundsPerYear) || 12;
      const res = calculateCompoundInterest(p, r, y, n);
      return {
        primaryLabel: 'Future Value',
        primaryResult: formatCurrency(res.futureValue, currencyCode),
        breakdown: [
          { label: 'Initial Principal', value: formatCurrency(p, currencyCode) },
          { label: 'Total Compound Interest', value: formatCurrency(res.totalInterest, currencyCode), highlight: true },
          { label: 'Compounds per Year', value: `${n} times` }
        ],
        steps: [
          `Formula: A = P × (1 + r/n)^(nt)`,
          `Annual Rate: ${r}%, Compounded ${n} times annually over ${y} years.`,
          `Effective compounding growth adds ${formatCurrency(res.totalInterest, currencyCode)} to initial deposit.`
        ]
      };
    }

    case 'simple-interest-calculator': {
      const currencyCode = values.currency || 'INR';
      const p = Number(values.principal) || 20000;
      const r = Number(values.rate) || 6;
      const t = Number(values.years) || 3;
      const res = calculateSimpleInterest(p, r, t);
      return {
        primaryLabel: 'Total Interest',
        primaryResult: formatCurrency(res.totalInterest, currencyCode),
        breakdown: [
          { label: 'Principal Amount', value: formatCurrency(p, currencyCode) },
          { label: 'Total Payable Value', value: formatCurrency(res.totalAmount, currencyCode) }
        ],
        steps: [
          `Formula: SI = (P × R × T) / 100`,
          `SI = (${formatNumber(p, currencyCode)} × ${r} × ${t}) / 100 = ${formatCurrency(res.totalInterest, currencyCode)}`
        ]
      };
    }

    case 'mortgage-calculator': {
      const currencyCode = values.currency || 'INR';
      const price = Number(values.homePrice) || 5000000;
      const down = Number(values.downPayment) || 1000000;
      const r = Number(values.interestRate) || 7.5;
      const term = Number(values.termYears) || 20;
      const res = calculateMortgage(price, down, r, term);
      return {
        primaryLabel: 'Total Monthly Payment',
        primaryResult: formatCurrency(res.monthlyPayment, currencyCode),
        breakdown: [
          { label: 'Principal & Interest', value: formatCurrency(res.principalAndInterest, currencyCode) },
          { label: 'Loan Amount (After Down Payment)', value: formatCurrency(price - down, currencyCode) },
          { label: 'Total Interest Paid Over Term', value: formatCurrency(res.totalInterest, currencyCode), highlight: true }
        ],
        steps: [
          `Calculated down payment: ${formatCurrency(down, currencyCode)} (${((down / price) * 100).toFixed(0)}% of home value).`,
          `Net loan principal: ${formatCurrency(price - down, currencyCode)}.`,
          `Monthly payment amortized across ${term * 12} payments.`
        ]
      };
    }

    case 'salary-calculator': {
      const currencyCode = values.currency || 'INR';
      const gross = Number(values.grossAnnual) || 900000;
      const taxRate = Number(values.taxRate) || 15;
      const res = calculateSalary(gross, taxRate);
      return {
        primaryLabel: 'Net In-Hand Monthly Salary',
        primaryResult: formatCurrency(res.netMonthly, currencyCode),
        breakdown: [
          { label: 'Net Annual Take-Home', value: formatCurrency(res.netAnnual, currencyCode) },
          { label: 'Estimated Annual Tax', value: formatCurrency(res.taxDeductions, currencyCode), highlight: true },
          { label: 'Gross Annual Salary', value: formatCurrency(gross, currencyCode) }
        ],
        steps: [
          `Estimated tax deductions applied at ${taxRate}%.`,
          `Annual net compensation: ${formatCurrency(res.netAnnual, currencyCode)}.`,
          `Monthly take-home: ${formatCurrency(res.netMonthly, currencyCode)}.`
        ]
      };
    }

    case 'investment-calculator': {
      const currencyCode = values.currency || 'INR';
      const monthly = Number(values.monthlyDeposit) || 5000;
      const rate = Number(values.annualRate) || 12;
      const years = Number(values.years) || 10;
      const res = calculateInvestment(monthly, rate, years);
      return {
        primaryLabel: 'Maturity Wealth Value',
        primaryResult: formatCurrency(res.totalValue, currencyCode),
        breakdown: [
          { label: 'Invested Amount', value: formatCurrency(res.investedAmount, currencyCode) },
          { label: 'Wealth Gain (Returns)', value: formatCurrency(res.estReturns, currencyCode), highlight: true }
        ],
        steps: [
          `Total monthly installments: ${years * 12} months.`,
          `Compounded growth yields ${formatCurrency(res.estReturns, currencyCode)} in total returns.`
        ]
      };
    }

    case 'sip-calculator': {
      const currencyCode = values.currency || 'INR';
      const monthly = Number(values.monthlyInvestment) || 5000;
      const rate = Number(values.expectedReturn) || 12;
      const years = Number(values.investmentPeriod) || 10;
      const res = calculateSIP(monthly, rate, years);
      return {
        primaryLabel: 'Estimated Maturity Value',
        primaryResult: formatCurrency(res.totalValue, currencyCode),
        breakdown: [
          { label: 'Total Amount Invested', value: formatCurrency(res.investedAmount, currencyCode) },
          { label: 'Estimated Wealth Gain', value: formatCurrency(res.estReturns, currencyCode), highlight: true }
        ],
        steps: [
          `Monthly SIP of ${formatCurrency(monthly, currencyCode)} for ${years} years = ${years * 12} instalments.`,
          `Estimated wealth gain at ${rate}% p.a.: ${formatCurrency(res.estReturns, currencyCode)}.`
        ]
      };
    }

    case 'fd-calculator': {
      const currencyCode = values.currency || 'INR';
      const principal = Number(values.principal) || 100000;
      const rate = Number(values.interestRate) || 7;
      const years = Number(values.tenureYears) || 5;
      const compounds = Number(values.compoundingFrequency) || 4;
      const res = calculateFD(principal, rate, years, compounds);
      return {
        primaryLabel: 'Maturity Value',
        primaryResult: formatCurrency(res.maturityValue, currencyCode),
        breakdown: [
          { label: 'Principal Deposit', value: formatCurrency(principal, currencyCode) },
          { label: 'Interest Earned', value: formatCurrency(res.interestEarned, currencyCode), highlight: true },
          { label: 'Compounding Frequency', value: `${compounds} times per year` }
        ],
        steps: [
          `Formula: A = P × (1 + r/n)^(n×t)`,
          `${formatCurrency(principal, currencyCode)} at ${rate}% compounded ${compounds} times yearly for ${years} years.`,
          `Interest earned: ${formatCurrency(res.interestEarned, currencyCode)}.`
        ]
      };
    }

    case 'rd-calculator': {
      const currencyCode = values.currency || 'INR';
      const monthly = Number(values.monthlyDeposit) || 5000;
      const rate = Number(values.interestRate) || 7;
      const years = Number(values.tenureYears) || 5;
      const res = calculateRD(monthly, rate, years);
      return {
        primaryLabel: 'Maturity Value',
        primaryResult: formatCurrency(res.maturityValue, currencyCode),
        breakdown: [
          { label: 'Total Amount Deposited', value: formatCurrency(res.totalDeposited, currencyCode) },
          { label: 'Interest Earned', value: formatCurrency(res.interestEarned, currencyCode), highlight: true }
        ],
        steps: [
          `Monthly deposit ${formatCurrency(monthly, currencyCode)} for ${years} years = ${years * 12} deposits (${formatCurrency(res.totalDeposited, currencyCode)} total).`,
          `Interest earned at ${rate}% p.a.: ${formatCurrency(res.interestEarned, currencyCode)}.`
        ]
      };
    }

    case 'retirement-calculator': {
      const currencyCode = values.currency || 'INR';
      const currentAge = Number(values.currentAge) || 30;
      const retirementAge = Number(values.retirementAge) || 60;
      const currentSavings = Number(values.currentSavings) || 500000;
      const monthlyContribution = Number(values.monthlyContribution) || 10000;
      const expectedReturn = Number(values.expectedReturn) || 10;
      const inflationRate = Number(values.inflationRate) || 6;
      const annualExpense = Number(values.annualExpense) || 600000;

      const yearsToRetire = retirementAge - currentAge;
      const months = yearsToRetire * 12;
      const monthlyRate = expectedReturn / 12 / 100;

      // Future value of current savings
      const fvSavings = currentSavings * Math.pow(1 + monthlyRate, months);
      // Future value of monthly contributions (annuity due)
      const fvContributions = monthlyContribution * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
      const projectedCorpus = fvSavings + fvContributions;

      // Corpus needed using 4% rule, inflated to retirement year
      const inflatedAnnualExpense = annualExpense * Math.pow(1 + inflationRate / 100, yearsToRetire);
      const corpusNeeded = inflatedAnnualExpense / 0.04;

      const shortfall = Math.max(0, corpusNeeded - projectedCorpus);
      const monthlyShortfallContribution = shortfall > 0 && months > 0
        ? (shortfall * monthlyRate) / (Math.pow(1 + monthlyRate, months) - 1)
        : 0;

      const onTrack = projectedCorpus >= corpusNeeded;

      return {
        primaryLabel: onTrack ? 'On Track for Retirement' : 'Retirement Shortfall',
        primaryResult: `${formatCurrency(Math.round(projectedCorpus), currencyCode)} projected vs ${formatCurrency(Math.round(corpusNeeded), currencyCode)} needed`,
        breakdown: [
          { label: 'Years to Retirement', value: `${yearsToRetire} years` },
          { label: 'Projected Corpus at Retirement', value: formatCurrency(Math.round(projectedCorpus), currencyCode) },
          { label: 'Corpus Needed (4% Rule)', value: formatCurrency(Math.round(corpusNeeded), currencyCode), highlight: true },
          { label: 'Projected Shortfall', value: formatCurrency(Math.round(shortfall), currencyCode) },
          { label: 'Extra Monthly Savings Needed', value: formatCurrency(Math.round(monthlyShortfallContribution), currencyCode) }
        ],
        steps: [
          `Years to retirement: ${retirementAge} − ${currentAge} = ${yearsToRetire} years (${months} months).`,
          `Future value of current savings ${formatCurrency(currentSavings, currencyCode)} at ${expectedReturn}%: ${formatCurrency(Math.round(fvSavings), currencyCode)}.`,
          `Future value of ${formatCurrency(monthlyContribution, currencyCode)} monthly contributions: ${formatCurrency(Math.round(fvContributions), currencyCode)}.`,
          `Projected corpus: ${formatCurrency(Math.round(projectedCorpus), currencyCode)}.`,
          `Annual expense at retirement (inflated ${yearsToRetire} years at ${inflationRate}%): ${formatCurrency(Math.round(inflatedAnnualExpense), currencyCode)}.`,
          `Corpus needed (4% rule): ${formatCurrency(Math.round(inflatedAnnualExpense), currencyCode)} ÷ 0.04 = ${formatCurrency(Math.round(corpusNeeded), currencyCode)}.`
        ]
      };
    }

    case 'income-tax-calculator': {
      const currencyCode = values.currency || 'INR';
      const income = Number(values.annualIncome) || 0;
      const fy = (values.financialYear || 'fy-2025-26') as 'fy-2025-26' | 'fy-2024-25';
      const regime = (values.regime || 'new') as 'new' | 'old';
      const age = (values.ageCategory || 'below-60') as 'below-60' | '60-80' | '80-plus';
      const deductions = Number(values.deductions) || 0;
      const res = calculateIncomeTax(income, fy, regime, age, deductions);
      return {
        primaryLabel: 'Estimated Annual Income Tax',
        primaryResult: formatCurrency(Math.round(res.totalTax), currencyCode),
        breakdown: [
          { label: 'Taxable Income', value: formatCurrency(Math.round(res.taxableIncome), currencyCode) },
          { label: 'Tax Before Cess', value: formatCurrency(Math.round(res.taxBeforeCess), currencyCode) },
          { label: 'Health & Education Cess (4%)', value: formatCurrency(Math.round(res.cess), currencyCode) },
          { label: 'Total Tax Liability', value: formatCurrency(Math.round(res.totalTax), currencyCode), highlight: true },
          { label: 'Effective Tax Rate', value: `${res.effectiveRate.toFixed(2)}%` },
          { label: 'Estimated Monthly Tax', value: formatCurrency(Math.round(res.totalTax / 12), currencyCode) }
        ],
        steps: [
          `Taxable income = Annual income − standard deduction${regime === 'old' ? ` − deductions` : ''} = ${formatCurrency(Math.round(res.taxableIncome), currencyCode)}.`,
          `Slab-based tax = ${formatCurrency(Math.round(res.taxBeforeCess), currencyCode)}.`,
          `Cess (4%) = ${formatCurrency(Math.round(res.cess), currencyCode)} → Total tax = ${formatCurrency(Math.round(res.totalTax), currencyCode)}.`
        ]
      };
    }

    // 2. Health & Fitness
    case 'bmi-calculator': {
      const w = Number(values.weight) || 70;
      const h = Number(values.height) || 175;
      const res = calculateBMI(w, h);
      return {
        primaryLabel: 'Body Mass Index (BMI)',
        primaryResult: `${res.bmi} kg/m²`,
        breakdown: [
          { label: 'Weight Category', value: res.category, highlight: true },
          { label: 'Healthy Weight Range for Height', value: res.healthyWeightRange }
        ],
        steps: [
          `Height converted to meters: ${h} cm = ${(h / 100).toFixed(2)} m`,
          `Formula: BMI = weight / (height)² = ${w} / ${(h / 100).toFixed(2)}²`,
          `Calculated index: ${res.bmi} (${res.category})`
        ]
      };
    }

    case 'bmr-calculator': {
      const w = Number(values.weight) || 70;
      const h = Number(values.height) || 175;
      const age = Number(values.age) || 25;
      const gender = (values.gender || 'male') as 'male' | 'female';
      const bmr = calculateBMR(w, h, age, gender);
      return {
        primaryLabel: 'Basal Metabolic Rate',
        primaryResult: `${bmr.toLocaleString()} kcal/day`,
        breakdown: [
          { label: 'Daily Resting Energy Burn', value: `${bmr} calories` },
          { label: 'Light Activity Maintenance', value: `${Math.round(bmr * 1.375)} calories` },
          { label: 'Moderate Activity Maintenance', value: `${Math.round(bmr * 1.55)} calories` }
        ],
        steps: [
          `Applied Mifflin-St Jeor formula for ${gender}.`,
          `This is the minimum energy your body burns every day while completely at rest.`
        ]
      };
    }

    case 'calorie-calculator': {
      const w = Number(values.weight) || 70;
      const h = Number(values.height) || 175;
      const age = Number(values.age) || 25;
      const bmr = calculateBMR(w, h, age, values.gender || 'male');
      const mult = Number(values.activityMultiplier) || 1.375;
      const tdee = calculateTDEE(bmr, mult);
      return {
        primaryLabel: 'Maintenance Calories (TDEE)',
        primaryResult: `${tdee.maintenance.toLocaleString()} kcal/day`,
        breakdown: [
          { label: 'Mild Weight Loss (-0.25 kg/wk)', value: `${tdee.mildWeightLoss} kcal` },
          { label: 'Standard Weight Loss (-0.5 kg/wk)', value: `${tdee.weightLoss} kcal`, highlight: true },
          { label: 'Mild Weight Gain (+0.25 kg/wk)', value: `${tdee.mildWeightGain} kcal` }
        ],
        steps: [
          `BMR calculated: ${bmr} kcal/day.`,
          `Multiplied by chosen activity factor (${mult}) to derive Total Daily Energy Expenditure (TDEE).`
        ]
      };
    }

    case 'ideal-weight-calculator': {
      const h = Number(values.height) || 175;
      const gender = (values.gender || 'male') as 'male' | 'female';
      const res = calculateIdealWeight(h, gender);
      return {
        primaryLabel: 'Ideal Body Weight (Devine)',
        primaryResult: `${res.idealWeightKg} kg`,
        breakdown: [
          { label: 'Weight in Pounds', value: `${res.idealWeightLbs} lbs` },
          { label: 'Healthy BMI Window (18.5 - 24.9)', value: `${(18.5 * Math.pow(h/100, 2)).toFixed(1)} - ${(24.9 * Math.pow(h/100, 2)).toFixed(1)} kg` }
        ],
        steps: [
          `Based on Dr. B.J. Devine's clinical formula widely adopted in pharmacokinetics.`,
          `Height evaluation: ${h} cm (~${(h / 2.54).toFixed(1)} inches).`
        ]
      };
    }

    case 'water-intake-calculator': {
      const w = Number(values.weight) || 68;
      const ex = Number(values.exerciseMinutes) || 45;
      const res = calculateWaterIntake(w, ex);
      return {
        primaryLabel: 'Recommended Daily Water',
        primaryResult: `${res.litersPerDay} Liters`,
        breakdown: [
          { label: 'Equivalent in 250ml Glasses', value: `~${res.glassesPerDay} glasses` },
          { label: 'Fluid for Body Mass', value: `${(w * 0.035).toFixed(2)} L` },
          { label: 'Hydration for Exercise', value: `${((ex / 30) * 0.35).toFixed(2)} L` }
        ],
        steps: [
          `Base guideline: 35 ml per kg body weight = ${(w * 35).toFixed(0)} ml.`,
          `Added ${(ex / 30 * 350).toFixed(0)} ml replenishment for ${ex} minutes of daily exercise.`
        ]
      };
    }

    // 3. Age & Date
    case 'age-calculator': {
      const birth = values.birthDate || '2000-01-01';
      const res = calculateAge(birth);
      return {
        primaryLabel: 'Chronological Age',
        primaryResult: `${res.years} Years, ${res.months} Mos, ${res.days} Days`,
        breakdown: [
          { label: 'Total Elapsed Days', value: `${res.totalDays.toLocaleString()} days` },
          { label: 'Total Elapsed Weeks', value: `${res.totalWeeks.toLocaleString()} weeks` },
          { label: 'Days Until Next Birthday', value: `${res.daysUntilNextBirthday} days`, highlight: true }
        ],
        steps: [
          `Calculated exact date delta from ${birth} to current date.`,
          `Accounted for leap years and varying month days.`
        ]
      };
    }

    case 'date-difference-calculator':
    case 'days-between-dates-calculator': {
      const start = values.startDate || '2025-01-01';
      const end = values.endDate || '2025-12-31';
      const res = calculateDaysBetweenDates(start, end);
      return {
        primaryLabel: 'Total Days Between Dates',
        primaryResult: `${res.totalDays.toLocaleString()} Days`,
        breakdown: [
          { label: 'Weeks & Days', value: res.weeksAndDays },
          { label: 'Total Hours', value: `${(res.totalDays * 24).toLocaleString()} hours` }
        ],
        steps: [
          `Calculated absolute difference between ${start} and ${end}.`
        ]
      };
    }

    case 'working-days-calculator': {
      const start = values.startDate || '2025-01-01';
      const end = values.endDate || '2025-01-31';
      const res = calculateWorkingDays(start, end);
      return {
        primaryLabel: 'Working Business Days',
        primaryResult: `${res.workingDays} Business Days`,
        breakdown: [
          { label: 'Weekend Days Excluded', value: `${res.weekendDays} days` },
          { label: 'Total Calendar Days', value: `${res.totalDays} days` }
        ],
        steps: [
          `Scanned date range excluding Saturdays and Sundays.`
        ]
      };
    }

    case 'age-difference-calculator': {
      const dob1 = values.dob1 || '1995-01-01';
      const dob2 = values.dob2 || '2000-03-15';
      const res = calculateAgeDifference(dob1, dob2);
      if (!res) {
        return {
          primaryLabel: 'Age Difference',
          primaryResult: 'Invalid dates',
          breakdown: [],
          steps: ['Enter two valid dates of birth (not in the future).']
        };
      }
      return {
        primaryLabel: 'Age Difference',
        primaryResult: `${res.years} Y, ${res.months} M, ${res.days} D`,
        breakdown: [
          { label: 'Older Person', value: `Person ${res.olderPerson}`, highlight: true },
          { label: 'Total Days Between', value: `${res.totalDays.toLocaleString()} days` },
          { label: 'Total Weeks Between', value: `${res.totalWeeks.toLocaleString()} weeks` }
        ],
        steps: [
          `Person ${res.olderPerson} is older by ${res.years} years, ${res.months} months, and ${res.days} days.`,
          `Calendar-aware difference computed between ${dob1} and ${dob2}.`
        ]
      };
    }

    // 4. Mathematics
    case 'percentage-calculator': {
      const val = Number(values.value) || 25;
      const total = Number(values.total) || 200;
      const pct = calculateWhatPercentageIs(val, total);
      return {
        primaryLabel: 'Result Percentage',
        primaryResult: `${pct}%`,
        breakdown: [
          { label: 'Part Value', value: `${val}` },
          { label: 'Whole Total', value: `${total}` },
          { label: 'Fraction Equivalent', value: `${val} / ${total}` }
        ],
        steps: [
          `Formula: Percentage = (Part / Total) × 100`,
          `= (${val} / ${total}) × 100 = ${pct}%`
        ]
      };
    }

    case 'average-calculator': {
      const raw = String(values.numbers || '10, 20, 30, 40, 50');
      const nums = raw.split(/[\s,]+/).map(Number).filter(n => !isNaN(n));
      const res = calculateAverage(nums);
      return {
        primaryLabel: 'Mean (Average)',
        primaryResult: `${res.mean}`,
        breakdown: [
          { label: 'Median', value: `${res.median}` },
          { label: 'Total Sum', value: `${res.sum}`, highlight: true },
          { label: 'Count of Numbers', value: `${res.count}`, highlight: true },
          { label: 'Range (Min - Max)', value: `${res.min} - ${res.max}` }
        ],
        steps: [
          `Counted the values: there are ${res.count} numbers in your set.`,
          `Added all values: ${nums.join(' + ')} = ${res.sum} (the total sum).`,
          `Divided the sum by the count: ${res.sum} ÷ ${res.count} = ${res.mean} (the average).`
        ]
      };
    }

    case 'ratio-calculator': {
      const solution = solveRatio('simplify', {
        a: values.partA ?? values.a ?? 24,
        b: values.partB ?? values.b ?? 36
      });
      return {
        primaryLabel: solution.label,
        primaryResult: solution.valid ? solution.result : 'Enter valid ratio values',
        breakdown: solution.breakdown.length
          ? solution.breakdown
          : [{ label: 'Reason', value: solution.error || 'Check your inputs', highlight: true }],
        steps: solution.steps.length
          ? solution.steps
          : [solution.error || 'Enter two numbers to calculate a ratio.']
      };
    }

    case 'square-root-calculator': {
      const n = Number(values.number) || 144;
      const res = calculateSquareRoot(n);
      return {
        primaryLabel: 'Square Root (√x)',
        primaryResult: `${res.root}`,
        breakdown: [
          { label: 'Squared Value (x²)', value: `${res.square}` },
          { label: 'Input Value', value: `${n}` }
        ],
        steps: [
          `Calculated principal square root: √${n} = ${res.root}.`
        ]
      };
    }

    case 'percentage-increase-calculator': {
      const original = parseNum(values.originalValue, 200);
      const current = parseNum(values.newValue, 250);
      const res = calculatePercentageIncrease(original, current);
      if (!res.valid) {
        return {
          primaryLabel: 'Percentage Change',
          primaryResult: 'Undefined',
          breakdown: [{ label: 'Reason', value: 'Original value cannot be zero', highlight: true }],
          steps: ['Percentage change is undefined when the original value is zero.']
        };
      }
      return {
        primaryLabel: 'Percentage Change',
        primaryResult: `${res.percentageChange.toFixed(2)}% ${res.type}`,
        breakdown: [
          { label: 'Original Value', value: `${original}` },
          { label: 'New Value', value: `${current}` },
          { label: 'Absolute Difference', value: `${res.difference}`, highlight: true },
          { label: 'Type of Change', value: res.type.charAt(0).toUpperCase() + res.type.slice(1) }
        ],
        steps: [
          `Percentage Change = (${current} − ${original}) ÷ |${original}| × 100 = ${res.percentageChange.toFixed(2)}% (${res.type}).`
        ]
      };
    }

    case 'percentage-decrease-calculator': {
      const original = parseNum(values.originalValue, 200);
      const current = parseNum(values.newValue, 150);
      const res = calculatePercentageDecrease(original, current);
      if (!res.valid) {
        return {
          primaryLabel: 'Percentage Decrease',
          primaryResult: 'Undefined',
          breakdown: [{ label: 'Reason', value: 'Original value cannot be zero', highlight: true }],
          steps: ['Percentage decrease is undefined when the original value is zero.']
        };
      }
      const direction = res.type === 'decrease'
        ? `${Math.abs(res.percentageDecrease).toFixed(2)}% decrease`
        : res.type === 'increase'
          ? `${Math.abs(res.percentageDecrease).toFixed(2)}% increase`
          : '0% (no change)';
      return {
        primaryLabel: 'Percentage Decrease',
        primaryResult: direction,
        breakdown: [
          { label: 'Original Value', value: `${original}` },
          { label: 'New Value', value: `${current}` },
          { label: 'Decrease Amount (Original − New)', value: `${res.difference}`, highlight: true },
          { label: 'Direction', value: res.type.charAt(0).toUpperCase() + res.type.slice(1) }
        ],
        steps: [
          `Formula: ((Original − New) ÷ Original) × 100`,
          `= ((${original} − ${current}) ÷ ${Math.abs(original)}) × 100 = ${res.percentageDecrease.toFixed(2)}%`,
          res.type === 'decrease'
            ? `The value fell by ${Math.abs(res.percentageDecrease).toFixed(2)}%.`
            : res.type === 'increase'
              ? `The value rose by ${Math.abs(res.percentageDecrease).toFixed(2)}% (a negative decrease).`
              : 'There is no change between the two values.'
        ]
      };
    }

    case 'percent-change-calculator': {
      const original = parseNum(values.originalValue, 200);
      const current = parseNum(values.newValue, 250);
      const res = calculatePercentChange(original, current);
      if (!res.valid) {
        return {
          primaryLabel: 'Percent Change',
          primaryResult: 'Undefined',
          breakdown: [{ label: 'Reason', value: 'Original value cannot be zero', highlight: true }],
          steps: ['Percent change is undefined when the original value is zero.']
        };
      }
      const signed = `${res.percentageChange > 0 ? '+' : ''}${res.percentageChange.toFixed(2)}%`;
      return {
        primaryLabel: 'Percent Change',
        primaryResult: signed,
        breakdown: [
          { label: 'Original Value', value: `${original}` },
          { label: 'New Value', value: `${current}` },
          { label: 'Difference (New − Original)', value: `${res.difference}`, highlight: true },
          { label: 'Direction', value: res.type === 'no change' ? 'No change' : res.type.charAt(0).toUpperCase() + res.type.slice(1) }
        ],
        steps: [
          `Formula: ((New − Original) ÷ |Original|) × 100`,
          `= ((${current} − ${original}) ÷ ${Math.abs(original)}) × 100 = ${signed}`,
          res.type === 'increase'
            ? 'A positive result means a percentage increase.'
            : res.type === 'decrease'
              ? 'A negative result means a percentage decrease.'
              : 'There is no change between the two values.'
        ]
      };
    }

    case 'percent-difference-calculator': {
      const valueA = parseNum(values.valueA, 120);
      const valueB = parseNum(values.valueB, 150);
      const res = calculatePercentDifference(valueA, valueB);
      if (!res.valid) {
        return {
          primaryLabel: 'Percent Difference',
          primaryResult: 'Undefined',
          breakdown: [{ label: 'Reason', value: 'Both values cannot be zero', highlight: true }],
          steps: ['Percentage difference is undefined when both values are zero.']
        };
      }
      return {
        primaryLabel: 'Percent Difference',
        primaryResult: `${res.percentageDifference.toFixed(2)}%`,
        breakdown: [
          { label: 'Value A', value: `${valueA}` },
          { label: 'Value B', value: `${valueB}` },
          { label: 'Absolute Difference |A − B|', value: `${res.difference}`, highlight: true },
          { label: 'Average of the Two Values', value: `${res.average}` }
        ],
        steps: [
          `Formula: (|A − B| ÷ ((|A| + |B|) ÷ 2)) × 100`,
          `= (${res.difference} ÷ ${res.average}) × 100 = ${res.percentageDifference.toFixed(2)}%`
        ]
      };
    }

    case 'reverse-percentage-calculator': {
      const mode = (values.mode || 'original-increase') as string;
      const knownValue = parseNum(values.knownValue, 125);
      const percentage = parseNum(values.percentage, 25);
      const res = calculateReversePercentage(mode as any, knownValue, percentage);
      const modeLabels: Record<string, string> = {
        'original-increase': 'Original Before Increase',
        'original-decrease': 'Original Before Decrease',
        'original-discount': 'Original Price Before Discount',
        'whole-from-part': 'Whole From Part & Percentage'
      };
      const label = modeLabels[mode] || 'Original Value';
      if (!res.valid) {
        return {
          primaryLabel: label,
          primaryResult: 'Undefined',
          breakdown: [{ label: 'Reason', value: res.error || 'Check your inputs', highlight: true }],
          steps: [res.error || 'Enter a valid percentage and value.']
        };
      }
      let stepLine = '';
      if (mode === 'original-increase') {
        stepLine = `Original = Final ÷ (1 + ${percentage}/100) = ${knownValue} ÷ ${(1 + percentage / 100).toFixed(4)} = ${res.result}`;
      } else if (mode === 'original-decrease' || mode === 'original-discount') {
        stepLine = `Original = Final ÷ (1 − ${percentage}/100) = ${knownValue} ÷ ${(1 - percentage / 100).toFixed(4)} = ${res.result}`;
      } else {
        stepLine = `Whole = Part × 100 ÷ Percentage = ${knownValue} × 100 ÷ ${percentage} = ${res.result}`;
      }
      return {
        primaryLabel: label,
        primaryResult: `${res.result}`,
        breakdown: [
          { label: 'Calculation Type', value: modeLabels[mode] || mode },
          { label: mode === 'whole-from-part' ? 'Known Part' : 'Final Value', value: `${knownValue}` },
          { label: 'Percentage', value: `${percentage}%` },
          { label: 'Result', value: `${res.result}`, highlight: true }
        ],
        steps: [stepLine]
      };
    }

    case 'percentage-of-a-number-calculator': {
      const percentage = parseNum(values.percentage, 15);
      const numberValue = parseNum(values.number, 200);
      const res = calculatePercentageOfNumber(percentage, numberValue);
      return {
        primaryLabel: `${percentage}% of ${numberValue}`,
        primaryResult: `${res}`,
        breakdown: [
          { label: 'Percentage', value: `${percentage}%` },
          { label: 'Number', value: `${numberValue}` },
          { label: 'Result', value: `${res}`, highlight: true }
        ],
        steps: [
          `Formula: (Percentage ÷ 100) × Number`,
          `= (${percentage} ÷ 100) × ${numberValue} = ${res}`
        ]
      };
    }

    case 'fraction-calculator': {
      const numA = Number(values.numeratorA) || 1;
      const denA = Number(values.denominatorA) || 2;
      const numB = Number(values.numeratorB) || 1;
      const denB = Number(values.denominatorB) || 3;
      const operation = (values.operation || 'add') as 'add' | 'subtract' | 'multiply' | 'divide';
      const res = calculateFraction(numA, denA, numB, denB, operation);
      if (!res.valid) {
        return {
          primaryLabel: 'Result',
          primaryResult: 'Undefined',
          breakdown: [{ label: 'Reason', value: 'Denominator cannot be zero', highlight: true }],
          steps: ['Fraction arithmetic is undefined when a denominator is zero.']
        };
      }
      const opLabel = { add: '+', subtract: '−', multiply: '×', divide: '÷' }[operation];
      return {
        primaryLabel: 'Result',
        primaryResult: res.mixed,
        breakdown: [
          { label: 'Expression', value: `${numA}/${denA} ${opLabel} ${numB}/${denB}` },
          { label: 'Simplified Fraction', value: `${res.numerator}/${res.denominator}`, highlight: true },
          { label: 'Mixed Number', value: res.mixed },
          { label: 'Decimal Value', value: `${res.decimal}` }
        ],
        steps: [
          `Computed ${numA}/${denA} ${opLabel} ${numB}/${denB} and reduced by GCD to ${res.numerator}/${res.denominator} (${res.decimal}).`
        ]
      };
    }

    // 5. Business
    case 'profit-margin-calculator': {
      const cost = Number(values.cost) || 60;
      const rev = Number(values.revenue) || 100;
      const res = calculateProfitMargin(cost, rev);
      return {
        primaryLabel: 'Gross Profit Margin',
        primaryResult: `${res.marginPercent}%`,
        breakdown: [
          { label: 'Gross Profit', value: `₹${res.grossProfit}`, highlight: true },
          { label: 'Markup Percentage', value: `${res.markupPercent}%` },
          { label: 'Total Revenue', value: `₹${rev}` }
        ],
        steps: [
          `Gross profit = Revenue - Cost = ₹${rev} - ₹${cost} = ₹${res.grossProfit}.`,
          `Margin % = (Gross Profit / Revenue) × 100 = ${res.marginPercent}%.`,
          `Markup % = (Gross Profit / Cost) × 100 = ${res.markupPercent}%.`
        ]
      };
    }

    case 'gst-calculator':
    case 'vat-calculator': {
      const amt = Number(values.amount) || 1000;
      const rate = Number(values.rate) || 18;
      const mode = (values.mode || 'add') as 'add' | 'remove';
      const res = calculateTax(amt, rate, mode);
      return {
        primaryLabel: mode === 'add' ? 'Total with Tax' : 'Pre-Tax Base Amount',
        primaryResult: `₹${res.totalAmount}`,
        breakdown: [
          { label: 'Net Base Amount', value: `₹${res.baseAmount}` },
          { label: 'Tax Amount', value: `₹${res.taxAmount}`, highlight: true },
          { label: 'Tax Rate', value: `${rate}%` }
        ],
        steps: [
          mode === 'add'
            ? `Tax calculated at ${rate}% on ₹${amt} = ₹${res.taxAmount}. Total = ₹${res.totalAmount}.`
            : `Extracted ${rate}% inclusive tax: Base = ₹${amt} / (1 + ${rate}/100) = ₹${res.baseAmount}.`
        ]
      };
    }

    case 'roi-calculator': {
      const inv = Number(values.investment) || 50000;
      const ret = Number(values.returned) || 75000;
      const res = calculateROI(inv, ret);
      return {
        primaryLabel: 'Return on Investment (ROI)',
        primaryResult: `${res.roiPercent}%`,
        breakdown: [
          { label: 'Net Profit', value: `₹${res.netProfit}`, highlight: true },
          { label: 'Return Multiplier', value: `${res.multiplier}x` }
        ],
        steps: [
          `Net Profit = Return - Investment = ₹${ret} - ₹${inv} = ₹${res.netProfit}.`,
          `ROI = (Net Profit / Investment) × 100 = ${res.roiPercent}%.`
        ]
      };
    }

    case 'break-even-calculator': {
      const fixed = Number(values.fixedCosts) || 100000;
      const variable = Number(values.variableCost) || 20;
      const price = Number(values.salePrice) || 50;
      const res = calculateBreakEven(fixed, variable, price);
      return {
        primaryLabel: 'Break-Even Units',
        primaryResult: `${res.unitsToBreakEven.toLocaleString()} Units`,
        breakdown: [
          { label: 'Break-Even Revenue', value: `₹${res.revenueToBreakEven.toLocaleString()}` },
          { label: 'Contribution Margin / Unit', value: `₹${res.contributionMarginPerUnit}` }
        ],
        steps: [
          `Contribution Margin = Price - Variable Cost = ₹${price} - ₹${variable} = ₹${res.contributionMarginPerUnit}.`,
          `Break-Even Units = Fixed Costs / Margin = ₹${fixed} / ₹${res.contributionMarginPerUnit} = ${res.unitsToBreakEven} units.`
        ]
      };
    }

    case 'discount-calculator': {
      const orig = parseNum(values.originalPrice, 1200);
      const disc = parseNum(values.discountPercent, 25);
      const res = calculateDiscount(orig, disc);
      return {
        primaryLabel: 'Discounted Price',
        primaryResult: `₹${res.finalPrice}`,
        breakdown: [
          { label: 'You Save', value: `₹${res.savings}`, highlight: true },
          { label: 'Original List Price', value: `₹${orig}` }
        ],
        steps: [
          `Discount = ₹${orig} × ${disc}% = ₹${res.savings}.`,
          `Final Payable = ₹${orig} - ₹${res.savings} = ₹${res.finalPrice}.`
        ]
      };
    }

    // 6. Education
    case 'marks-percentage-calculator': {
      const scored = Number(values.marksScored) || 435;
      const total = Number(values.totalMarks) || 500;
      const res = calculateMarksPercentage(scored, total);
      return {
        primaryLabel: 'Total Percentage',
        primaryResult: `${res.percentage}%`,
        breakdown: [
          { label: 'Letter Grade', value: res.letterGrade, highlight: true },
          { label: 'Marks Ratio', value: res.fraction },
          { label: 'Marks Scored', value: `${scored}` },
          { label: 'Total Maximum Marks', value: `${total}` }
        ],
        steps: [
          `Divide the marks scored by the total maximum marks: ${scored} ÷ ${total} = ${Number((scored / total).toFixed(4))}.`,
          `Multiply by 100 to get the percentage: ${Number((scored / total).toFixed(4))} × 100 = ${res.percentage}%.`,
          `As a fraction this is ${res.fraction}; the letter grade for ${res.percentage}% is ${res.letterGrade} on the standard A/B/C/D/F scale (check your institution's cutoffs).`
        ]
      };
    }

    case 'cgpa-calculator': {
      const scale = (values.gradingScale || 'scale-10.0-cbse') as string;
      const customMultiplier = Number(values.customMultiplier) || 9.5;

      const entries = String(values.semesters || 'Semester 1: 7.8, 20 | Semester 2: 8.2, 20 | Semester 3: 8.6, 22 | Semester 4: 8.9, 22')
        .split('|')
        .map(s => s.trim())
        .filter(Boolean);

      const semesters = entries.map((entry, i) => {
        const [name, rest] = entry.split(':').map(s => s.trim());
        const [gpaStr, creditsStr] = (rest || '').split(',').map(s => s.trim());
        return {
          id: `sem-${i}`,
          name: name || `Semester ${i + 1}`,
          gpa: Number(gpaStr),
          credits: Number(creditsStr)
        };
      });

      const res = computeCgpa(semesters, scale, customMultiplier);
      return {
        primaryLabel: 'Cumulative CGPA',
        primaryResult: `${res.cgpa} / ${res.scaleMax} → ${res.percentage}%`,
        breakdown: [
          { label: 'Total Credits', value: `${res.totalCredits}` },
          { label: 'Equivalent Percentage', value: `${res.percentage}%`, highlight: true },
          { label: 'Academic Division', value: res.division },
          { label: 'Semesters Combined', value: `${res.semesterCount}` }
        ],
        steps: [
          `CGPA = Σ(Semester GPA × Credits) ÷ Σ Credits = ${res.weightedGpaSum} ÷ ${res.totalCredits} = ${res.cgpa}.`,
          `Percentage = ${res.cgpa} × ${res.multiplier} = ${res.percentage}% (${res.division}).`
        ]
      };
    }

    case 'exam-score-calculator': {
      const current = Number(values.currentGrade) || 82;
      const target = Number(values.targetGrade) || 85;
      const weight = Number(values.finalWeight) || 30;
      const res = calculateTargetExamScore(current, target, weight);
      return {
        primaryLabel: 'Required Final Exam Score',
        primaryResult: `${res.requiredFinalScorePct}%`,
        breakdown: [
          { label: 'Feasibility Status', value: res.isAchievable ? 'Achievable' : 'Exceeds 100%', highlight: true },
          { label: 'Current Standing', value: `${current}%` }
        ],
        steps: [
          `Target grade calculation weighted by final exam weighting (${weight}%).`
        ]
      };
    }

    case 'grade-calculator': {
      const raw = String(values.componentEntries || '85: 20, 78: 30, 92: 50');
      const targetGrade = Number(values.targetGrade) || 85;

      const components: GradeComponentInput[] = raw.split(/[,;]/).map(entry => {
        const parts = entry.trim().split(':');
        if (parts.length !== 2) return null;
        const score = Number(parts[0].trim());
        const weight = Number(parts[1].trim());
        if (isNaN(score) || isNaN(weight) || score < 0 || score > 100 || weight < 0) return null;
        return { name: `Component`, score, weight };
      }).filter((c): c is GradeComponentInput => c !== null);

      if (components.length === 0) {
        return {
          primaryLabel: 'Weighted Grade',
          primaryResult: 'No valid components',
          breakdown: [{ label: 'Error', value: 'Enter components as Score: Weight pairs', highlight: true }],
          steps: ['Enter comma-separated pairs like 85: 20, 78: 30, 92: 50']
        };
      }

      const result = computeWeightedGrade(components);
      const plan = computeFinalGradePlan(result.weightedPointsSum, targetGrade, result.remainingWeight);

      return {
        primaryLabel: 'Weighted Course Grade',
        primaryResult: `${result.weightedGrade.toFixed(2)}% (${result.letter})`,
        breakdown: [
          { label: 'Total Weight Entered', value: `${result.totalWeight}%` },
          { label: 'Weighted Points Earned', value: `${result.weightedPointsSum.toFixed(2)} / 100` },
          { label: 'Components Count', value: `${result.components.length}` },
          { label: 'Target Grade', value: `${targetGrade}%`, highlight: true },
          { label: 'Remaining Weight', value: `${result.remainingWeight}%` },
          { label: 'Needed on Remaining', value: plan.complete ? (plan.alreadyReached ? 'Target already met' : 'Course complete') : `${plan.requiredAverage.toFixed(2)}%`, highlight: true }
        ],
        steps: [
          `Parsed ${result.components.length} component(s): ${result.components.map(c => `${c.score}@${c.weight}%`).join(', ')}.`,
          `Total weight entered: ${result.totalWeight}%.`,
          ...result.components.map(c => `${c.name}: ${c.score} × ${c.weight}% = ${c.weightedPoints.toFixed(2)} points.`),
          `Weighted points sum: ${result.weightedPointsSum.toFixed(2)}.`,
          `Weighted grade = ${result.weightedPointsSum.toFixed(2)} ÷ ${result.totalWeight} × 100 = ${result.weightedGrade.toFixed(2)}% (${result.letter}).`,
          plan.message
        ]
      };
    }

    case 'gpa-calculator': {
      const gradingScale = (values.gradingScale || 'scale-4.0-pm') as string;
      const targetGpa = values.targetGpa !== undefined && values.targetGpa !== ''
        ? Number(values.targetGpa)
        : 3.5;
      const futureCredits = values.futureCredits !== undefined && values.futureCredits !== ''
        ? Number(values.futureCredits)
        : 15;

      const pairs = String(values.courseEntries || 'A: 3, B+: 4, A-: 3, B: 3')
        .split(',')
        .map(s => s.trim())
        .filter(Boolean);

      const courses = pairs.map((pair, i) => {
        const [grade, credits] = pair.split(':').map(s => s.trim());
        return { id: `row-${i}`, name: `Course ${i + 1}`, grade: grade || '', credits: Number(credits) };
      });

      const res = computeGpa(courses, gradingScale, targetGpa, futureCredits);
      const target = res.target;
      return {
        primaryLabel: 'Grade Point Average (GPA)',
        primaryResult: `${res.gpa} / ${res.scaleMax}`,
        breakdown: [
          { label: 'Total Credits', value: `${res.totalCredits}` },
          { label: 'Quality Points', value: `${res.qualityPoints}`, highlight: true },
          { label: 'Percentage Equivalent', value: `${res.percentageEquivalent}%` },
          { label: 'Grading Scale', value: res.scaleLabel }
        ],
        steps: [
          `GPA = Quality Points (${res.qualityPoints}) ÷ Total Credits (${res.totalCredits}) = ${res.gpa}.`,
          target ? target.message : 'Enter a target GPA and remaining credits to plan your future courses.'
        ]
      };
    }

    case 'cgpa-to-percentage-calculator': {
      const cgpa = Number(values.cgpa) || 8.4;
      const scale = (values.gradingScale || 'scale-10.0-cbse') as string;
      const customMultiplier = Number(values.customMultiplier) || 9.5;

      let multiplier = 9.5;
      let scaleMax = 10;
      let scaleLabel = 'CBSE/AICTE 10.0 × 9.5';
      if (scale === 'scale-10.0-x10') { multiplier = 10; scaleLabel = '10.0 × 10'; }
      else if (scale === 'scale-4.0') { multiplier = 100 / 4; scaleMax = 4; scaleLabel = '4.0 × 25'; }
      else if (scale === 'scale-7.0') { multiplier = 100 / 7; scaleMax = 7; scaleLabel = '7.0 × 14.29'; }
      else if (scale === 'scale-5.0') { multiplier = 100 / 5; scaleMax = 5; scaleLabel = '5.0 × 20'; }
      else if (scale === 'custom') { multiplier = customMultiplier; scaleLabel = `Custom × ${customMultiplier}`; }

      let percentage: number;
      if (scale === 'scale-4.0' || scale === 'scale-7.0' || scale === 'scale-5.0') {
        percentage = (cgpa / scaleMax) * 100;
      } else {
        percentage = cgpa * multiplier;
      }
      percentage = Number(Math.min(100, Math.max(0, percentage)).toFixed(2));

      let classification = 'First Class with Distinction';
      if (percentage >= 75) classification = 'First Class with Distinction';
      else if (percentage >= 60) classification = 'First Class';
      else if (percentage >= 50) classification = 'Second Class';
      else if (percentage >= 40) classification = 'Pass Class';
      else classification = 'Needs Improvement';

      return {
        primaryLabel: 'Equivalent Percentage',
        primaryResult: `${percentage}%`,
        breakdown: [
          { label: 'CGPA', value: `${cgpa}` },
          { label: 'Grading Scale', value: scaleLabel },
          { label: 'Multiplier Used', value: `× ${multiplier.toFixed(2)}` },
          { label: 'Academic Classification', value: classification, highlight: true }
        ],
        steps: [
          `Applied conversion: Percentage = ${cgpa} × ${multiplier.toFixed(2)} = ${percentage}%.`
        ]
      };
    }

    // 7. Conversions
    case 'length-converter': {
      const val = parseNum(values.value, 10);
      const from = values.fromUnit || 'kilometer';
      const to = values.toUnit || 'mile';
      const conv = convertLength(val, from, to);
      return {
        primaryLabel: 'Converted Length',
        primaryResult: `${conv} ${to}s`,
        breakdown: [
          { label: 'Original Value', value: `${val} ${from}` }
        ],
        steps: [
          `Converted ${val} ${from} through SI meter standard to ${conv} ${to}.`
        ]
      };
    }

    case 'weight-converter': {
      const val = parseNum(values.value, 75);
      const from = values.fromUnit || 'kilogram';
      const to = values.toUnit || 'pound';
      const conv = convertWeight(val, from, to);
      return {
        primaryLabel: 'Converted Weight',
        primaryResult: `${conv} ${to}s`,
        breakdown: [
          { label: 'Original Value', value: `${val} ${from}` }
        ],
        steps: [
          `Applied precise international avoirdupois conversion.`
        ]
      };
    }

    case 'temperature-converter': {
      const val = parseNum(values.value, 100);
      const from = (values.fromUnit || 'celsius') as 'celsius' | 'fahrenheit' | 'kelvin';
      const to = (values.toUnit || 'fahrenheit') as 'celsius' | 'fahrenheit' | 'kelvin';
      const conv = convertTemperature(val, from, to);
      const sym = (u: string) => (u === 'celsius' ? '°C' : u === 'fahrenheit' ? '°F' : 'K');

      const steps: string[] = [];
      let formula = '';
      // Normalize through Celsius, then to target, showing the actual substituted values.
      let celsius = val;
      if (from === 'fahrenheit') {
        steps.push(`Convert to Celsius first: (°F − 32) × 5/9 = (${val} − 32) × 5/9 = ${Number(((val - 32) * 5 / 9).toFixed(2))} °C.`);
        celsius = (val - 32) * 5 / 9;
      } else if (from === 'kelvin') {
        steps.push(`Convert Kelvin to Celsius: °C = K − 273.15 = ${val} − 273.15 = ${Number((val - 273.15).toFixed(2))} °C.`);
        celsius = val - 273.15;
      }

      if (from === 'kelvin' && to === 'celsius') {
        formula = '°C = K − 273.15';
      } else if (from === 'celsius' && to === 'kelvin') {
        formula = 'K = °C + 273.15';
      } else if (from === 'celsius' && to === 'fahrenheit') {
        formula = '°F = (°C × 9/5) + 32';
      } else if (from === 'fahrenheit' && to === 'celsius') {
        formula = '°C = (°F − 32) × 5/9';
      } else if (from === 'fahrenheit' && to === 'kelvin') {
        formula = 'K = (°F − 32) × 5/9 + 273.15';
      } else if (from === 'kelvin' && to === 'fahrenheit') {
        formula = '°F = (K − 273.15) × 9/5 + 32';
      }

      if (to === 'celsius') {
        steps.push(`Result in Celsius: ${Number(celsius.toFixed(2))} °C.`);
      } else if (to === 'kelvin') {
        steps.push(`Convert Celsius to Kelvin: K = °C + 273.15 = ${Number(celsius.toFixed(2))} + 273.15 = ${conv} K.`);
      } else if (to === 'fahrenheit') {
        steps.push(`Convert Celsius to Fahrenheit: °F = (°C × 9/5) + 32 = (${Number(celsius.toFixed(2))} × 1.8) + 32 = ${conv} °F.`);
      }
      steps.push(`Final result: ${val} ${sym(from)} = ${conv} ${sym(to)}.`);

      return {
        primaryLabel: 'Converted Temperature',
        primaryResult: `${conv} ${sym(to)}`,
        breakdown: [
          { label: 'Input Value', value: `${val} ${sym(from)}` },
          { label: 'Formula Used', value: formula || `${sym(from)} → ${sym(to)}` },
          { label: 'Converted Value', value: `${conv} ${sym(to)}`, highlight: true }
        ],
        steps
      };
    }

    case 'data-storage-converter': {
      const val = parseNum(values.value, 16);
      const from = values.fromUnit || 'GB';
      const to = values.toUnit || 'MB';
      const conv = convertDataStorage(val, from, to);
      // Binary factors used by the engine. Units map to 1024^index, so the
      // from→to factor is always an exact power of 1024 (or its reciprocal).
      const order = ['B', 'KB', 'MB', 'GB', 'TB'];
      const exp = order.indexOf(from) - order.indexOf(to);
      // Render the factor exactly (e.g. "1024" or "1/1024") so the displayed
      // equation is true; rounding the factor produced false equalities.
      const factorLabel = exp >= 0 ? String(1024 ** exp) : `1/${1024 ** -exp}`;
      const decimalFactorLabel = exp >= 0 ? String(1000 ** exp) : `1/${1000 ** -exp}`;
      const decimalConv = val * (1000 ** exp);
      return {
        primaryLabel: 'Converted Data Size (binary, 1024)',
        primaryResult: `${conv.toLocaleString()} ${to}`,
        breakdown: [
          { label: 'Original Data Size', value: `${val} ${from}` },
          { label: 'Standard Used', value: 'Binary (1 unit = 1024)', highlight: true },
          { label: 'Binary Result', value: `${conv.toLocaleString()} ${to}`, highlight: true },
          { label: 'Decimal (1000-based) Equivalent', value: `${Number(decimalConv.toFixed(4)).toLocaleString()} ${to}` }
        ],
        steps: [
          `This converter uses the binary standard, where 1 KB = 1,024 bytes, 1 MB = 1,024 KB, 1 GB = 1,024 MB and 1 TB = 1,024 GB.`,
          `Relationship: 1 ${from} = ${factorLabel} ${to} (binary).`,
          `Multiply: ${val} ${from} × ${factorLabel} = ${conv.toLocaleString()} ${to}.`,
          `Decimal comparison: drive makers use 1,000-based units, so 1 ${from} = ${decimalFactorLabel} ${to}, i.e. ${val} ${from} = ${Number(decimalConv.toFixed(4)).toLocaleString()} ${to}. Never mix the two standards.`
        ]
      };
    }

    // 8. Everyday Life
    case 'tip-calculator': {
      const bill = Number(values.billAmount) || 1500;
      const tipPct = Number(values.tipPercent) || 15;
      const people = Number(values.numPeople) || 3;
      const res = calculateTip(bill, tipPct, people);
      return {
        primaryLabel: 'Total Bill with Tip',
        primaryResult: `₹${res.totalWithTip}`,
        breakdown: [
          { label: 'Each Person Pays', value: `₹${res.perPersonTotal}`, highlight: true },
          { label: 'Total Gratuity Tip', value: `₹${res.tipAmount}` },
          { label: 'Tip per Person', value: `₹${res.perPersonTip}` }
        ],
        steps: [
          `Tip calculation: ₹${bill} × ${tipPct}% = ₹${res.tipAmount}.`,
          `Total payable = ₹${bill} + ₹${res.tipAmount} = ₹${res.totalWithTip}.`,
          `Split between ${people} guests: ₹${res.totalWithTip} / ${people} = ₹${res.perPersonTotal} each.`
        ]
      };
    }

    case 'split-bill-calculator': {
      const bill = Number(values.billAmount) || 2400;
      const people = Number(values.numPeople) || 4;
      const tipPct = Number(values.tipPercent) || 10;
      const res = calculateTip(bill, tipPct, people);
      return {
        primaryLabel: 'Per Person Share',
        primaryResult: `₹${res.perPersonTotal}`,
        breakdown: [
          { label: 'Total Split Bill', value: `₹${res.totalWithTip}` },
          { label: 'Guest Count', value: `${people} people` }
        ],
        steps: [
          `Divided total (with tip) evenly across ${people} friends.`
        ]
      };
    }

    case 'fuel-cost-calculator': {
      const dist = Number(values.distanceKm) || 350;
      const mileage = Number(values.mileageKmPerLiter) || 16;
      const price = Number(values.fuelPrice) || 102;
      const res = calculateFuelCost(dist, mileage, price);
      return {
        primaryLabel: 'Estimated Fuel Expense',
        primaryResult: `₹${res.totalFuelCost.toLocaleString()}`,
        breakdown: [
          { label: 'Total Fuel Required', value: `${res.totalFuelLiters} Liters` },
          { label: 'Travel Cost per Kilometer', value: `₹${res.costPerKm.toFixed(2)} / km` }
        ],
        steps: [
          `Liters required = Distance / Mileage = ${dist} km / ${mileage} km/L = ${res.totalFuelLiters} L.`,
          `Total cost = ${res.totalFuelLiters} L × ₹${price}/L = ₹${res.totalFuelCost.toLocaleString()}.`
        ]
      };
    }

    case 'electricity-bill-calculator': {
      const watts = Number(values.powerWatts) || 1500;
      const hrs = Number(values.hoursPerDay) || 8;
      const rate = Number(values.costPerKwh) || 7.5;
      const res = calculateElectricityCost(watts, hrs, rate);
      return {
        primaryLabel: 'Monthly Electricity Cost',
        primaryResult: `₹${res.monthlyCost.toLocaleString()}`,
        breakdown: [
          { label: 'Monthly Energy Consumed', value: `${res.monthlyKwh} kWh (Units)` },
          { label: 'Daily Energy Consumed', value: `${res.dailyKwh} kWh` },
          { label: 'Annual Estimated Cost', value: `₹${res.yearlyCost.toLocaleString()}` }
        ],
        steps: [
          `Daily consumption = (${watts} W × ${hrs} hrs) / 1000 = ${res.dailyKwh} kWh.`,
          `Monthly energy (30 days) = ${res.monthlyKwh} units.`,
          `Monthly expense = ${res.monthlyKwh} units × ₹${rate} = ₹${res.monthlyCost.toLocaleString()}.`
        ]
      };
    }

    case 'time-calculator': {
      const h1 = Number(values.hours1) || 0;
      const m1 = Number(values.minutes1) || 0;
      const s1 = Number(values.seconds1) || 0;
      const operation = (values.operation || 'add') as 'add' | 'subtract';
      const h2 = Number(values.hours2) || 0;
      const m2 = Number(values.minutes2) || 0;
      const s2 = Number(values.seconds2) || 0;
      const res = calculateTimeDuration(h1, m1, s1, operation, h2, m2, s2);
      return {
        primaryLabel: 'Resulting Time',
        primaryResult: res.formatted,
        breakdown: [
          { label: 'Total Seconds', value: `${res.resultSeconds.toLocaleString()} seconds` },
          { label: 'Total Minutes', value: `${res.totalMinutes} minutes` },
          { label: 'Total Hours', value: `${res.totalHours} hours` },
          { label: 'Operation', value: operation.charAt(0).toUpperCase() + operation.slice(1) }
        ],
        steps: [
          `Converted both durations to seconds, ${operation}ed them, and converted back to HH:MM:SS.`
        ]
      };
    }

    case 'hours-calculator': {
      const startTime = (values.startTime || '09:00') as string;
      const endTime = (values.endTime || '17:00') as string;
      const breakMinutes = Number(values.breakMinutes) || 30;
      const res = calculateHoursBetween(startTime, endTime, breakMinutes);
      return {
        primaryLabel: 'Net Duration',
        primaryResult: `${res.formatted} hours`,
        breakdown: [
          { label: 'Start Time', value: startTime },
          { label: 'End Time', value: endTime },
          { label: 'Break Deducted', value: `${res.breakMinutes} minutes` },
          { label: 'Gross Duration', value: `${res.rawDurationMinutes} minutes` },
          { label: 'Net Duration (decimal)', value: `${res.durationHours} hours`, highlight: true }
        ],
        steps: [
          `Raw duration = ${res.rawDurationMinutes} minutes; after ${res.breakMinutes} minutes break = ${res.durationMinutes} minutes (${res.durationHours} hours).`
        ]
      };
    }

    case 'fuel-mileage-calculator': {
      const distance = Number(values.distanceKm) || 350;
      const fuel = Number(values.fuelConsumed) || 22;
      const price = Number(values.fuelPrice) || 102;
      const res = calculateFuelMileage(distance, fuel, price);
      return {
        primaryLabel: 'Fuel Mileage',
        primaryResult: `${res.kmPerLiter} km/L`,
        breakdown: [
          { label: 'Fuel Consumption', value: `${res.litersPer100Km} L / 100 km` },
          { label: 'Total Fuel Cost', value: `₹${res.totalCost.toLocaleString()}` },
          { label: 'Cost per Kilometre', value: `₹${res.costPerKm} / km`, highlight: true }
        ],
        steps: [
          `Mileage = ${distance} km ÷ ${fuel} L = ${res.kmPerLiter} km/L.`,
          `Consumption = (${fuel} ÷ ${distance}) × 100 = ${res.litersPer100Km} L/100km.`,
          `Cost per km = ₹${res.totalCost.toLocaleString()} ÷ ${distance} km = ₹${res.costPerKm} / km.`
        ]
      };
    }

    case 'scientific-calculator': {
      const expression = String(values.expression || 'sin(30) + log(100)');
      const angleMode = (values.angleMode || 'DEG') as 'DEG' | 'RAD';
      try {
        const result = evaluateExpression(expression, angleMode);
        return {
          primaryLabel: 'Result',
          primaryResult: `${Number(result.toFixed(6))}`,
          breakdown: [
            { label: 'Expression', value: expression },
            { label: 'Angle Mode', value: angleMode },
            { label: 'Computed Value', value: `${Number(result.toFixed(6))}`, highlight: true }
          ],
          steps: [`Parsed expression: ${expression}`, `Angle mode: ${angleMode}`, `Evaluated result: ${Number(result.toFixed(6))}`]
        };
      } catch {
        return {
          primaryLabel: 'Result',
          primaryResult: 'Invalid expression',
          breakdown: [{ label: 'Error', value: 'Check syntax and domain constraints', highlight: true }],
          steps: ['Enter a valid mathematical expression (e.g., sin(30) + log(100)).']
        };
      }
    }

    case 'probability-calculator': {
      const mode = (values.mode || 'single') as string;
      try {
        const res = calculateProbability(mode, values);
        return res;
      } catch {
        return {
          primaryLabel: 'Result',
          primaryResult: 'Error',
          breakdown: [{ label: 'Error', value: 'Check input ranges (0–1 for probabilities, 0 ≤ r ≤ n)', highlight: true }],
          steps: ['Enter valid probability values and parameters.']
        };
      }
    }

    case 'lcm-gcd-calculator': {
      const raw = String(values.numbers || '12, 18');
      const nums = raw.split(/[\s,]+/).map(Number).filter(n => !isNaN(n) && Number.isInteger(n) && n > 0);
      const operation = (values.operation || 'both') as 'both' | 'gcd only' | 'lcm only';
      if (nums.length < 2) {
        return {
          primaryLabel: 'Result',
          primaryResult: 'Enter ≥ 2 positive integers',
          breakdown: [{ label: 'Error', value: 'At least two positive integers required', highlight: true }],
          steps: ['Enter two or more positive integers separated by commas or spaces.']
        };
      }
      const g = calculateGCDMulti(nums);
      const l = calculateLCMMulti(nums);
      if (operation === 'gcd only') {
        return {
          primaryLabel: 'GCD (HCF/GCF)',
          primaryResult: `${g}`,
          breakdown: [
            { label: 'Numbers', value: nums.join(', ') },
            { label: 'Greatest Common Divisor', value: `${g}`, highlight: true }
          ],
          steps: [`Computed GCD of ${nums.join(', ')} using the Euclidean algorithm.`]
        };
      }
      if (operation === 'lcm only') {
        return {
          primaryLabel: 'LCM',
          primaryResult: `${l}`,
          breakdown: [
            { label: 'Numbers', value: nums.join(', ') },
            { label: 'Least Common Multiple', value: `${l}`, highlight: true }
          ],
          steps: [`Computed LCM of ${nums.join(', ')}.`]
        };
      }
      return {
        primaryLabel: 'GCD & LCM',
        primaryResult: `GCD: ${g} | LCM: ${l}`,
        breakdown: [
          { label: 'Numbers', value: nums.join(', ') },
          { label: 'GCD', value: `${g}`, highlight: true },
          { label: 'LCM', value: `${l}`, highlight: true },
          { label: 'Verification (GCD × LCM = a × b)', value: nums.length === 2 ? `${g * l} = ${nums[0] * nums[1]}` : 'N/A (multi-number)' }
        ],
        steps: [`GCD of ${nums.join(', ')} = ${g} (Euclidean algorithm).`, `LCM of ${nums.join(', ')} = ${l}.`]
      };
    }

    case 'statistics-calculator': {
      const raw = String(values.numbers || '2, 4, 4, 4, 5, 5, 7, 9');
      const nums = raw.split(/[\s,]+/).map(Number).filter(n => !isNaN(n));
      const datasetType = (values.datasetType || 'sample') as 'sample' | 'population';
      if (nums.length === 0) {
        return {
          primaryLabel: 'Result',
          primaryResult: 'No data',
          breakdown: [{ label: 'Error', value: 'Enter at least one number', highlight: true }],
          steps: ['Enter comma- or space-separated numbers.']
        };
      }
      try {
        const res = calculateStatistics(nums, datasetType);
        const modeLabel = res.mode.length > 0 ? res.mode.join(', ') : 'No mode';
        return {
          primaryLabel: 'Mean (Average)',
          primaryResult: `${res.mean}`,
          breakdown: [
            { label: 'Count', value: `${res.count}` },
            { label: 'Sum', value: `${res.sum}` },
            { label: 'Median', value: `${res.median}` },
            { label: 'Mode', value: modeLabel },
            { label: 'Min', value: `${res.min}` },
            { label: 'Max', value: `${res.max}` },
            { label: 'Range', value: `${res.range}` },
            { label: `Variance (${datasetType})`, value: `${res.variance}`, highlight: true },
            { label: 'Std. Deviation', value: `${res.stdDev}` },
            { label: 'Q1', value: `${res.q1}` },
            { label: 'Q3', value: `${res.q3}` }
          ],
          steps: [
            `Dataset: ${nums.join(', ')} (n = ${res.count})`,
            `Mean = Σx / n = ${res.sum} / ${res.count} = ${res.mean}`,
            `Variance (${datasetType}) = ${res.variance}`,
            `Std. Deviation = √${res.variance} = ${res.stdDev}`
          ]
        };
      } catch {
        return {
          primaryLabel: 'Result',
          primaryResult: 'Error',
          breakdown: [{ label: 'Error', value: 'Enter valid numeric values', highlight: true }],
          steps: ['Enter comma- or space-separated numbers.']
        };
      }
    }

    case 'quadratic-equation-calculator': {
      const a = parseNum(values.a, 1);
      const b = parseNum(values.b, -5);
      const c = parseNum(values.c, 6);
      try {
        const res = calculateQuadratic(a, b, c);
        return {
          primaryLabel: 'Roots (x₁, x₂)',
          primaryResult: res.roots.join(', '),
          breakdown: [
            { label: 'a', value: `${a}` },
            { label: 'b', value: `${b}` },
            { label: 'c', value: `${c}` },
            { label: 'Discriminant (D)', value: `${res.discriminant}`, highlight: true },
            { label: 'Nature of Roots', value: res.nature },
            { label: 'Vertex (h, k)', value: `(${res.vertex.h}, ${res.vertex.k})` },
            { label: 'Axis of Symmetry', value: `x = ${res.axisOfSymmetry}` }
          ],
          steps: [
            `Equation: ${a}x² + ${b}x + ${c} = 0`,
            `Discriminant D = b² − 4ac = ${b}² − 4(${a})(${c}) = ${res.discriminant}`,
            `Roots: x = (−b ± √D) / (2a) = ${res.roots.join(', ')}`
          ]
        };
      } catch {
        return {
          primaryLabel: 'Result',
          primaryResult: 'Error',
          breakdown: [{ label: 'Error', value: 'a cannot be 0 for a quadratic equation', highlight: true }],
          steps: ['Enter non-zero coefficient a and valid numbers for b and c.']
        };
      }
    }

    // ==========================================================================
    // 9. Finance — EPF Calculator
    // ==========================================================================
    case 'epf-calculator': {
      const currencyCode = values.currency || 'INR';
      const basic = Number(values.monthlyBasic) || 0;
      const da = Number(values.dearnessAllowance) || 0;
      const empPct = Number(values.employeeContributionPct) || 12;
      const erPct = Number(values.employerContributionPct) || 12;
      const balance = Number(values.currentEpfBalance) || 0;
      const rate = Number(values.annualInterestRate) || 8.25;
      const years = Number(values.remainingYears) || 0;
      const res = calculateEPF(basic, da, empPct, erPct, balance, rate, years);
      return {
        primaryLabel: 'Estimated Retirement Corpus',
        primaryResult: formatCurrency(Math.round(res.retirementCorpus), currencyCode),
        breakdown: [
          { label: 'Monthly Basic + DA', value: formatCurrency(Math.round(res.monthlyBase), currencyCode) },
          { label: 'Employee Monthly Contribution', value: formatCurrency(Math.round(res.employeeMonthly), currencyCode) },
          { label: 'Employer Monthly Contribution', value: formatCurrency(Math.round(res.employerMonthly), currencyCode) },
          { label: 'Total Employee Contribution', value: formatCurrency(Math.round(res.employeeTotal), currencyCode) },
          { label: 'Total Employer Contribution', value: formatCurrency(Math.round(res.employerTotal), currencyCode) },
          { label: 'Interest Earned', value: formatCurrency(Math.round(res.totalInterest), currencyCode), highlight: true }
        ],
        steps: [
          `Monthly contribution base (Basic + DA): ${formatCurrency(Math.round(res.monthlyBase), currencyCode)}.`,
          `Employee contribution at ${empPct}% = ${formatCurrency(Math.round(res.employeeMonthly), currencyCode)}; employer at ${erPct}% = ${formatCurrency(Math.round(res.employerMonthly), currencyCode)}.`,
          `Total monthly contribution: ${formatCurrency(Math.round(res.totalMonthly), currencyCode)} across ${Math.round(years * 12)} months.`,
          `Future value of the current balance at ${rate}%: ${formatCurrency(Math.round(res.futureValueBalance), currencyCode)}.`,
          `Future value of monthly contributions: ${formatCurrency(Math.round(res.futureValueContributions), currencyCode)}.`,
          `Estimated retirement corpus = ${formatCurrency(Math.round(res.retirementCorpus), currencyCode)}.`
        ]
      };
    }

    // ==========================================================================
    // 9. Finance — PF Calculator
    // ==========================================================================
    case 'pf-calculator': {
      const currencyCode = values.currency || 'INR';
      const salary = Number(values.monthlySalary) || 0;
      const empPct = Number(values.employeeContributionPct) || 12;
      const erPct = Number(values.employerContributionPct) || 12;
      const existing = Number(values.existingBalance) || 0;
      const rate = Number(values.interestRate) || 7.5;
      const years = Number(values.durationYears) || 0;
      const res = calculatePF(salary, empPct, erPct, existing, rate, years);
      return {
        primaryLabel: 'Total Accumulated Amount',
        primaryResult: formatCurrency(Math.round(res.totalAccumulated), currencyCode),
        breakdown: [
          { label: 'Employee Monthly Contribution', value: formatCurrency(Math.round(res.employeeMonthly), currencyCode) },
          { label: 'Employer Monthly Contribution', value: formatCurrency(Math.round(res.employerMonthly), currencyCode) },
          { label: 'Total Contribution', value: formatCurrency(Math.round(res.totalContribution), currencyCode) },
          { label: 'Interest Earned', value: formatCurrency(Math.round(res.totalInterest), currencyCode), highlight: true }
        ],
        steps: [
          `Monthly contribution base: ${formatCurrency(Math.round(res.monthlySalary), currencyCode)}.`,
          `Employee contribution at ${empPct}% = ${formatCurrency(Math.round(res.employeeMonthly), currencyCode)}; employer at ${erPct}% = ${formatCurrency(Math.round(res.employerMonthly), currencyCode)}.`,
          `Total contributions over ${years} years: ${formatCurrency(Math.round(res.totalContribution), currencyCode)}.`,
          `Future value of the existing balance: ${formatCurrency(Math.round(res.futureValueBalance), currencyCode)}.`,
          `Future value of contributions: ${formatCurrency(Math.round(res.futureValueContributions), currencyCode)}.`,
          `Total accumulated = ${formatCurrency(Math.round(res.totalAccumulated), currencyCode)}.`
        ]
      };
    }

    // ==========================================================================
    // 9. Finance — Gratuity Calculator
    // ==========================================================================
    case 'gratuity-calculator': {
      const currencyCode = values.currency || 'INR';
      const basic = Number(values.lastBasic) || 0;
      const da = Number(values.dearnessAllowance) || 0;
      const years = Number(values.yearsOfService) || 0;
      const res = calculateGratuity(basic, da, years);
      if (!res.eligible) {
        return {
          primaryLabel: 'Estimated Gratuity',
          primaryResult: 'Not eligible (under 5 years)',
          breakdown: [
            { label: 'Completed Years of Service', value: `${res.completedYears} year(s)` },
            { label: 'Eligibility', value: 'Minimum 5 completed years required', highlight: true }
          ],
          steps: [
            'The Payment of Gratuity Act, 1972 requires at least 5 completed years of continuous service.',
            `You entered ${years} years, which is ${res.completedYears} completed year(s).`
          ]
        };
      }
      return {
        primaryLabel: 'Estimated Gratuity Amount',
        primaryResult: formatCurrency(Math.round(res.statutoryCappedGratuity), currencyCode),
        breakdown: [
          { label: 'Last Drawn Basic + DA', value: formatCurrency(Math.round(res.eligibleSalary), currencyCode) },
          { label: 'Completed Years of Service', value: `${res.completedYears} years` },
          { label: '15 Days’ Wage (Basic + DA × 15/26)', value: formatCurrency(Math.round(res.fifteenDaysWage), currencyCode) },
          { label: 'Statutory Ceiling', value: formatCurrency(GRATUITY_STATUTORY_CAP, currencyCode) },
          { label: 'Tax-exempt Gratuity', value: formatCurrency(Math.round(res.exemptGratuity), currencyCode), highlight: true },
          { label: 'Taxable Gratuity', value: formatCurrency(Math.round(res.taxableGratuity), currencyCode) }
        ],
        steps: [
          'Gratuity = (Basic + DA) × 15/26 × completed years of service.',
          `Eligible salary = ${formatCurrency(Math.round(res.eligibleSalary), currencyCode)}.`,
          `15 days’ wage = ${formatCurrency(Math.round(res.eligibleSalary), currencyCode)} × 15/26 = ${formatCurrency(Math.round(res.fifteenDaysWage), currencyCode)}.`,
          `Gratuity = ${formatCurrency(Math.round(res.fifteenDaysWage), currencyCode)} × ${res.completedYears} = ${formatCurrency(Math.round(res.gratuityAmount), currencyCode)}.`,
          `Statutory ceiling of ${formatCurrency(GRATUITY_STATUTORY_CAP, currencyCode)} applied → ${formatCurrency(Math.round(res.statutoryCappedGratuity), currencyCode)}.`
        ]
      };
    }

    // ==========================================================================
    // 9. Finance — PPF Calculator
    // ==========================================================================
    case 'ppf-calculator': {
      const currencyCode = values.currency || 'INR';
      const annual = Number(values.annualInvestment) || 150000;
      const years = Number(values.investmentPeriod) || 15;
      const rate = Number(values.interestRate) || 7.1;
      const res = calculatePPF(annual, years, rate);
      return {
        primaryLabel: 'Estimated Maturity Amount',
        primaryResult: formatCurrency(Math.round(res.maturityAmount), currencyCode),
        breakdown: [
          { label: 'Annual Investment', value: formatCurrency(Math.round(res.annualInvestment), currencyCode) },
          { label: 'Investment Period', value: `${res.years} years` },
          { label: 'Total Investment', value: formatCurrency(Math.round(res.totalInvestment), currencyCode) },
          { label: 'Interest Earned', value: formatCurrency(Math.round(res.interestEarned), currencyCode), highlight: true }
        ],
        steps: [
          'PPF interest is compounded annually and credited at the end of each financial year.',
          'Each annual subscription is treated as invested at the start of the financial year (annuity due).',
          `Maturity = P × [((1 + r)^n − 1) / r] × (1 + r) = ${formatCurrency(Math.round(res.maturityAmount), currencyCode)}.`
        ]
      };
    }

    // ==========================================================================
    // 9. Finance — NPS Calculator
    // ==========================================================================
    case 'nps-calculator': {
      const currencyCode = values.currency || 'INR';
      const monthly = Number(values.monthlyContribution) || 5000;
      const currentAge = Number(values.currentAge) || 30;
      const retirementAge = Number(values.retirementAge) || 60;
      const expectedReturn = Number(values.expectedReturn) || 10;
      const annuityPct = Number(values.annuityAllocationPct) || 40;
      const annuityRate = Number(values.annuityRate) || 6;
      const annuityYears = Number(values.annuityYears) || 25;
      const res = calculateNPS(monthly, currentAge, retirementAge, expectedReturn, annuityPct, annuityRate, annuityYears);
      return {
        primaryLabel: 'Estimated Retirement Corpus',
        primaryResult: formatCurrency(Math.round(res.estimatedCorpus), currencyCode),
        breakdown: [
          { label: 'Years to Retirement', value: `${res.yearsToRetirement} years` },
          { label: 'Total Contribution', value: formatCurrency(Math.round(res.totalContribution), currencyCode) },
          { label: 'Estimated Interest', value: formatCurrency(Math.round(res.estimatedInterest), currencyCode), highlight: true },
          { label: `Annuity Allocation (${res.annuityAllocationPct}%)`, value: formatCurrency(Math.round(res.annuityAmount), currencyCode) },
          { label: 'Lump-sum Withdrawal', value: formatCurrency(Math.round(res.lumpSumAmount), currencyCode) },
          { label: 'Estimated Monthly Pension', value: formatCurrency(Math.round(res.monthlyPension), currencyCode), highlight: true }
        ],
        steps: [
          `Monthly contribution ${formatCurrency(Math.round(monthly), currencyCode)} for ${res.yearsToRetirement} years = ${formatCurrency(Math.round(res.totalContribution), currencyCode)} invested.`,
          `Corpus accumulated at ${expectedReturn}% p.a. (monthly compounding): ${formatCurrency(Math.round(res.estimatedCorpus), currencyCode)}.`,
          `${res.annuityAllocationPct}% annuitised at ${res.annuityRate}% over ${res.annuityYears} years → ${formatCurrency(Math.round(res.monthlyPension), currencyCode)} per month.`,
          `Remaining ${formatCurrency(Math.round(res.lumpSumAmount), currencyCode)} is available as a lump sum.`
        ]
      };
    }

    // ==========================================================================
    // 10. Precious Metals — Gold Calculator
    // ==========================================================================
    case 'gold-calculator': {
      const weight = Number(values.goldWeight) || 10;
      const purity = Number(values.purity) || 24;
      const rate = Number(values.pricePerGram) || 7500;
      const making = Number(values.makingCharges) || 10;
      const wastage = Number(values.wastageCharges) || 2;
      const gst = Number(values.gstRate) || 3;
      const res = calculateGoldJewellery(weight, purity, rate, making, wastage, gst);
      return {
        primaryLabel: 'Estimated Jewellery Price',
        primaryResult: `₹${Math.round(res.finalPrice).toLocaleString('en-IN')}`,
        breakdown: [
          { label: `Gold Rate per Gram (${res.purityLabel})`, value: `₹${Math.round(res.ratePerGram).toLocaleString('en-IN')}` },
          { label: `Gold Value (${res.weightGrams} g)`, value: `₹${Math.round(res.metalValue).toLocaleString('en-IN')}` },
          { label: `Making Charges (${making}%)`, value: `₹${Math.round(res.makingCharges).toLocaleString('en-IN')}` },
          { label: `Wastage (${wastage}%)`, value: `₹${Math.round(res.wastageCharges).toLocaleString('en-IN')}` },
          { label: `GST (${gst}%)`, value: `₹${Math.round(res.gst).toLocaleString('en-IN')}`, highlight: true },
          { label: 'Taxable Value', value: `₹${Math.round(res.taxableValue).toLocaleString('en-IN')}` }
        ],
        steps: [
          `Purity adjustment: ${res.purityLabel} = ₹${Math.round(rate).toLocaleString('en-IN')} × ${res.purityFactor.toFixed(4)} = ₹${Math.round(res.ratePerGram).toLocaleString('en-IN')}/g.`,
          `Gold value = ${res.weightGrams} g × ₹${Math.round(res.ratePerGram).toLocaleString('en-IN')} = ₹${Math.round(res.metalValue).toLocaleString('en-IN')}.`,
          `Making charges = ${making}% × ₹${Math.round(res.metalValue).toLocaleString('en-IN')} = ₹${Math.round(res.makingCharges).toLocaleString('en-IN')}.`,
          `Wastage = ${wastage}% × ₹${Math.round(res.metalValue).toLocaleString('en-IN')} = ₹${Math.round(res.wastageCharges).toLocaleString('en-IN')}.`,
          `GST = ${gst}% × ₹${Math.round(res.taxableValue).toLocaleString('en-IN')} = ₹${Math.round(res.gst).toLocaleString('en-IN')}.`,
          `Final price = ₹${Math.round(res.finalPrice).toLocaleString('en-IN')}.`
        ]
      };
    }

    // ==========================================================================
    // 10. Precious Metals — Silver Calculator
    // ==========================================================================
    case 'silver-calculator': {
      const weight = Number(values.silverWeight) || 100;
      const purity = Number(values.purity) || 999;
      const rate = Number(values.ratePerGram) || 95;
      const making = Number(values.makingCharges) || 8;
      const gst = Number(values.gstRate) || 3;
      const res = calculateSilverJewellery(weight, purity, rate, making, gst);
      return {
        primaryLabel: 'Estimated Silver Value',
        primaryResult: `₹${Math.round(res.finalPrice).toLocaleString('en-IN')}`,
        breakdown: [
          { label: `Silver Rate per Gram (${res.purityLabel})`, value: `₹${Math.round(res.ratePerGram).toLocaleString('en-IN')}` },
          { label: `Silver Value (${res.weightGrams} g)`, value: `₹${Math.round(res.metalValue).toLocaleString('en-IN')}` },
          { label: `Making Charges (${making}%)`, value: `₹${Math.round(res.makingCharges).toLocaleString('en-IN')}` },
          { label: `GST (${gst}%)`, value: `₹${Math.round(res.gst).toLocaleString('en-IN')}`, highlight: true },
          { label: 'Taxable Value', value: `₹${Math.round(res.taxableValue).toLocaleString('en-IN')}` }
        ],
        steps: [
          `Purity adjustment: ${res.purityLabel} = ₹${Math.round(rate).toLocaleString('en-IN')} × ${res.purityFactor.toFixed(4)} = ₹${Math.round(res.ratePerGram).toLocaleString('en-IN')}/g.`,
          `Silver value = ${res.weightGrams} g × ₹${Math.round(res.ratePerGram).toLocaleString('en-IN')} = ₹${Math.round(res.metalValue).toLocaleString('en-IN')}.`,
          `Making charges = ${making}% × ₹${Math.round(res.metalValue).toLocaleString('en-IN')} = ₹${Math.round(res.makingCharges).toLocaleString('en-IN')}.`,
          `GST = ${gst}% × ₹${Math.round(res.taxableValue).toLocaleString('en-IN')} = ₹${Math.round(res.gst).toLocaleString('en-IN')}.`,
          `Final price = ₹${Math.round(res.finalPrice).toLocaleString('en-IN')}.`
        ]
      };
    }

    // ==========================================================================
    // 10. Precious Metals — Gold Loan Calculator
    // ==========================================================================
    case 'gold-loan-calculator': {
      const weight = Number(values.goldWeight) || 20;
      const purity = Number(values.purity) || 22;
      const rate = Number(values.goldRate) || 7500;
      const ltv = Number(values.ltvRatio) || 75;
      const interest = Number(values.interestRate) || 12;
      const months = Number(values.tenureMonths) || 12;
      const res = calculateGoldLoan(weight, purity, rate, ltv, interest, months);
      return {
        primaryLabel: 'Eligible Loan Amount',
        primaryResult: `₹${Math.round(res.eligibleLoanAmount).toLocaleString('en-IN')}`,
        breakdown: [
          { label: 'Gold Value (pledged)', value: `₹${Math.round(res.goldValue).toLocaleString('en-IN')}` },
          { label: 'Loan-to-Value Ratio', value: `${res.ltvPct}%` },
          { label: 'Monthly EMI', value: `₹${Math.round(res.monthlyEmi).toLocaleString('en-IN')}`, highlight: true },
          { label: 'Total Interest Payable', value: `₹${Math.round(res.totalInterest).toLocaleString('en-IN')}`, highlight: true },
          { label: 'Total Repayment', value: `₹${Math.round(res.totalRepayment).toLocaleString('en-IN')}` }
        ],
        steps: [
          `Purity-adjusted rate: ${res.purityLabel} = ₹${Math.round(res.ratePerGram).toLocaleString('en-IN')}/g.`,
          `Gold value = ${weight} g × ₹${Math.round(res.ratePerGram).toLocaleString('en-IN')} = ₹${Math.round(res.goldValue).toLocaleString('en-IN')}.`,
          `Eligible loan = ₹${Math.round(res.goldValue).toLocaleString('en-IN')} × ${res.ltvPct}% = ₹${Math.round(res.eligibleLoanAmount).toLocaleString('en-IN')}.`,
          `EMI at ${interest}% p.a. for ${months} months = ₹${Math.round(res.monthlyEmi).toLocaleString('en-IN')}.`
        ]
      };
    }

    // ==========================================================================
    // 10. Precious Metals — Gold Rate Calculator
    // ==========================================================================
    case 'gold-rate-calculator': {
      const base = Number(values.baseRate24k) || 7500;
      const purity = Number(values.purity) || 22;
      const weight = Number(values.weight) || 10;
      const res = calculateGoldRate(base, purity, weight);
      return {
        primaryLabel: 'Estimated Gold Value',
        primaryResult: `₹${Math.round(res.totalValue).toLocaleString('en-IN')}`,
        breakdown: [
          { label: '24K Rate per Gram', value: `₹${Math.round(res.rate24k).toLocaleString('en-IN')}` },
          { label: '22K Rate per Gram', value: `₹${Math.round(res.rate22k).toLocaleString('en-IN')}`, highlight: true },
          { label: '18K Rate per Gram', value: `₹${Math.round(res.rate18k).toLocaleString('en-IN')}` },
          { label: '14K Rate per Gram', value: `₹${Math.round(res.rate14k).toLocaleString('en-IN')}` },
          { label: `Selected ${res.selectedPurity}K Value (${weight} g)`, value: `₹${Math.round(res.totalValue).toLocaleString('en-IN')}`, highlight: true },
          { label: '22K per Sovereign (8 g)', value: `₹${Math.round(res.sovereign8g22k).toLocaleString('en-IN')}` }
        ],
        steps: [
          `24K base rate entered by you: ₹${Math.round(res.baseRate24k).toLocaleString('en-IN')}/g.`,
          `22K = ₹${Math.round(base).toLocaleString('en-IN')} × 22/24 = ₹${Math.round(res.rate22k).toLocaleString('en-IN')}/g.`,
          `18K = ₹${Math.round(base).toLocaleString('en-IN')} × 18/24 = ₹${Math.round(res.rate18k).toLocaleString('en-IN')}/g.`,
          `14K = ₹${Math.round(base).toLocaleString('en-IN')} × 14/24 = ₹${Math.round(res.rate14k).toLocaleString('en-IN')}/g.`,
          `Total value = ${weight} g × ₹${Math.round(res.selectedRatePerGram).toLocaleString('en-IN')} = ₹${Math.round(res.totalValue).toLocaleString('en-IN')}.`
        ]
      };
    }

    // ==========================================================================
    // 11. Health — Maintenance Calories Calculator
    // ==========================================================================
    case 'maintenance-calories-calculator': {
      const w = Number(values.weight) || 70;
      const h = Number(values.height) || 175;
      const age = Number(values.age) || 25;
      const gender = (values.gender || 'male') as 'male' | 'female';
      const mult = Number(values.activityMultiplier) || 1.375;
      const res = calculateMaintenanceCalories(w, h, age, gender, mult);
      return {
        primaryLabel: 'Maintenance Calories (TDEE)',
        primaryResult: `${res.maintenance.toLocaleString('en-IN')} kcal/day`,
        breakdown: [
          { label: 'Basal Metabolic Rate (BMR)', value: `${res.bmr.toLocaleString('en-IN')} kcal/day` },
          { label: 'Activity Multiplier', value: `${res.activityMultiplier}×` },
          { label: 'Weight Loss (−0.5 kg/week)', value: `${res.weightLoss.toLocaleString('en-IN')} kcal`, highlight: true },
          { label: 'Mild Weight Loss (−0.25 kg/week)', value: `${res.mildWeightLoss.toLocaleString('en-IN')} kcal` },
          { label: 'Mild Weight Gain (+0.25 kg/week)', value: `${res.mildWeightGain.toLocaleString('en-IN')} kcal` },
          { label: 'Weight Gain (+0.5 kg/week)', value: `${res.weightGain.toLocaleString('en-IN')} kcal` }
        ],
        steps: [
          `BMR (Mifflin-St Jeor, ${gender}) = ${res.bmr.toLocaleString('en-IN')} kcal/day.`,
          `TDEE = BMR × ${res.activityMultiplier} = ${res.maintenance.toLocaleString('en-IN')} kcal/day.`,
          `Weight loss target = TDEE − 500 = ${res.weightLoss.toLocaleString('en-IN')} kcal/day.`,
          `Weight gain target = TDEE + 500 = ${res.weightGain.toLocaleString('en-IN')} kcal/day.`
        ]
      };
    }

    // ==========================================================================
    // 12. Age & Date — Experience Calculator
    // ==========================================================================
    case 'experience-calculator': {
      const start = values.startDate || '';
      const status = values.employmentStatus || 'currently-employed';
      const end = values.endDate || '';
      const additionalRaw = String(values.additionalPeriods || '').trim();
      const periods: ExperiencePeriod[] = [];
      if (start) {
        periods.push({ start, end: status === 'left' && end ? end : '' });
      }
      if (additionalRaw) {
        for (const entry of additionalRaw.split(/[,;]/)) {
          const parts = entry.split(':').map((s) => s.trim());
          if (parts.length === 2 && parts[0] && parts[1]) {
            periods.push({ start: parts[0], end: parts[1] });
          }
        }
      }
      if (periods.length === 0) {
        return {
          primaryLabel: 'Total Work Experience',
          primaryResult: 'Enter your employment dates',
          breakdown: [{ label: 'Hint', value: 'Add a start date and optional additional periods', highlight: true }],
          steps: ['Enter your employment start date, or add periods as start:end pairs.']
        };
      }
      const res = calculateExperience(periods);
      return {
        primaryLabel: 'Total Work Experience',
        primaryResult: `${res.years} years, ${res.months} months, ${res.days} days`,
        breakdown: [
          { label: 'Total Days', value: `${res.totalDays.toLocaleString('en-IN')} days` },
          { label: 'Total Weeks', value: `${res.totalWeeks.toLocaleString('en-IN')} weeks` },
          { label: 'Continuous Spans (overlaps merged)', value: `${res.mergedCount}` },
          ...res.spans.slice(0, 4).map((span) => ({
            label: `${span.start} → ${span.end}`,
            value: `${span.days} days`
          }))
        ],
        steps: [
          `Parsed ${periods.length} employment period(s).`,
          `Overlapping periods merged into ${res.mergedCount} continuous span(s).`,
          `Total elapsed working days = ${res.totalDays.toLocaleString('en-IN')} (${res.totalWeeks.toLocaleString('en-IN')} weeks).`,
          `Converted to ${res.years} years, ${res.months} months and ${res.days} days (30-day months).`
        ]
      };
    }

    // ==========================================================================
    // 13. Competitive Exams — JEE Main Marks Calculator
    // ==========================================================================
    case 'jee-main-marks-calculator': {
      const marksCorrect = Number(values.marksCorrect) || 4;
      const marksIncorrect = Number(values.marksIncorrect) || -1;
      const q = Number(values.questionsPerSubject) || 25;
      const responses = [
        { name: 'Physics', correct: Number(values.physicsCorrect) || 0, incorrect: Number(values.physicsIncorrect) || 0, unattempted: Number(values.physicsUnattempted) || 0 },
        { name: 'Chemistry', correct: Number(values.chemistryCorrect) || 0, incorrect: Number(values.chemistryIncorrect) || 0, unattempted: Number(values.chemistryUnattempted) || 0 },
        { name: 'Mathematics', correct: Number(values.mathsCorrect) || 0, incorrect: Number(values.mathsIncorrect) || 0, unattempted: Number(values.mathsUnattempted) || 0 }
      ];
      const res = calculateExamScore(responses, marksCorrect, marksIncorrect, q);
      return {
        primaryLabel: 'Estimated Total Marks',
        primaryResult: `${res.totalMarks} / ${res.maxMarks}`,
        breakdown: [
          ...res.subjects.map((s) => ({ label: `${s.name} (${s.correct} correct, ${s.incorrect} wrong)`, value: `${s.marks} marks`, highlight: true })),
          { label: 'Total Correct / Incorrect', value: `${res.totalCorrect} / ${res.totalIncorrect}` },
          { label: 'Percentage of Maximum', value: `${res.percentage}%` }
        ],
        steps: [
          `Marks = correct × ${marksCorrect} + incorrect × ${marksIncorrect}.`,
          ...res.subjects.map((s) => `${s.name}: ${s.correct} × ${marksCorrect} + ${s.incorrect} × ${marksIncorrect} = ${s.marks} marks.`),
          `Total = ${res.totalMarks} out of ${res.maxMarks} (${res.percentage}%).`
        ]
      };
    }

    // ==========================================================================
    // 13. Competitive Exams — JEE Advanced Marks Calculator
    // ==========================================================================
    case 'jee-advanced-marks-calculator': {
      const mc = Number(values.marksCorrect) || 4;
      const mi = Number(values.marksIncorrect) || -2;
      const partial = Number(values.partialMarks) || 0;
      const q = Number(values.questionsPerSubject) || 18;
      const papers = [
        {
          paper: 'Paper 1',
          subjects: [
            { name: 'Physics', correct: Number(values.p1PhysicsCorrect) || 0, incorrect: Number(values.p1PhysicsIncorrect) || 0 },
            { name: 'Chemistry', correct: Number(values.p1ChemistryCorrect) || 0, incorrect: Number(values.p1ChemistryIncorrect) || 0 },
            { name: 'Mathematics', correct: Number(values.p1MathsCorrect) || 0, incorrect: Number(values.p1MathsIncorrect) || 0 }
          ],
          partialCorrect: Number(values.p1PartialCorrect) || 0
        },
        {
          paper: 'Paper 2',
          subjects: [
            { name: 'Physics', correct: Number(values.p2PhysicsCorrect) || 0, incorrect: Number(values.p2PhysicsIncorrect) || 0 },
            { name: 'Chemistry', correct: Number(values.p2ChemistryCorrect) || 0, incorrect: Number(values.p2ChemistryIncorrect) || 0 },
            { name: 'Mathematics', correct: Number(values.p2MathsCorrect) || 0, incorrect: Number(values.p2MathsIncorrect) || 0 }
          ],
          partialCorrect: Number(values.p2PartialCorrect) || 0
        }
      ];
      const res = calculateAdvancedExamScore(papers, mc, mi, partial, q);
      return {
        primaryLabel: 'Estimated Combined Score',
        primaryResult: `${res.totalMarks} / ${res.maxMarks}`,
        breakdown: [
          ...res.papers.map((p) => ({ label: `${p.paper} Total`, value: `${p.totalMarks} marks`, highlight: true })),
          ...res.subjectTotals.map((s) => ({ label: `${s.name} (both papers)`, value: `${s.marks} marks` })),
          { label: 'Percentage of Maximum', value: `${res.percentage}%` }
        ],
        steps: [
          `Marks = correct × ${mc} + incorrect × ${mi}${partial !== 0 ? ` + partial × ${partial}` : ''}.`,
          ...res.papers.map((p) => `${p.paper}: ${p.totalMarks} marks across ${p.subjects.length} subjects.`),
          `Combined total = ${res.totalMarks} out of ${res.maxMarks} (${res.percentage}%).`
        ]
      };
    }

    // ==========================================================================
    // 13. Competitive Exams — NEET Marks Calculator
    // ==========================================================================
    case 'neet-marks-calculator': {
      const mc = Number(values.marksCorrect) || 4;
      const mi = Number(values.marksIncorrect) || -1;
      const responses = [
        { name: 'Physics', correct: Number(values.physicsCorrect) || 0, incorrect: Number(values.physicsIncorrect) || 0, unattempted: Number(values.physicsUnattempted) || 0, questions: 50 },
        { name: 'Chemistry', correct: Number(values.chemistryCorrect) || 0, incorrect: Number(values.chemistryIncorrect) || 0, unattempted: Number(values.chemistryUnattempted) || 0, questions: 50 },
        { name: 'Biology', correct: Number(values.biologyCorrect) || 0, incorrect: Number(values.biologyIncorrect) || 0, unattempted: Number(values.biologyUnattempted) || 0, questions: 100 }
      ];
      const res = calculateExamScore(responses, mc, mi, 50, 720);
      return {
        primaryLabel: 'Estimated NEET Score',
        primaryResult: `${res.totalMarks} / 720`,
        breakdown: [
          ...res.subjects.map((s) => ({ label: `${s.name} (${s.correct} correct, ${s.incorrect} wrong)`, value: `${s.marks} marks`, highlight: true })),
          { label: 'Total Correct / Incorrect', value: `${res.totalCorrect} / ${res.totalIncorrect}` },
          { label: 'Percentage of 720', value: `${res.percentage}%` }
        ],
        steps: [
          `Marks = correct × ${mc} + incorrect × ${mi}.`,
          ...res.subjects.map((s) => `${s.name}: ${s.correct} × ${mc} + ${s.incorrect} × ${mi} = ${s.marks} marks.`),
          `Total = ${res.totalMarks} out of the official NEET maximum of 720 (${res.percentage}%).`
        ]
      };
    }

    // ==========================================================================
    // 13. Competitive Exams — UPSC Prelims Marks Calculator
    // ==========================================================================
    case 'upsc-prelims-marks-calculator': {
      const mpq = Number(values.marksPerQuestion) || 2;
      const negPct = Number(values.negativeMarkingPct) || 33.33;
      const gsQ = Number(values.gsQuestions) || 100;
      const csatQ = Number(values.csatQuestions) || 80;
      const qualifyPct = Number(values.csatQualifyingPct) || 33;
      const res = calculateUPSCPrelims(
        Number(values.gsCorrect) || 0,
        Number(values.gsIncorrect) || 0,
        Number(values.csatCorrect) || 0,
        Number(values.csatIncorrect) || 0,
        mpq,
        negPct,
        gsQ,
        csatQ,
        qualifyPct
      );
      return {
        primaryLabel: 'Estimated GS Paper I Score',
        primaryResult: `${res.gsScore} / ${gsQ * mpq}`,
        breakdown: [
          { label: 'GS Paper I Score', value: `${res.gsScore} marks`, highlight: true },
          { label: 'CSAT Paper II Score', value: `${res.csatScore} marks` },
          { label: 'Combined Score', value: `${res.totalScore} marks` },
          { label: 'Negative Mark per Wrong Answer', value: `${res.negativeMarkPerWrong} marks` },
          { label: 'CSAT Qualifying Marks (33%)', value: `${res.csatQualifyingMarks} marks` },
          { label: 'CSAT Qualifying Status', value: res.csatQualified ? 'Qualifying threshold met' : 'Below qualifying threshold', highlight: true }
        ],
        steps: [
          `Negative marking per wrong answer = ${mpq} × ${negPct}% = ${res.negativeMarkPerWrong} marks.`,
          `GS Paper I = ${res.gsCorrect} × ${mpq} − ${res.gsIncorrect} × ${res.negativeMarkPerWrong} = ${res.gsScore} marks.`,
          `CSAT Paper II = ${res.csatCorrect} × ${mpq} − ${res.csatIncorrect} × ${res.negativeMarkPerWrong} = ${res.csatScore} marks.`,
          `CSAT qualifying marks = ${csatQ} × ${mpq} × ${qualifyPct}% = ${res.csatQualifyingMarks} marks.`,
          res.csatQualified
            ? 'CSAT score meets the 33% qualifying threshold (provisional only — official qualification is decided by UPSC).'
            : 'CSAT score is below the 33% qualifying threshold (provisional only — official qualification is decided by UPSC).'
        ]
      };
    }

    // ============================================================================
    // 14. Finance & Money — Currency Converter
    // ============================================================================
    case 'currency-converter': {
      const amount = parseNum(values.amount, 1000);
      const from = String(values.fromCurrency || 'USD');
      const to = String(values.toCurrency || 'INR');
      const res = calculateCurrencyConvert(amount, from, to);
      return {
        primaryLabel: 'Converted Amount',
        primaryResult: `${res.fromRate === 1 ? '' : ''}${res.convertedAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 4 })}`,
        breakdown: [
          { label: 'From', value: `${res.fromCurrency} ${Number(amount).toLocaleString('en-IN')}` },
          { label: 'To', value: `${res.toCurrency} ${res.convertedAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 4 })}`, highlight: true },
          { label: 'Rate (1 USD =)', value: `${res.fromRate} ${res.fromCurrency} = ${res.toRate} ${res.toCurrency}` }
        ],
        steps: [
          `Converted ${Number(amount).toLocaleString('en-IN')} ${res.fromCurrency} to ${res.toCurrency} using indicative rate 1 ${res.fromCurrency} = ${res.fromRate} USD and 1 USD = ${res.toRate} ${res.toCurrency}.`,
          `Result = ${Number(amount).toLocaleString('en-IN')} × (${res.toRate} / ${res.fromRate}) = ${res.convertedAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 4 })} ${res.toCurrency}.`
        ]
      };
    }

    // ============================================================================
    // 15. Finance & Money — CAGR Calculator
    // ============================================================================
    case 'cagr-calculator': {
      const currencyCode = values.currency || 'INR';
      const beginning = parseNum(values.beginningValue, 100000);
      const ending = parseNum(values.endingValue, 200000);
      const years = parseNum(values.years, 5);
      const res = calculateCAGR(beginning, ending, years);
      return {
        primaryLabel: 'CAGR (Compound Annual Growth Rate)',
        primaryResult: `${res.cagrPercent.toFixed(2)}%`,
        breakdown: [
          { label: 'Beginning Value', value: formatCurrency(res.beginningValue, currencyCode) },
          { label: 'Ending Value', value: formatCurrency(res.endingValue, currencyCode), highlight: true },
          { label: 'Time Period', value: `${res.years} years` },
          { label: 'Total Growth', value: `${res.totalGrowthPercent.toFixed(2)}%` }
        ],
        steps: [
          `Formula: CAGR = (Ending Value / Beginning Value)^(1 / Years) − 1`,
          `CAGR = (${formatCurrency(res.endingValue, currencyCode)} / ${formatCurrency(res.beginningValue, currencyCode)})^(1 / ${res.years}) − 1 = ${res.cagrPercent.toFixed(2)}%.`
        ]
      };
    }

    // ============================================================================
    // 16. Finance & Money — Rule of 72 Calculator
    // ============================================================================
    case 'rule-of-72-calculator': {
      const rate = parseNum(values.annualReturnPercent, 12);
      const res = calculateRuleOf72(rate);
      return {
        primaryLabel: 'Years to Double Investment',
        primaryResult: `${res.yearsToDouble} years`,
        breakdown: [
          { label: 'Annual Return Rate', value: `${res.annualReturnPercent}%` },
          { label: 'Rule of 72 Estimate', value: `${res.yearsToDouble} years`, highlight: true },
          { label: 'Exact Logarithmic Result', value: `${res.exactYearsToDouble} years` }
        ],
        steps: [
          `Rule of 72: Years to double = 72 ÷ annual return rate = 72 ÷ ${res.annualReturnPercent} = ${res.yearsToDouble} years.`,
          `Exact: ln(2) ÷ ln(1 + ${res.annualReturnPercent}/100) = ${res.exactYearsToDouble} years.`
        ]
      };
    }

    // ============================================================================
    // 17. Finance & Money — Home Affordability Calculator
    // ============================================================================
    case 'home-affordability-calculator': {
      const currencyCode = values.currency || 'INR';
      const income = parseNum(values.monthlyIncome, 60000);
      const debt = parseNum(values.monthlyDebt, 10000);
      const down = parseNum(values.downPayment, 500000);
      const rate = parseNum(values.annualInterestRate, 8.5);
      const years = parseNum(values.loanTermYears, 20);
      const res = calculateHomeAffordability(income, debt, down, rate, years);
      return {
        primaryLabel: 'Maximum Affordable Home Price',
        primaryResult: formatCurrency(res.maxHomePrice, currencyCode),
        breakdown: [
          { label: 'Max Monthly Housing Payment', value: formatCurrency(res.maxHousingPayment, currencyCode), highlight: true },
          { label: 'Maximum Loan Amount', value: formatCurrency(res.maxAffordableLoan, currencyCode) },
          { label: 'Down Payment', value: formatCurrency(res.downPayment, currencyCode) },
          { label: 'Loan Term', value: `${res.loanTermYears} years at ${res.annualInterestRate}%` }
        ],
        steps: [
          `Front-end limit (28% of income): ${formatCurrency(income * 0.28, currencyCode)}.`,
          `Back-end limit (36% total debt − existing debt): ${formatCurrency(Math.max(0, income * 0.36 - debt), currencyCode)}.`,
          `Affordable housing payment = lower of the two = ${formatCurrency(res.maxHousingPayment, currencyCode)}.`,
          `Maximum loan at ${res.annualInterestRate}% for ${res.loanTermYears} years = ${formatCurrency(res.maxAffordableLoan, currencyCode)}.`,
          `Max home price = loan + down payment = ${formatCurrency(res.maxHomePrice, currencyCode)}.`
        ]
      };
    }

    // ============================================================================
    // 18. Finance & Money — Credit Card Payoff Calculator
    // ============================================================================
    case 'credit-card-payoff-calculator': {
      const currencyCode = values.currency || 'INR';
      const balance = parseNum(values.balance, 100000);
      const rate = parseNum(values.annualInterestRate, 18);
      const payment = parseNum(values.monthlyPayment, 5000);
      const res = calculateCreditCardPayoff(balance, rate, payment);
      if (res.monthsToPayoff === 0 && balance > 0) {
        return {
          primaryLabel: 'Payoff Time',
          primaryResult: 'Never (payment too low)',
          breakdown: [
            { label: 'Outstanding Balance', value: formatCurrency(res.balance, currencyCode) },
            { label: 'Monthly Interest', value: formatCurrency((res.balance * res.annualInterestRate / 12 / 100), currencyCode), highlight: true },
            { label: 'Monthly Payment', value: formatCurrency(res.monthlyPayment, currencyCode) }
          ],
          steps: ['Your monthly payment does not cover the monthly interest, so the balance would never reduce. Increase the payment.']
        };
      }
      return {
        primaryLabel: 'Months to Pay Off',
        primaryResult: `${res.monthsToPayoff} months`,
        breakdown: [
          { label: 'Outstanding Balance', value: formatCurrency(res.balance, currencyCode) },
          { label: 'Annual Interest Rate', value: `${res.annualInterestRate}%` },
          { label: 'Monthly Payment', value: formatCurrency(res.monthlyPayment, currencyCode), highlight: true },
          { label: 'Total Interest Paid', value: formatCurrency(res.totalInterest, currencyCode) },
          { label: 'Total Amount Paid', value: formatCurrency(res.totalPaid, currencyCode) }
        ],
        steps: [
          `Monthly interest rate = ${res.annualInterestRate}% ÷ 12 ÷ 100 = ${(res.annualInterestRate / 1200).toFixed(4)}.`,
          `Time to pay off ≈ ${res.monthsToPayoff} months (${Math.round(res.monthsToPayoff / 12)} years).`,
          `Total interest paid: ${formatCurrency(res.totalInterest, currencyCode)}; total paid: ${formatCurrency(res.totalPaid, currencyCode)}.`
        ]
      };
    }

    // ============================================================================
    // 19. Health & Fitness — Body Fat Calculator (US Navy Method)
    // ============================================================================
    case 'body-fat-calculator': {
      const gender = (values.gender || 'male') as 'male' | 'female';
      const height = parseNum(values.height, 175);
      const waist = parseNum(values.waist, 82);
      const neck = parseNum(values.neck, 38);
      const hip = parseNum(values.hip, 95);
      const res = calculateBodyFat(gender, height, waist, neck, gender === 'female' ? hip : null);
      return {
        primaryLabel: 'Body Fat Percentage',
        primaryResult: `${res.bodyFatPercent}%`,
        breakdown: [
          { label: 'Category', value: res.category, highlight: true },
          { label: 'Lean Mass Percentage', value: `${res.leanMassPercent}%` },
          { label: 'Height', value: `${res.heightCm} cm` },
          { label: 'Waist', value: `${res.waistCm} cm` },
          { label: 'Neck', value: `${res.neckCm} cm` },
          ...(res.hipCm !== null ? [{ label: 'Hip', value: `${res.hipCm} cm` }] : [])
        ],
        steps: [
          `Applied U.S. Navy body fat formula for ${gender}.`,
          `Body fat = ${res.bodyFatPercent}%; lean body mass ≈ ${res.leanMassPercent}%.`
        ]
      };
    }

    // ============================================================================
    // 20. Health & Fitness — Target Heart Rate Calculator
    // ============================================================================
    case 'target-heart-rate-calculator': {
      const age = parseNum(values.age, 30);
      const rest = parseNum(values.restingHeartRate, 60);
      const res = calculateTargetHeartRate(age, rest);
      return {
        primaryLabel: 'Maximum Heart Rate',
        primaryResult: `${res.maxHeartRate} bpm`,
        breakdown: [
          { label: 'Age', value: `${res.age} years` },
          { label: 'Resting Heart Rate', value: `${res.restingHeartRate} bpm` },
          { label: 'Heart Rate Reserve', value: `${res.heartRateReserve} bpm`, highlight: true },
          { label: 'Fat Burn Zone (60–70%)', value: res.zones[1].bpm },
          { label: 'Cardio Zone (70–80%)', value: res.zones[2].bpm },
          { label: 'Peak Zone (80–90%)', value: res.zones[3].bpm }
        ],
        steps: [
          `Max heart rate = 220 − age = 220 − ${res.age} = ${res.maxHeartRate} bpm.`,
          `Heart rate reserve = max − resting = ${res.maxHeartRate} − ${res.restingHeartRate} = ${res.heartRateReserve} bpm.`,
          `Target zones use the Karvonen formula: resting + reserve × intensity%.`
        ]
      };
    }

    // ============================================================================
    // 21. Health & Fitness — Pregnancy Due Date Calculator
    // ============================================================================
    case 'pregnancy-due-date-calculator': {
      const lmp = values.lastMenstrualPeriod || new Date().toISOString().slice(0, 10);
      const res = calculatePregnancyDueDate(lmp);
      return {
        primaryLabel: 'Estimated Due Date',
        primaryResult: res.dueDate,
        breakdown: [
          { label: 'Last Menstrual Period', value: res.lastMenstrualPeriod },
          { label: 'Weeks Pregnant', value: `${res.weeksPregnant} weeks`, highlight: true },
          { label: 'Days Pregnant', value: `${res.daysPregnant} days` },
          { label: 'Trimester', value: res.trimester }
        ],
        steps: [
          `Naegele's rule: due date = LMP + 280 days (40 weeks).`,
          `LMP ${res.lastMenstrualPeriod} → due date ${res.dueDate}.`
        ]
      };
    }

    // ============================================================================
    // 22. Age & Date — Birthday Calculator
    // ============================================================================
    case 'birthday-calculator': {
      const birthDate = values.birthDate || new Date().toISOString().slice(0, 10);
      const res = calculateBirthdayInfo(birthDate);
      return {
        primaryLabel: 'Chronological Age',
        primaryResult: `${res.ageYears} Years, ${res.ageMonths} Mos, ${res.ageDays} Days`,
        breakdown: [
          { label: 'Day of Week Born', value: res.dayOfWeekBorn },
          { label: 'Total Days Lived', value: `${res.totalDaysLived.toLocaleString('en-IN')} days`, highlight: true },
          { label: 'Total Weeks Lived', value: `${res.totalWeeksLived.toLocaleString('en-IN')} weeks` },
          { label: 'Next Birthday', value: res.nextBirthday },
          { label: 'Days Until Next Birthday', value: `${res.daysUntilNextBirthday} days` },
          { label: 'Next Birthday Day', value: res.nextBirthdayDayOfWeek }
        ],
        steps: [
          `Born on a ${res.dayOfWeekBorn}.`,
          `Lived ${res.totalDaysLived.toLocaleString('en-IN')} days (${res.totalWeeksLived.toLocaleString('en-IN')} weeks).`,
          `Next birthday on ${res.nextBirthday} (${res.nextBirthdayDayOfWeek}), in ${res.daysUntilNextBirthday} days.`
        ]
      };
    }

    // ============================================================================
    // 23. Age & Date — Date Add / Subtract Calculator
    // ============================================================================
    case 'date-add-subtract-calculator': {
      const baseDate = values.baseDate || new Date().toISOString().slice(0, 10);
      const operation = (values.operation || 'add') as 'add' | 'subtract';
      const years = parseNum(values.years, 0);
      const months = parseNum(values.months, 0);
      const days = parseNum(values.days, 0);
      const res = calculateDateAddSubtract(baseDate, operation, years, months, days);
      return {
        primaryLabel: 'Resulting Date',
        primaryResult: res.resultDate,
        breakdown: [
          { label: 'Base Date', value: res.baseDate },
          { label: 'Operation', value: operation.charAt(0).toUpperCase() + operation.slice(1) },
          { label: 'Years', value: `${res.years} year(s)` },
          { label: 'Months', value: `${res.months} month(s)` },
          { label: 'Days', value: `${res.days} day(s)`, highlight: true },
          { label: 'Result Day of Week', value: res.resultDayOfWeek }
        ],
        steps: [
          `${operation.charAt(0).toUpperCase() + operation.slice(1)} ${res.years} years, ${res.months} months, and ${res.days} days to ${res.baseDate}.`,
          `Result: ${res.resultDate} (${res.resultDayOfWeek}).`
        ]
      };
    }

    // ============================================================================
    // 24. Mathematics — Area Calculator
    // ============================================================================
    case 'area-calculator': {
      const shape = (values.shape || 'circle') as 'circle' | 'rectangle' | 'triangle' | 'square';
      const dimA = parseNum(values.dimensionA, 10);
      const dimB = parseNum(values.dimensionB, 10);
      const res = calculateArea(shape, dimA, dimB);
      return {
        primaryLabel: 'Area',
        primaryResult: `${res.area} ${res.unitLabel}`,
        breakdown: [
          { label: 'Shape', value: shape.charAt(0).toUpperCase() + shape.slice(1) },
          { label: 'Perimeter', value: `${res.perimeter} units`, highlight: true },
          { label: 'Dimension A', value: `${dimA}` },
          { label: 'Dimension B', value: `${dimB}` }
        ],
        steps: [
          `Computed area and perimeter for a ${shape}.`,
          `Area = ${res.area} ${res.unitLabel}; perimeter = ${res.perimeter} units.`
        ]
      };
    }

    // ============================================================================
    // 25. Mathematics — Exponent / Power Calculator
    // ============================================================================
    case 'exponent-calculator': {
      const base = parseNum(values.base, 2);
      const exponent = parseNum(values.exponent, 10);
      const res = calculateExponent(base, exponent);
      return {
        primaryLabel: 'Result (base^exponent)',
        primaryResult: `${res.result}`,
        breakdown: [
          { label: 'Base', value: `${res.base}` },
          { label: 'Exponent', value: `${res.exponent}`, highlight: true }
        ],
        steps: [
          `Calculated ${res.base} raised to the power of ${res.exponent}.`,
          `${res.base}^${res.exponent} = ${res.result}.`
        ]
      };
    }

    // ============================================================================
    // 26. Business — Invoice Calculator
    // ============================================================================
    case 'invoice-calculator': {
      const lineItemsRaw = String(values.lineItems || 'Web Design: 1: 5000, Hosting: 12: 500');
      const taxPercent = parseNum(values.taxPercent, 18);
      const discountPercent = parseNum(values.discountPercent, 0);
      const res = calculateInvoice(lineItemsRaw, taxPercent, discountPercent);
      return {
        primaryLabel: 'Invoice Total',
        primaryResult: `₹${res.total.toLocaleString('en-IN')}`,
        breakdown: [
          { label: 'Line Items', value: `${res.lineItems.length} item(s)` },
          { label: 'Subtotal', value: `₹${res.subtotal.toLocaleString('en-IN')}` },
          { label: 'Discount', value: `₹${res.discountAmount.toLocaleString('en-IN')}`, highlight: true },
          { label: 'Tax', value: `₹${res.taxAmount.toLocaleString('en-IN')}` },
          { label: 'Total', value: `₹${res.total.toLocaleString('en-IN')}`, highlight: true }
        ],
        steps: [
          `Parsed ${res.lineItems.length} line item(s) as description:quantity:unitPrice.`,
          `Subtotal = ₹${res.subtotal.toLocaleString('en-IN')}.`,
          `Discount (${discountPercent}%) = ₹${res.discountAmount.toLocaleString('en-IN')}; tax (${taxPercent}%) = ₹${res.taxAmount.toLocaleString('en-IN')}.`,
          `Total = ₹${res.total.toLocaleString('en-IN')}.`
        ]
      };
    }

    // ============================================================================
    // 27. Business — Payback Period Calculator
    // ============================================================================
    case 'payback-period-calculator': {
      const investment = parseNum(values.initialInvestment, 500000);
      const cashFlow = parseNum(values.annualCashFlow, 100000);
      const res = calculatePaybackPeriod(investment, cashFlow);
      if (res.paybackPeriodYears === 0 && investment > 0) {
        return {
          primaryLabel: 'Payback Period',
          primaryResult: 'Never (no cash flow)',
          breakdown: [
            { label: 'Initial Investment', value: `₹${res.initialInvestment.toLocaleString('en-IN')}` },
            { label: 'Annual Cash Flow', value: `₹${res.annualCashFlow.toLocaleString('en-IN')}`, highlight: true }
          ],
          steps: ['With zero annual cash flow, the investment is never recovered.']
        };
      }
      return {
        primaryLabel: 'Payback Period',
        primaryResult: `${res.paybackPeriodYears} years`,
        breakdown: [
          { label: 'Initial Investment', value: `₹${res.initialInvestment.toLocaleString('en-IN')}` },
          { label: 'Annual Cash Flow', value: `₹${res.annualCashFlow.toLocaleString('en-IN')}`, highlight: true },
          { label: 'Exact Payback', value: `${res.paybackPeriodYears} years` },
          { label: 'Fractional Months', value: `${res.paybackPeriodMonths} month(s)` }
        ],
        steps: [
          `Payback period = initial investment ÷ annual cash flow = ₹${res.initialInvestment.toLocaleString('en-IN')} ÷ ₹${res.annualCashFlow.toLocaleString('en-IN')}.`,
          `Result: ${res.paybackPeriodYears} years (${res.paybackPeriodYears} years and ${res.paybackPeriodMonths} months).`
        ]
      };
    }

    // ============================================================================
    // 28. Everyday Life — Cooking Measurement Converter
    // ============================================================================
    case 'cooking-converter-calculator': {
      const value = parseNum(values.value, 1);
      const from = (values.fromUnit || 'cup') as any;
      const to = (values.toUnit || 'milliliter') as any;
      const res = calculateCookingConversion(value, from, to);
      return {
        primaryLabel: 'Converted Amount',
        primaryResult: `${res.convertedValue} ${res.toUnit}`,
        breakdown: [
          { label: 'Original Value', value: `${res.value} ${res.fromUnit}` },
          { label: 'Converted Value', value: `${res.convertedValue} ${res.toUnit}`, highlight: true }
        ],
        steps: [
          `Converted ${res.value} ${res.fromUnit} to milliliters, then to ${res.toUnit}.`,
          `${res.value} ${res.fromUnit} = ${res.convertedValue} ${res.toUnit}.`
        ]
      };
    }

    default: {
      return {
        primaryLabel: 'Result',
        primaryResult: '0',
        breakdown: [],
        steps: ['Enter values above and click Calculate.']
      };
    }
  }
}
