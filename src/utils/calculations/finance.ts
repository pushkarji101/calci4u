/**
 * Finance & Money Calculation Utilities
 */

export interface EMICalculationResult {
  monthlyEmi: number;
  totalInterest: number;
  totalPayment: number;
  principal: number;
}

/**
 * Calculates monthly EMI, total interest, and total payable amount.
 * Formula: E = P * r * (1 + r)^n / ((1 + r)^n - 1)
 */
export function calculateEMI(principal: number, annualInterestRate: number, tenureMonths: number): EMICalculationResult {
  if (principal <= 0 || tenureMonths <= 0) {
    return { monthlyEmi: 0, totalInterest: 0, totalPayment: 0, principal };
  }

  const monthlyRate = annualInterestRate / 12 / 100;
  if (monthlyRate === 0) {
    const emi = principal / tenureMonths;
    return {
      monthlyEmi: Math.round(emi),
      totalInterest: 0,
      totalPayment: Math.round(principal),
      principal
    };
  }

  const factor = Math.pow(1 + monthlyRate, tenureMonths);
  const monthlyEmi = (principal * monthlyRate * factor) / (factor - 1);
  const totalPayment = monthlyEmi * tenureMonths;
  const totalInterest = totalPayment - principal;

  return {
    monthlyEmi: Math.round(monthlyEmi),
    totalInterest: Math.round(totalInterest),
    totalPayment: Math.round(totalPayment),
    principal
  };
}

/**
 * Calculates Compound Interest
 * Formula: A = P(1 + r/n)^(nt)
 */
export function calculateCompoundInterest(
  principal: number,
  annualRate: number,
  years: number,
  compoundsPerYear: number = 1
): { futureValue: number; totalInterest: number } {
  if (principal <= 0 || years <= 0) {
    return { futureValue: 0, totalInterest: 0 };
  }
  const r = annualRate / 100;
  const n = compoundsPerYear;
  const futureValue = principal * Math.pow(1 + r / n, n * years);
  return {
    futureValue: Math.round(futureValue),
    totalInterest: Math.round(futureValue - principal)
  };
}

/**
 * Calculates Simple Interest
 * Formula: SI = (P * R * T) / 100
 */
export function calculateSimpleInterest(
  principal: number,
  annualRate: number,
  years: number
): { totalInterest: number; totalAmount: number } {
  const totalInterest = (principal * annualRate * years) / 100;
  return {
    totalInterest: Math.round(totalInterest),
    totalAmount: Math.round(principal + totalInterest)
  };
}

/**
 * Calculates Mortgage with property tax and insurance
 */
export function calculateMortgage(
  homePrice: number,
  downPayment: number,
  annualRate: number,
  loanTermYears: number,
  annualPropertyTax: number = 0,
  annualHomeInsurance: number = 0
): { monthlyPayment: number; principalAndInterest: number; totalPayment: number; totalInterest: number } {
  const principal = Math.max(0, homePrice - downPayment);
  const tenureMonths = loanTermYears * 12;
  const emiResult = calculateEMI(principal, annualRate, tenureMonths);

  const monthlyTax = annualPropertyTax / 12;
  const monthlyInsurance = annualHomeInsurance / 12;
  const totalMonthly = emiResult.monthlyEmi + monthlyTax + monthlyInsurance;

  return {
    monthlyPayment: Math.round(totalMonthly),
    principalAndInterest: emiResult.monthlyEmi,
    totalPayment: Math.round(totalMonthly * tenureMonths),
    totalInterest: emiResult.totalInterest
  };
}

/**
 * Calculates Salary deductions & net take-home
 */
export function calculateSalary(grossAnnual: number, taxRatePct: number = 20, otherDeductionsAnnual: number = 0): {
  netAnnual: number;
  netMonthly: number;
  taxDeductions: number;
  otherDeductions: number;
} {
  const taxDeductions = (grossAnnual * taxRatePct) / 100;
  const netAnnual = Math.max(0, grossAnnual - taxDeductions - otherDeductionsAnnual);
  return {
    netAnnual: Math.round(netAnnual),
    netMonthly: Math.round(netAnnual / 12),
    taxDeductions: Math.round(taxDeductions),
    otherDeductions: Math.round(otherDeductionsAnnual)
  };
}

/**
 * Investment (SIP) Calculator
 */
export function calculateInvestment(monthlyDeposit: number, annualReturnRate: number, years: number): {
  investedAmount: number;
  estReturns: number;
  totalValue: number;
} {
  const i = annualReturnRate / 12 / 100;
  const n = years * 12;
  const totalValue = i > 0 ? monthlyDeposit * ((Math.pow(1 + i, n) - 1) / i) * (1 + i) : monthlyDeposit * n;
  const investedAmount = monthlyDeposit * n;
  return {
    investedAmount: Math.round(investedAmount),
    estReturns: Math.round(totalValue - investedAmount),
    totalValue: Math.round(totalValue)
  };
}

/**
 * SIP Calculator — same annuity-due math as investment, exposed under its own name
 */
export function calculateSIP(monthlyDeposit: number, annualReturnRate: number, years: number) {
  return calculateInvestment(monthlyDeposit, annualReturnRate, years);
}

/**
 * Fixed Deposit Calculator
 * Formula: A = P × (1 + r/n)^(n × t)
 */
export function calculateFD(principal: number, annualRate: number, years: number, compoundsPerYear: number = 4): {
  maturityValue: number;
  interestEarned: number;
} {
  if (principal <= 0 || years <= 0) return { maturityValue: 0, interestEarned: 0 };
  const r = annualRate / 100;
  const n = compoundsPerYear;
  const maturityValue = principal * Math.pow(1 + r / n, n * years);
  return {
    maturityValue: Math.round(maturityValue),
    interestEarned: Math.round(maturityValue - principal)
  };
}

/**
 * Recurring Deposit Calculator
 * Each monthly deposit compounds monthly (annuity due).
 */
export function calculateRD(monthlyDeposit: number, annualRate: number, years: number): {
  totalDeposited: number;
  interestEarned: number;
  maturityValue: number;
} {
  if (monthlyDeposit <= 0 || years <= 0) return { totalDeposited: 0, interestEarned: 0, maturityValue: 0 };
  const i = annualRate / 12 / 100;
  const n = years * 12;
  const maturityValue = i > 0 ? monthlyDeposit * ((Math.pow(1 + i, n) - 1) / i) * (1 + i) : monthlyDeposit * n;
  const totalDeposited = monthlyDeposit * n;
  return {
    totalDeposited: Math.round(totalDeposited),
    interestEarned: Math.round(maturityValue - totalDeposited),
    maturityValue: Math.round(maturityValue)
  };
}

/**
 * Income Tax (India) — FY 2024-25 & FY 2025-26, Old and New regimes
 */
interface TaxSlab { to: number | null; rate: number }

interface IncomeTaxConfig {
  slabs: TaxSlab[];
  standardDeduction: number;
  rebateLimit: number | null;
  cessRate: number;
}

const TAX_CONFIGS: Record<string, IncomeTaxConfig> = {
  'fy-2025-26-new': {
    slabs: [
      { to: 400000, rate: 0 }, { to: 800000, rate: 5 }, { to: 1200000, rate: 10 },
      { to: 1600000, rate: 15 }, { to: 2000000, rate: 20 }, { to: 2400000, rate: 25 }, { to: null, rate: 30 }
    ],
    standardDeduction: 75000, rebateLimit: 1200000, cessRate: 4
  },
  'fy-2024-25-new': {
    slabs: [
      { to: 300000, rate: 0 }, { to: 600000, rate: 5 }, { to: 900000, rate: 10 },
      { to: 1200000, rate: 15 }, { to: 1500000, rate: 20 }, { to: null, rate: 30 }
    ],
    standardDeduction: 75000, rebateLimit: 700000, cessRate: 4
  },
  'fy-2025-26-old-below-60': {
    slabs: [
      { to: 250000, rate: 0 }, { to: 500000, rate: 5 }, { to: 1000000, rate: 20 }, { to: null, rate: 30 }
    ],
    standardDeduction: 50000, rebateLimit: 500000, cessRate: 4
  },
  'fy-2025-26-old-60-80': {
    slabs: [
      { to: 300000, rate: 0 }, { to: 500000, rate: 5 }, { to: 1000000, rate: 20 }, { to: null, rate: 30 }
    ],
    standardDeduction: 50000, rebateLimit: 500000, cessRate: 4
  },
  'fy-2025-26-old-80-plus': {
    slabs: [
      { to: 500000, rate: 0 }, { to: 1000000, rate: 20 }, { to: null, rate: 30 }
    ],
    standardDeduction: 50000, rebateLimit: 500000, cessRate: 4
  },
  'fy-2024-25-old-below-60': {
    slabs: [
      { to: 250000, rate: 0 }, { to: 500000, rate: 5 }, { to: 1000000, rate: 20 }, { to: null, rate: 30 }
    ],
    standardDeduction: 50000, rebateLimit: 500000, cessRate: 4
  },
  'fy-2024-25-old-60-80': {
    slabs: [
      { to: 300000, rate: 0 }, { to: 500000, rate: 5 }, { to: 1000000, rate: 20 }, { to: null, rate: 30 }
    ],
    standardDeduction: 50000, rebateLimit: 500000, cessRate: 4
  },
  'fy-2024-25-old-80-plus': {
    slabs: [
      { to: 500000, rate: 0 }, { to: 1000000, rate: 20 }, { to: null, rate: 30 }
    ],
    standardDeduction: 50000, rebateLimit: 500000, cessRate: 4
  }
};

export interface IncomeTaxResult {
  taxableIncome: number;
  taxBeforeCess: number;
  cess: number;
  totalTax: number;
  effectiveRate: number;
}

export function calculateIncomeTax(
  annualIncome: number,
  financialYear: 'fy-2025-26' | 'fy-2024-25',
  regime: 'new' | 'old',
  ageCategory: 'below-60' | '60-80' | '80-plus',
  deductions: number = 0
): IncomeTaxResult {
  const key = regime === 'new'
    ? `${financialYear}-new`
    : `${financialYear}-old-${ageCategory}` as keyof typeof TAX_CONFIGS;

  const config = TAX_CONFIGS[key] ?? TAX_CONFIGS['fy-2025-26-new'];
  const income = Math.max(0, annualIncome);
  const applicableDeductions = regime === 'old' ? Math.max(0, deductions) : 0;
  const taxableIncome = Math.max(0, income - config.standardDeduction - applicableDeductions);

  let tax = 0;
  let prev = 0;
  for (const slab of config.slabs) {
    const upper = slab.to ?? Infinity;
    if (taxableIncome <= prev) break;
    tax += Math.max(0, Math.min(taxableIncome, upper) - prev) * (slab.rate / 100);
    prev = upper;
  }

  const taxAfterRebate = config.rebateLimit !== null && income <= config.rebateLimit ? 0 : tax;
  const cess = taxAfterRebate * (config.cessRate / 100);
  const totalTax = taxAfterRebate + cess;
  const effectiveRate = income > 0 ? (totalTax / income) * 100 : 0;

  return {
    taxableIncome,
    taxBeforeCess: taxAfterRebate,
    cess,
    totalTax,
    effectiveRate
  };
}

// ============================================================================
// Social Security & Retirement: EPF, PF, PPF, NPS, Gratuity
// ============================================================================

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

/** Future value of a monthly contribution series (annuity due, monthly compounding). */
function fvMonthlyContributions(monthly: number, annualRatePct: number, years: number): number {
  const n = Math.max(0, Math.round(years * 12));
  if (n === 0 || monthly <= 0) return 0;
  const i = annualRatePct / 1200;
  if (i === 0) return monthly * n;
  return monthly * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
}

/** Future value of a lump sum compounding monthly. */
function fvLumpSumMonthly(principal: number, annualRatePct: number, years: number): number {
  const n = Math.max(0, Math.round(years * 12));
  const p = Math.max(0, principal);
  if (n === 0) return p;
  const i = annualRatePct / 1200;
  if (i === 0) return p;
  return p * Math.pow(1 + i, n);
}

/** Future value of a lump sum compounding annually (PPF convention). */
function fvAnnualCompounding(principal: number, annualRatePct: number, years: number): number {
  const n = Math.max(0, Math.round(years));
  const p = Math.max(0, principal);
  if (n === 0) return p;
  const r = annualRatePct / 100;
  if (r === 0) return p;
  return p * Math.pow(1 + r, n);
}

export interface EPFResult {
  monthlyBase: number;
  employeeMonthly: number;
  employerMonthly: number;
  totalMonthly: number;
  annualContribution: number;
  employeeTotal: number;
  employerTotal: number;
  totalContribution: number;
  futureValueBalance: number;
  futureValueContributions: number;
  retirementCorpus: number;
  totalInterest: number;
}

/**
 * Employees' Provident Fund (EPF) projection.
 * Contributions are 12% of basic + DA each from employee and employer by default.
 */
export function calculateEPF(
  monthlyBasic: number,
  dearnessAllowance: number,
  employeeContributionPct: number,
  employerContributionPct: number,
  currentBalance: number,
  annualInterestRate: number,
  remainingYears: number
): EPFResult {
  const monthlyBase = Math.max(0, monthlyBasic) + Math.max(0, dearnessAllowance);
  const empPct = clamp(employeeContributionPct, 0, 100);
  const erPct = clamp(employerContributionPct, 0, 100);
  const employeeMonthly = (monthlyBase * empPct) / 100;
  const employerMonthly = (monthlyBase * erPct) / 100;
  const totalMonthly = employeeMonthly + employerMonthly;
  const years = Math.max(0, remainingYears);
  const months = Math.round(years * 12);
  const employeeTotal = employeeMonthly * months;
  const employerTotal = employerMonthly * months;
  const totalContribution = employeeTotal + employerTotal;
  const futureValueBalance = fvLumpSumMonthly(currentBalance, annualInterestRate, years);
  const futureValueContributions = fvMonthlyContributions(totalMonthly, annualInterestRate, years);
  const retirementCorpus = futureValueBalance + futureValueContributions;
  const totalInterest = Math.max(0, retirementCorpus - Math.max(0, currentBalance) - totalContribution);

  return {
    monthlyBase,
    employeeMonthly,
    employerMonthly,
    totalMonthly,
    annualContribution: totalMonthly * 12,
    employeeTotal,
    employerTotal,
    totalContribution,
    futureValueBalance,
    futureValueContributions,
    retirementCorpus,
    totalInterest
  };
}

export interface PFResult {
  monthlySalary: number;
  employeeMonthly: number;
  employerMonthly: number;
  totalMonthly: number;
  totalContribution: number;
  futureValueBalance: number;
  futureValueContributions: number;
  totalAccumulated: number;
  totalInterest: number;
}

/**
 * General / Recognised Provident Fund projection.
 * Uses the same accumulation maths as EPF but with fully configurable
 * salary base, contribution percentages and interest rate.
 */
export function calculatePF(
  monthlySalary: number,
  employeeContributionPct: number,
  employerContributionPct: number,
  existingBalance: number,
  interestRate: number,
  durationYears: number
): PFResult {
  const monthlySalarySafe = Math.max(0, monthlySalary);
  const empPct = clamp(employeeContributionPct, 0, 100);
  const erPct = clamp(employerContributionPct, 0, 100);
  const employeeMonthly = (monthlySalarySafe * empPct) / 100;
  const employerMonthly = (monthlySalarySafe * erPct) / 100;
  const totalMonthly = employeeMonthly + employerMonthly;
  const years = Math.max(0, durationYears);
  const months = Math.round(years * 12);
  const totalContribution = totalMonthly * months;
  const futureValueBalance = fvLumpSumMonthly(existingBalance, interestRate, years);
  const futureValueContributions = fvMonthlyContributions(totalMonthly, interestRate, years);
  const totalAccumulated = futureValueBalance + futureValueContributions;
  const totalInterest = Math.max(0, totalAccumulated - Math.max(0, existingBalance) - totalContribution);

  return {
    monthlySalary: monthlySalarySafe,
    employeeMonthly,
    employerMonthly,
    totalMonthly,
    totalContribution,
    futureValueBalance,
    futureValueContributions,
    totalAccumulated,
    totalInterest
  };
}

export const GRATUITY_STATUTORY_CAP = 2000000;

export interface GratuityResult {
  eligibleSalary: number;
  completedYears: number;
  eligible: boolean;
  perDayWage: number;
  fifteenDaysWage: number;
  gratuityAmount: number;
  statutoryCappedGratuity: number;
  exemptGratuity: number;
  taxableGratuity: number;
}

/**
 * Payment of Gratuity Act, 1972 (India).
 * Gratuity = (Basic + DA) × 15/26 × completed years of service.
 * Payable only after 5 completed years of continuous service (except death/disablement).
 */
export function calculateGratuity(
  lastBasic: number,
  dearnessAllowance: number,
  yearsOfService: number
): GratuityResult {
  const eligibleSalary = Math.max(0, lastBasic) + Math.max(0, dearnessAllowance);
  const completedYears = Math.max(0, Math.floor(yearsOfService));
  const eligible = completedYears >= 5;
  const perDayWage = eligibleSalary / 26;
  const fifteenDaysWage = (eligibleSalary * 15) / 26;
  const gratuityAmount = eligible ? fifteenDaysWage * completedYears : 0;
  const statutoryCappedGratuity = Math.min(gratuityAmount, GRATUITY_STATUTORY_CAP);
  // Exemption for non-government employees = least of actual, ₹20,00,000 and 15 days' wage × years.
  const exemptGratuity = Math.min(statutoryCappedGratuity, GRATUITY_STATUTORY_CAP);
  const taxableGratuity = Math.max(0, statutoryCappedGratuity - exemptGratuity);

  return {
    eligibleSalary,
    completedYears,
    eligible,
    perDayWage,
    fifteenDaysWage,
    gratuityAmount,
    statutoryCappedGratuity,
    exemptGratuity,
    taxableGratuity
  };
}

export interface PPFResult {
  annualInvestment: number;
  years: number;
  totalInvestment: number;
  maturityAmount: number;
  interestEarned: number;
}

/**
 * Public Provident Fund (PPF) maturity.
 * Annual compounding; each annual subscription is treated as invested at the
 * start of the financial year (annuity due). PPF interest is credited annually.
 */
export function calculatePPF(
  annualInvestment: number,
  years: number,
  annualRate: number
): PPFResult {
  const p = Math.max(0, annualInvestment);
  const n = Math.max(0, Math.round(years));
  const r = Math.max(0, annualRate) / 100;
  const maturityAmount = r > 0 ? p * ((Math.pow(1 + r, n) - 1) / r) * (1 + r) : p * n;
  const totalInvestment = p * n;

  return {
    annualInvestment: p,
    years: n,
    totalInvestment,
    maturityAmount,
    interestEarned: Math.max(0, maturityAmount - totalInvestment)
  };
}

export interface NPSResult {
  yearsToRetirement: number;
  totalContribution: number;
  estimatedCorpus: number;
  estimatedInterest: number;
  annuityAllocationPct: number;
  annuityAmount: number;
  lumpSumAmount: number;
  monthlyPension: number;
  annuityRate: number;
  annuityYears: number;
}

/**
 * National Pension System (NPS) projection.
 * Corpus accumulates from monthly contributions at the expected return.
 * At retirement a portion is annuitised; the remainder is taken as a lump sum.
 */
export function calculateNPS(
  monthlyContribution: number,
  currentAge: number,
  retirementAge: number,
  expectedReturn: number,
  annuityAllocationPct: number,
  annuityRate: number,
  annuityYears: number = 25
): NPSResult {
  const years = Math.max(0, retirementAge - currentAge);
  const monthly = Math.max(0, monthlyContribution);
  const months = Math.round(years * 12);
  const totalContribution = monthly * months;
  const estimatedCorpus = fvMonthlyContributions(monthly, expectedReturn, years);
  const estimatedInterest = Math.max(0, estimatedCorpus - totalContribution);
  const annuityPct = clamp(annuityAllocationPct, 0, 100);
  const annuityAmount = (estimatedCorpus * annuityPct) / 100;
  const lumpSumAmount = Math.max(0, estimatedCorpus - annuityAmount);

  const aYears = Math.max(1, annuityYears);
  const n = aYears * 12;
  const r = Math.max(0, annuityRate) / 1200;
  const monthlyPension = r > 0
    ? (annuityAmount * r) / (1 - Math.pow(1 + r, -n))
    : annuityAmount / n;

  return {
    yearsToRetirement: years,
    totalContribution,
    estimatedCorpus,
    estimatedInterest,
    annuityAllocationPct: annuityPct,
    annuityAmount,
    lumpSumAmount,
    monthlyPension,
    annuityRate,
    annuityYears: aYears
  };
}

// ============================================================================
// Precious Metals: Gold & Silver pricing, gold rate conversion, gold loan
// ============================================================================

export interface PreciousMetalResult {
  weightGrams: number;
  purityLabel: string;
  purityFactor: number;
  ratePerGram: number;
  metalValue: number;
  makingCharges: number;
  wastageCharges: number;
  taxableValue: number;
  gst: number;
  finalPrice: number;
}

/** Gold jewellery price: purity-adjusted metal value + making + wastage + GST. */
export function calculateGoldJewellery(
  weightGrams: number,
  purityKarat: number,
  ratePerGram24k: number,
  makingChargesPct: number,
  wastagePct: number,
  gstPct: number
): PreciousMetalResult {
  const weight = Math.max(0, weightGrams);
  const purity = clamp(purityKarat, 0, 24);
  const purityFactor = purity / 24;
  const ratePerGram = Math.max(0, ratePerGram24k) * purityFactor;
  const metalValue = weight * ratePerGram;
  const makingCharges = (metalValue * clamp(makingChargesPct, 0, 100)) / 100;
  const wastageCharges = (metalValue * clamp(wastagePct, 0, 100)) / 100;
  const taxableValue = metalValue + makingCharges + wastageCharges;
  const gst = (taxableValue * clamp(gstPct, 0, 100)) / 100;

  return {
    weightGrams: weight,
    purityLabel: `${purity}K`,
    purityFactor,
    ratePerGram,
    metalValue,
    makingCharges,
    wastageCharges,
    taxableValue,
    gst,
    finalPrice: taxableValue + gst
  };
}

/** Silver jewellery price: purity-adjusted metal value + making charges + GST. */
export function calculateSilverJewellery(
  weightGrams: number,
  purity: number,
  ratePerGramFine: number,
  makingChargesPct: number,
  gstPct: number
): PreciousMetalResult {
  const weight = Math.max(0, weightGrams);
  const purityFactor = clamp(purity, 0, 999) / 999;
  const ratePerGram = Math.max(0, ratePerGramFine) * purityFactor;
  const metalValue = weight * ratePerGram;
  const makingCharges = (metalValue * clamp(makingChargesPct, 0, 100)) / 100;
  const taxableValue = metalValue + makingCharges;
  const gst = (taxableValue * clamp(gstPct, 0, 100)) / 100;

  return {
    weightGrams: weight,
    purityLabel: `${purity} fine`,
    purityFactor,
    ratePerGram,
    metalValue,
    makingCharges,
    wastageCharges: 0,
    taxableValue,
    gst,
    finalPrice: taxableValue + gst
  };
}

export interface GoldLoanResult {
  purityLabel: string;
  ratePerGram: number;
  goldValue: number;
  ltvPct: number;
  eligibleLoanAmount: number;
  monthlyEmi: number;
  totalInterest: number;
  totalRepayment: number;
}

/** Gold loan: eligible amount from LTV, then standard reducing-balance EMI. */
export function calculateGoldLoan(
  weightGrams: number,
  purityKarat: number,
  ratePerGram24k: number,
  ltvPct: number,
  annualInterestRate: number,
  tenureMonths: number
): GoldLoanResult {
  const purity = clamp(purityKarat, 0, 24);
  const purityFactor = purity / 24;
  const ratePerGram = Math.max(0, ratePerGram24k) * purityFactor;
  const goldValue = Math.max(0, weightGrams) * ratePerGram;
  const ltv = clamp(ltvPct, 0, 100);
  const eligibleLoanAmount = (goldValue * ltv) / 100;
  const months = Math.max(0, Math.round(tenureMonths));
  const emi = calculateEMI(eligibleLoanAmount, annualInterestRate, months);

  return {
    purityLabel: `${purity}K`,
    ratePerGram,
    goldValue,
    ltvPct: ltv,
    eligibleLoanAmount,
    monthlyEmi: emi.monthlyEmi,
    totalInterest: emi.totalInterest,
    totalRepayment: emi.totalPayment
  };
}

export interface GoldRateResult {
  baseRate24k: number;
  rate24k: number;
  rate22k: number;
  rate18k: number;
  rate14k: number;
  selectedPurity: number;
  selectedRatePerGram: number;
  weightGrams: number;
  totalValue: number;
  sovereign8g22k: number;
}

/** Convert a 24K base rate into 22K / 18K / 14K rates and a total value. */
export function calculateGoldRate(
  baseRate24k: number,
  purityKarat: number,
  weightGrams: number
): GoldRateResult {
  const base = Math.max(0, baseRate24k);
  const purity = clamp(purityKarat, 0, 24);
  const rateFor = (k: number) => (base * k) / 24;
  const weight = Math.max(0, weightGrams);

  return {
    baseRate24k: base,
    rate24k: rateFor(24),
    rate22k: rateFor(22),
    rate18k: rateFor(18),
    rate14k: rateFor(14),
    selectedPurity: purity,
    selectedRatePerGram: rateFor(purity),
    weightGrams: weight,
    totalValue: weight * rateFor(purity),
    sovereign8g22k: rateFor(22) * 8
  };
}

/** Annual compounding helper retained for callers that need a lump-sum projection. */
export { fvAnnualCompounding };

// ============================================================================
// Currency Converter (fixed indicative rates; no live market feed)
// ============================================================================

export interface CurrencyRateResult {
  baseRateUsd: number;
  convertedAmount: number;
  fromRate: number;
  toRate: number;
  fromCurrency: string;
  toCurrency: string;
}

/* Indicative exchange rates relative to 1 USD. Calci4U does not fetch live rates;
   enter the rate you have and the calculator applies it exactly. */
const CURRENCY_RATES_USD: Record<string, number> = {
  USD: 1,
  INR: 83.50,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 149.00,
  AED: 3.67,
  SGD: 1.34,
  CAD: 1.36,
  AUD: 1.51,
  CHF: 0.88,
  CNY: 7.23
};

export function calculateCurrencyConvert(
  amount: number,
  fromCurrency: string,
  toCurrency: string
): CurrencyRateResult {
  const from = String(fromCurrency).toUpperCase();
  const to = String(toCurrency).toUpperCase();
  const fromRate = CURRENCY_RATES_USD[from] ?? 1;
  const toRate = CURRENCY_RATES_USD[to] ?? 1;
  const value = Math.max(0, amount);
  const converted = value * (toRate / fromRate);

  return {
    baseRateUsd: 1,
    convertedAmount: Number(converted.toFixed(4)),
    fromRate,
    toRate,
    fromCurrency: from,
    toCurrency: to
  };
}

// ============================================================================
// CAGR Calculator (Compound Annual Growth Rate)
// ============================================================================

export interface CAGRResult {
  beginningValue: number;
  endingValue: number;
  years: number;
  cagrPercent: number;
  totalGrowthPercent: number;
}

export function calculateCAGR(
  beginningValue: number,
  endingValue: number,
  years: number
): CAGRResult {
  const begin = Math.max(0, beginningValue);
  const end = Math.max(0, endingValue);
  const y = Math.max(0.01, years);
  let cagr = 0;
  let totalGrowth = 0;
  if (begin > 0 && end > 0) {
    cagr = Number(((Math.pow(end / begin, 1 / y) - 1) * 100).toFixed(4));
    totalGrowth = Number(((end - begin) / begin) * 100);
  }
  return { beginningValue: begin, endingValue: end, years: y, cagrPercent: cagr, totalGrowthPercent: totalGrowth };
}

// ============================================================================
// Rule of 72 Calculator (doubling time)
// ============================================================================

export interface RuleOf72Result {
  annualReturnPercent: number;
  yearsToDouble: number;
  exactYearsToDouble: number;
}

export function calculateRuleOf72(annualReturnPercent: number): RuleOf72Result {
  const rate = Math.max(0.01, annualReturnPercent);
  const rule72 = Number((72 / rate).toFixed(2));
  const exact = rate > 0 ? Number((Math.log(2) / Math.log(1 + rate / 100)).toFixed(4)) : 0;
  return { annualReturnPercent: rate, yearsToDouble: rule72, exactYearsToDouble: exact };
}

// ============================================================================
// Home Affordability Calculator
// ============================================================================

export interface HomeAffordabilityResult {
  monthlyIncome: number;
  monthlyDebt: number;
  downPayment: number;
  annualInterestRate: number;
  loanTermYears: number;
  maxHousingPayment: number;
  maxAffordableLoan: number;
  maxHomePrice: number;
}

export function calculateHomeAffordability(
  monthlyIncome: number,
  monthlyDebt: number,
  downPayment: number,
  annualInterestRate: number,
  loanTermYears: number
): HomeAffordabilityResult {
  const income = Math.max(0, monthlyIncome);
  const debt = Math.max(0, monthlyDebt);
  const down = Math.max(0, downPayment);
  const rate = Math.max(0, annualInterestRate);
  const years = Math.max(1, loanTermYears);

  // Front-end ratio: max 28% of gross income for housing; back-end: max 36% total debt incl. housing
  const frontEndLimit = income * 0.28;
  const backEndLimit = Math.max(0, income * 0.36 - debt);
  const maxHousingPayment = Math.min(frontEndLimit, backEndLimit);

  const months = years * 12;
  const monthlyRate = rate / 12 / 100;
  let maxAffordableLoan = 0;
  if (monthlyRate > 0 && maxHousingPayment > 0) {
    const factor = Math.pow(1 + monthlyRate, months);
    maxAffordableLoan = (maxHousingPayment * (factor - 1)) / (monthlyRate * factor);
  } else if (maxHousingPayment > 0) {
    maxAffordableLoan = maxHousingPayment * months;
  }

  return {
    monthlyIncome: income,
    monthlyDebt: debt,
    downPayment: down,
    annualInterestRate: rate,
    loanTermYears: years,
    maxHousingPayment: Number(maxHousingPayment.toFixed(2)),
    maxAffordableLoan: Number(maxAffordableLoan.toFixed(2)),
    maxHomePrice: Number((maxAffordableLoan + down).toFixed(2))
  };
}

// ============================================================================
// Credit Card Payoff Calculator
// ============================================================================

export interface CreditCardPayoffResult {
  balance: number;
  annualInterestRate: number;
  monthlyPayment: number;
  monthsToPayoff: number;
  totalInterest: number;
  totalPaid: number;
}

export function calculateCreditCardPayoff(
  balance: number,
  annualInterestRate: number,
  monthlyPayment: number
): CreditCardPayoffResult {
  const bal = Math.max(0, balance);
  const rate = Math.max(0, annualInterestRate);
  const payment = Math.max(0, monthlyPayment);
  const monthlyRate = rate / 12 / 100;
  let months = 0;
  let totalInterest = 0;
  let totalPaid = 0;

  if (bal > 0 && payment > 0) {
    const interestFirstMonth = bal * monthlyRate;
    if (payment <= interestFirstMonth) {
      months = 0; // payment never covers interest
    } else {
      // n = -log(1 - r*B/P) / log(1 + r)
      months = Math.ceil(-Math.log(1 - (monthlyRate * bal) / payment) / Math.log(1 + monthlyRate));
    }
    // Simulate to get exact interest and total paid
    let remaining = bal;
    let m = 0;
    while (remaining > 0 && m < 1200) {
      const interest = remaining * monthlyRate;
      const principalPart = Math.min(payment - interest, remaining);
      remaining = Math.max(0, remaining - principalPart);
      totalInterest += interest;
      totalPaid += principalPart + interest;
      m++;
      if (remaining === 0) break;
    }
    months = m;
    totalPaid = Number(totalPaid.toFixed(2));
    totalInterest = Number(totalInterest.toFixed(2));
  }

  return {
    balance: bal,
    annualInterestRate: rate,
    monthlyPayment: payment,
    monthsToPayoff: months,
    totalInterest,
    totalPaid
  };
}

