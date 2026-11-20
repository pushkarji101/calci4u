"use strict";

// src/utils/calculations/finance.ts
function calculateEMI(principal, annualInterestRate, tenureMonths) {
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
  const monthlyEmi = principal * monthlyRate * factor / (factor - 1);
  const totalPayment = monthlyEmi * tenureMonths;
  const totalInterest = totalPayment - principal;
  return {
    monthlyEmi: Math.round(monthlyEmi),
    totalInterest: Math.round(totalInterest),
    totalPayment: Math.round(totalPayment),
    principal
  };
}
function calculateCompoundInterest(principal, annualRate, years, compoundsPerYear = 1) {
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
function calculateSimpleInterest(principal, annualRate, years) {
  const totalInterest = principal * annualRate * years / 100;
  return {
    totalInterest: Math.round(totalInterest),
    totalAmount: Math.round(principal + totalInterest)
  };
}
function calculateMortgage(homePrice, downPayment, annualRate, loanTermYears, annualPropertyTax = 0, annualHomeInsurance = 0) {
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
function calculateSalary(grossAnnual, taxRatePct = 20, otherDeductionsAnnual = 0) {
  const taxDeductions = grossAnnual * taxRatePct / 100;
  const netAnnual = Math.max(0, grossAnnual - taxDeductions - otherDeductionsAnnual);
  return {
    netAnnual: Math.round(netAnnual),
    netMonthly: Math.round(netAnnual / 12),
    taxDeductions: Math.round(taxDeductions),
    otherDeductions: Math.round(otherDeductionsAnnual)
  };
}
function calculateInvestment(monthlyDeposit, annualReturnRate, years) {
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
function calculateSIP(monthlyDeposit, annualReturnRate, years) {
  return calculateInvestment(monthlyDeposit, annualReturnRate, years);
}
function calculateFD(principal, annualRate, years, compoundsPerYear = 4) {
  if (principal <= 0 || years <= 0) return { maturityValue: 0, interestEarned: 0 };
  const r = annualRate / 100;
  const n = compoundsPerYear;
  const maturityValue = principal * Math.pow(1 + r / n, n * years);
  return {
    maturityValue: Math.round(maturityValue),
    interestEarned: Math.round(maturityValue - principal)
  };
}
function calculateRD(monthlyDeposit, annualRate, years) {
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
var TAX_CONFIGS = {
  "fy-2025-26-new": {
    slabs: [
      { to: 4e5, rate: 0 },
      { to: 8e5, rate: 5 },
      { to: 12e5, rate: 10 },
      { to: 16e5, rate: 15 },
      { to: 2e6, rate: 20 },
      { to: 24e5, rate: 25 },
      { to: null, rate: 30 }
    ],
    standardDeduction: 75e3,
    rebateLimit: 12e5,
    cessRate: 4
  },
  "fy-2024-25-new": {
    slabs: [
      { to: 3e5, rate: 0 },
      { to: 6e5, rate: 5 },
      { to: 9e5, rate: 10 },
      { to: 12e5, rate: 15 },
      { to: 15e5, rate: 20 },
      { to: null, rate: 30 }
    ],
    standardDeduction: 75e3,
    rebateLimit: 7e5,
    cessRate: 4
  },
  "fy-2025-26-old-below-60": {
    slabs: [
      { to: 25e4, rate: 0 },
      { to: 5e5, rate: 5 },
      { to: 1e6, rate: 20 },
      { to: null, rate: 30 }
    ],
    standardDeduction: 5e4,
    rebateLimit: 5e5,
    cessRate: 4
  },
  "fy-2025-26-old-60-80": {
    slabs: [
      { to: 3e5, rate: 0 },
      { to: 5e5, rate: 5 },
      { to: 1e6, rate: 20 },
      { to: null, rate: 30 }
    ],
    standardDeduction: 5e4,
    rebateLimit: 5e5,
    cessRate: 4
  },
  "fy-2025-26-old-80-plus": {
    slabs: [
      { to: 5e5, rate: 0 },
      { to: 1e6, rate: 20 },
      { to: null, rate: 30 }
    ],
    standardDeduction: 5e4,
    rebateLimit: 5e5,
    cessRate: 4
  },
  "fy-2024-25-old-below-60": {
    slabs: [
      { to: 25e4, rate: 0 },
      { to: 5e5, rate: 5 },
      { to: 1e6, rate: 20 },
      { to: null, rate: 30 }
    ],
    standardDeduction: 5e4,
    rebateLimit: 5e5,
    cessRate: 4
  },
  "fy-2024-25-old-60-80": {
    slabs: [
      { to: 3e5, rate: 0 },
      { to: 5e5, rate: 5 },
      { to: 1e6, rate: 20 },
      { to: null, rate: 30 }
    ],
    standardDeduction: 5e4,
    rebateLimit: 5e5,
    cessRate: 4
  },
  "fy-2024-25-old-80-plus": {
    slabs: [
      { to: 5e5, rate: 0 },
      { to: 1e6, rate: 20 },
      { to: null, rate: 30 }
    ],
    standardDeduction: 5e4,
    rebateLimit: 5e5,
    cessRate: 4
  }
};
function calculateIncomeTax(annualIncome, financialYear, regime, ageCategory, deductions = 0) {
  const key = regime === "new" ? `${financialYear}-new` : `${financialYear}-old-${ageCategory}`;
  const config = TAX_CONFIGS[key] ?? TAX_CONFIGS["fy-2025-26-new"];
  const income = Math.max(0, annualIncome);
  const applicableDeductions = regime === "old" ? Math.max(0, deductions) : 0;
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
  const effectiveRate = income > 0 ? totalTax / income * 100 : 0;
  return {
    taxableIncome,
    taxBeforeCess: taxAfterRebate,
    cess,
    totalTax,
    effectiveRate
  };
}
function clamp(value, min, max) {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}
function fvMonthlyContributions(monthly, annualRatePct, years) {
  const n = Math.max(0, Math.round(years * 12));
  if (n === 0 || monthly <= 0) return 0;
  const i = annualRatePct / 1200;
  if (i === 0) return monthly * n;
  return monthly * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
}
function fvLumpSumMonthly(principal, annualRatePct, years) {
  const n = Math.max(0, Math.round(years * 12));
  const p = Math.max(0, principal);
  if (n === 0) return p;
  const i = annualRatePct / 1200;
  if (i === 0) return p;
  return p * Math.pow(1 + i, n);
}
function calculateEPF(monthlyBasic, dearnessAllowance, employeeContributionPct, employerContributionPct, currentBalance, annualInterestRate, remainingYears) {
  const monthlyBase = Math.max(0, monthlyBasic) + Math.max(0, dearnessAllowance);
  const empPct = clamp(employeeContributionPct, 0, 100);
  const erPct = clamp(employerContributionPct, 0, 100);
  const employeeMonthly = monthlyBase * empPct / 100;
  const employerMonthly = monthlyBase * erPct / 100;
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
function calculatePF(monthlySalary, employeeContributionPct, employerContributionPct, existingBalance, interestRate, durationYears) {
  const monthlySalarySafe = Math.max(0, monthlySalary);
  const empPct = clamp(employeeContributionPct, 0, 100);
  const erPct = clamp(employerContributionPct, 0, 100);
  const employeeMonthly = monthlySalarySafe * empPct / 100;
  const employerMonthly = monthlySalarySafe * erPct / 100;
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
var GRATUITY_STATUTORY_CAP = 2e6;
function calculateGratuity(lastBasic, dearnessAllowance, yearsOfService) {
  const eligibleSalary = Math.max(0, lastBasic) + Math.max(0, dearnessAllowance);
  const completedYears = Math.max(0, Math.floor(yearsOfService));
  const eligible = completedYears >= 5;
  const perDayWage = eligibleSalary / 26;
  const fifteenDaysWage = eligibleSalary * 15 / 26;
  const gratuityAmount = eligible ? fifteenDaysWage * completedYears : 0;
  const statutoryCappedGratuity = Math.min(gratuityAmount, GRATUITY_STATUTORY_CAP);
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
function calculatePPF(annualInvestment, years, annualRate) {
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
function calculateNPS(monthlyContribution, currentAge, retirementAge, expectedReturn, annuityAllocationPct, annuityRate, annuityYears = 25) {
  const years = Math.max(0, retirementAge - currentAge);
  const monthly = Math.max(0, monthlyContribution);
  const months = Math.round(years * 12);
  const totalContribution = monthly * months;
  const estimatedCorpus = fvMonthlyContributions(monthly, expectedReturn, years);
  const estimatedInterest = Math.max(0, estimatedCorpus - totalContribution);
  const annuityPct = clamp(annuityAllocationPct, 0, 100);
  const annuityAmount = estimatedCorpus * annuityPct / 100;
  const lumpSumAmount = Math.max(0, estimatedCorpus - annuityAmount);
  const aYears = Math.max(1, annuityYears);
  const n = aYears * 12;
  const r = Math.max(0, annuityRate) / 1200;
  const monthlyPension = r > 0 ? annuityAmount * r / (1 - Math.pow(1 + r, -n)) : annuityAmount / n;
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
function calculateGoldJewellery(weightGrams, purityKarat, ratePerGram24k, makingChargesPct, wastagePct, gstPct) {
  const weight = Math.max(0, weightGrams);
  const purity = clamp(purityKarat, 0, 24);
  const purityFactor = purity / 24;
  const ratePerGram = Math.max(0, ratePerGram24k) * purityFactor;
  const metalValue = weight * ratePerGram;
  const makingCharges = metalValue * clamp(makingChargesPct, 0, 100) / 100;
  const wastageCharges = metalValue * clamp(wastagePct, 0, 100) / 100;
  const taxableValue = metalValue + makingCharges + wastageCharges;
  const gst = taxableValue * clamp(gstPct, 0, 100) / 100;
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
function calculateSilverJewellery(weightGrams, purity, ratePerGramFine, makingChargesPct, gstPct) {
  const weight = Math.max(0, weightGrams);
  const purityFactor = clamp(purity, 0, 999) / 999;
  const ratePerGram = Math.max(0, ratePerGramFine) * purityFactor;
  const metalValue = weight * ratePerGram;
  const makingCharges = metalValue * clamp(makingChargesPct, 0, 100) / 100;
  const taxableValue = metalValue + makingCharges;
  const gst = taxableValue * clamp(gstPct, 0, 100) / 100;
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
function calculateGoldLoan(weightGrams, purityKarat, ratePerGram24k, ltvPct, annualInterestRate, tenureMonths) {
  const purity = clamp(purityKarat, 0, 24);
  const purityFactor = purity / 24;
  const ratePerGram = Math.max(0, ratePerGram24k) * purityFactor;
  const goldValue = Math.max(0, weightGrams) * ratePerGram;
  const ltv = clamp(ltvPct, 0, 100);
  const eligibleLoanAmount = goldValue * ltv / 100;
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
function calculateGoldRate(baseRate24k, purityKarat, weightGrams) {
  const base = Math.max(0, baseRate24k);
  const purity = clamp(purityKarat, 0, 24);
  const rateFor = (k) => base * k / 24;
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

// src/utils/bmi.ts
var BMI_CATEGORIES = [
  {
    id: "underweight",
    label: "Underweight",
    tagline: "Below Healthy Range",
    rangeLabel: "< 18.5",
    min: 0,
    max: 18.5,
    color: "#0078d4",
    textColor: "#0067b8",
    bgColor: "#eff6fc",
    borderColor: "#0078d440",
    advice: "Your BMI is below the healthy range. A nutrient-rich diet and regular strength-building activity can help you reach a healthier weight."
  },
  {
    id: "normal",
    label: "Normal Weight",
    tagline: "Healthy Range",
    rangeLabel: "18.5 \u2013 24.9",
    min: 18.5,
    max: 25,
    color: "#107c41",
    textColor: "#107c41",
    bgColor: "#dff6dd",
    borderColor: "#107c4140",
    advice: "Your BMI is within the healthy range. Maintain it with balanced nutrition, regular physical activity, and adequate sleep."
  },
  {
    id: "overweight",
    label: "Overweight",
    tagline: "Above Healthy Range",
    rangeLabel: "25 \u2013 29.9",
    min: 25,
    max: 30,
    color: "#d97706",
    textColor: "#b45309",
    bgColor: "#fffbeb",
    borderColor: "#d9770640",
    advice: "Your BMI is above the healthy range. Small, sustainable changes to daily activity and eating habits can move you toward the 18.5\u201324.9 range."
  },
  {
    id: "obesity",
    label: "Obesity",
    tagline: "High BMI",
    rangeLabel: "30 and above",
    min: 30,
    max: null,
    color: "#a80000",
    textColor: "#a80000",
    bgColor: "#fde7e9",
    borderColor: "#a8000040",
    advice: "Your BMI indicates obesity, which is associated with higher health risks. Consider speaking with a qualified healthcare professional for personalised guidance."
  }
];
function classifyBmi(bmi) {
  const rounded = Math.round(bmi * 10) / 10;
  for (const category of BMI_CATEGORIES) {
    if (rounded >= category.min && (category.max === null || rounded < category.max)) {
      return category;
    }
  }
  return BMI_CATEGORIES[BMI_CATEGORIES.length - 1];
}

// src/utils/calculations/health.ts
function calculateBMI(weightKg, heightCm) {
  if (weightKg <= 0 || heightCm <= 0) {
    return { bmi: 0, category: "Invalid Input", healthyWeightRange: "--", categoryColor: "#616161" };
  }
  const heightM = heightCm / 100;
  const rawBmi = weightKg / (heightM * heightM);
  const bmi = Number(rawBmi.toFixed(1));
  const category = classifyBmi(bmi);
  const minHealthy = Number((18.5 * heightM * heightM).toFixed(1));
  const maxHealthy = Number((24.9 * heightM * heightM).toFixed(1));
  return {
    bmi,
    category: category.label,
    healthyWeightRange: `${minHealthy} kg \u2013 ${maxHealthy} kg`,
    categoryColor: category.color
  };
}
function calculateBMR(weightKg, heightCm, ageYears, gender = "male") {
  if (weightKg <= 0 || heightCm <= 0 || ageYears <= 0) return 0;
  const s = gender === "male" ? 5 : -161;
  const bmr = 10 * weightKg + 6.25 * heightCm - 5 * ageYears + s;
  return Math.round(bmr);
}
function calculateTDEE(bmr, activityMultiplier = 1.2) {
  const maintenance = Math.round(bmr * activityMultiplier);
  return {
    maintenance,
    mildWeightLoss: Math.round(maintenance - 250),
    weightLoss: Math.round(maintenance - 500),
    mildWeightGain: Math.round(maintenance + 250)
  };
}
function calculateIdealWeight(heightCm, gender = "male") {
  const heightInches = heightCm / 2.54;
  const inchesOver5Ft = Math.max(0, heightInches - 60);
  let ibwKg = gender === "male" ? 50 + 2.3 * inchesOver5Ft : 45.5 + 2.3 * inchesOver5Ft;
  ibwKg = Math.max(30, Number(ibwKg.toFixed(1)));
  const ibwLbs = Number((ibwKg * 2.20462).toFixed(1));
  return { idealWeightKg: ibwKg, idealWeightLbs: ibwLbs };
}
function calculateWaterIntake(weightKg, exerciseMinutesPerDay = 30) {
  const baseMl = weightKg * 35;
  const exerciseMl = exerciseMinutesPerDay / 30 * 350;
  const totalMl = baseMl + exerciseMl;
  const liters = Number((totalMl / 1e3).toFixed(2));
  const glasses = Math.round(totalMl / 250);
  return { litersPerDay: liters, glassesPerDay: glasses };
}
function calculateMaintenanceCalories(weightKg, heightCm, ageYears, gender = "male", activityMultiplier = 1.375) {
  const bmr = calculateBMR(weightKg, heightCm, ageYears, gender);
  const tdee = calculateTDEE(bmr, activityMultiplier);
  return {
    bmr,
    maintenance: tdee.maintenance,
    mildWeightLoss: tdee.mildWeightLoss,
    weightLoss: tdee.weightLoss,
    mildWeightGain: tdee.mildWeightGain,
    weightGain: tdee.maintenance + 500,
    activityMultiplier
  };
}

// src/utils/calculations/age-date.ts
function calculateAge(birthDateStr, targetDateStr) {
  const birth = new Date(birthDateStr);
  const target = targetDateStr ? new Date(targetDateStr) : /* @__PURE__ */ new Date();
  if (isNaN(birth.getTime()) || isNaN(target.getTime()) || birth > target) {
    return {
      years: 0,
      months: 0,
      days: 0,
      totalDays: 0,
      totalWeeks: 0,
      totalHours: 0,
      daysUntilNextBirthday: 0
    };
  }
  let years = target.getFullYear() - birth.getFullYear();
  let months = target.getMonth() - birth.getMonth();
  let days = target.getDate() - birth.getDate();
  if (days < 0) {
    months--;
    const prevMonthLastDay = new Date(target.getFullYear(), target.getMonth(), 0).getDate();
    days += prevMonthLastDay;
  }
  if (months < 0) {
    years--;
    months += 12;
  }
  const diffMs = target.getTime() - birth.getTime();
  const totalDays = Math.floor(diffMs / (1e3 * 60 * 60 * 24));
  const totalWeeks = Math.floor(totalDays / 7);
  const totalHours = totalDays * 24;
  let nextBday = new Date(target.getFullYear(), birth.getMonth(), birth.getDate());
  if (nextBday < target) {
    nextBday = new Date(target.getFullYear() + 1, birth.getMonth(), birth.getDate());
  }
  const daysUntilNextBirthday = Math.ceil((nextBday.getTime() - target.getTime()) / (1e3 * 60 * 60 * 24));
  return {
    years,
    months,
    days,
    totalDays,
    totalWeeks,
    totalHours,
    daysUntilNextBirthday
  };
}
function calculateDaysBetweenDates(startDateStr, endDateStr) {
  const start = new Date(startDateStr);
  const end = new Date(endDateStr);
  const diffMs = Math.abs(end.getTime() - start.getTime());
  const totalDays = Math.round(diffMs / (1e3 * 60 * 60 * 24));
  const weeks = Math.floor(totalDays / 7);
  const remDays = totalDays % 7;
  return {
    totalDays,
    weeksAndDays: `${weeks} weeks and ${remDays} days`
  };
}
function calculateWorkingDays(startDateStr, endDateStr) {
  let start = new Date(startDateStr);
  let end = new Date(endDateStr);
  if (start > end) {
    const temp = start;
    start = end;
    end = temp;
  }
  let workingDays = 0;
  let weekendDays = 0;
  const cur = new Date(start);
  while (cur <= end) {
    const dayOfWeek = cur.getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      weekendDays++;
    } else {
      workingDays++;
    }
    cur.setDate(cur.getDate() + 1);
  }
  return {
    workingDays,
    weekendDays,
    totalDays: workingDays + weekendDays
  };
}
function calculateAgeDifference(dob1, dob2) {
  const d1 = new Date(dob1);
  const d2 = new Date(dob2);
  const today = /* @__PURE__ */ new Date();
  today.setHours(0, 0, 0, 0);
  if (isNaN(d1.getTime()) || isNaN(d2.getTime())) return null;
  if (d1 > today || d2 > today) return null;
  const older = d1 < d2 ? d1 : d2;
  const younger = d1 < d2 ? d2 : d1;
  const olderPerson = d1 < d2 ? "A" : "B";
  let years = younger.getFullYear() - older.getFullYear();
  let months = younger.getMonth() - older.getMonth();
  let days = younger.getDate() - older.getDate();
  if (days < 0) {
    months--;
    days += new Date(younger.getFullYear(), younger.getMonth(), 0).getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }
  const totalDays = Math.round(Math.abs(d2.getTime() - d1.getTime()) / 864e5);
  return {
    olderPerson,
    years,
    months,
    days,
    totalDays,
    totalWeeks: Math.floor(totalDays / 7)
  };
}
function startOfToday(todayStr) {
  const d = todayStr ? new Date(todayStr) : /* @__PURE__ */ new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}
function formatIsoDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
function diffCalendar(start, end) {
  if (end < start) return { years: 0, months: 0, days: 0 };
  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();
  if (days < 0) {
    months--;
    days += new Date(end.getFullYear(), end.getMonth(), 0).getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }
  return { years: Math.max(0, years), months: Math.max(0, months), days: Math.max(0, days) };
}
function calculateExperience(periods, todayStr) {
  const today = startOfToday(todayStr);
  const intervals = [];
  for (const period of periods) {
    const start = new Date(period.start);
    let end = period.end ? new Date(period.end) : today;
    if (isNaN(start.getTime()) || isNaN(end.getTime())) continue;
    start.setHours(0, 0, 0, 0);
    end.setHours(0, 0, 0, 0);
    if (start > today) continue;
    if (end > today) end = today;
    if (end < start) continue;
    intervals.push({ start, end });
  }
  intervals.sort((a, b) => a.start.getTime() - b.start.getTime());
  const merged = [];
  for (const interval of intervals) {
    const last = merged[merged.length - 1];
    if (last && interval.start.getTime() <= last.end.getTime() + 864e5) {
      if (interval.end > last.end) last.end = interval.end;
    } else {
      merged.push({ start: interval.start, end: interval.end });
    }
  }
  const spans = merged.map((interval) => ({
    start: formatIsoDate(interval.start),
    end: formatIsoDate(interval.end),
    days: Math.round((interval.end.getTime() - interval.start.getTime()) / 864e5)
  }));
  const totalDays = spans.reduce((sum, span) => sum + span.days, 0);
  let years = 0;
  let months = 0;
  let days = 0;
  for (const interval of merged) {
    const diff = diffCalendar(interval.start, interval.end);
    years += diff.years;
    months += diff.months;
    days += diff.days;
  }
  months += Math.floor(days / 30);
  days = days % 30;
  years += Math.floor(months / 12);
  months = months % 12;
  return {
    years,
    months,
    days,
    totalDays,
    totalWeeks: Math.floor(totalDays / 7),
    mergedCount: merged.length,
    spans
  };
}

// src/utils/calculations/education.ts
function calculateCGPAToPercentage(cgpa, scale = 10) {
  let percentage = 0;
  if (scale === 10) {
    percentage = Number((cgpa * 9.5).toFixed(2));
  } else {
    percentage = Number((cgpa / 4 * 100).toFixed(2));
  }
  let classification = "First Class with Distinction";
  if (percentage >= 75) classification = "First Class with Distinction";
  else if (percentage >= 60) classification = "First Class";
  else if (percentage >= 50) classification = "Second Class";
  else if (percentage >= 40) classification = "Pass Class";
  else classification = "Needs Improvement";
  return { percentage: Math.min(100, Math.max(0, percentage)), classification };
}
function calculateMarksPercentage(marksScored, totalMarks) {
  if (totalMarks <= 0) return { percentage: 0, letterGrade: "F", fraction: "0 / 0" };
  const percentage = Number((marksScored / totalMarks * 100).toFixed(2));
  let letterGrade = "F";
  if (percentage >= 90) letterGrade = "A+";
  else if (percentage >= 80) letterGrade = "A";
  else if (percentage >= 70) letterGrade = "B";
  else if (percentage >= 60) letterGrade = "C";
  else if (percentage >= 50) letterGrade = "D";
  else letterGrade = "F";
  return {
    percentage,
    letterGrade,
    fraction: `${marksScored} / ${totalMarks}`
  };
}
function calculateTargetExamScore(currentGradePct, targetGradePct, finalExamWeightPct) {
  if (finalExamWeightPct <= 0) return { requiredFinalScorePct: 0, isAchievable: false };
  const currentPortion = currentGradePct * (1 - finalExamWeightPct / 100);
  const needed = (targetGradePct - currentPortion) / (finalExamWeightPct / 100);
  const required = Number(needed.toFixed(1));
  return {
    requiredFinalScorePct: required,
    isAchievable: required <= 100
  };
}
var GPA_GRADE_SCALES = {
  "scale-4.0": { A: 4, B: 3, C: 2, D: 1, F: 0 },
  "scale-4.0-pm": { A: 4, "A-": 3.7, "B+": 3.3, B: 3, "B-": 2.7, "C+": 2.3, C: 2, "C-": 1.7, "D+": 1.3, D: 1, F: 0 },
  "scale-10.0": { "A+": 10, A: 9, "B+": 8, B: 7, "C+": 6, C: 5, "D+": 4, D: 3, F: 0 },
  "scale-5.0": { A: 5, B: 4, C: 3, D: 2, F: 0 }
};
function calculateGPAFromEntries(courseEntries, gradingScale) {
  const scale = GPA_GRADE_SCALES[gradingScale] ?? GPA_GRADE_SCALES["scale-4.0"];
  const pairs = String(courseEntries).split(",").map((s) => s.trim()).filter(Boolean);
  let totalCredits = 0;
  let qualityPoints = 0;
  const ignoredCourses = [];
  for (const pair of pairs) {
    const parts = pair.split(":").map((s) => s.trim());
    if (parts.length !== 2) {
      ignoredCourses.push(pair);
      continue;
    }
    const grade = parts[0].toUpperCase();
    const credits = Number(parts[1]);
    const points = scale[grade];
    if (points === void 0 || !Number.isFinite(credits) || credits <= 0) {
      ignoredCourses.push(pair);
      continue;
    }
    totalCredits += credits;
    qualityPoints += points * credits;
  }
  const gpa = totalCredits > 0 ? Number((qualityPoints / totalCredits).toFixed(2)) : 0;
  const percentageEquivalent = totalCredits > 0 ? Number((gpa / 4 * 100).toFixed(2)) : 0;
  return {
    gpa,
    totalCredits,
    qualityPoints: Number(qualityPoints.toFixed(2)),
    validCourses: pairs.length - ignoredCourses.length,
    ignoredCourses,
    percentageEquivalent
  };
}
function calculateExamScore(responses, marksCorrect, marksIncorrect, questionsPerSubject, maxMarksOverride) {
  const mc = marksCorrect;
  const mw = marksIncorrect;
  const q = Math.max(0, questionsPerSubject);
  let totalMarks = 0;
  let totalCorrect = 0;
  let totalIncorrect = 0;
  let totalUnattempted = 0;
  const subjects = responses.map((response) => {
    const correct = Math.max(0, Math.round(response.correct));
    const incorrect = Math.max(0, Math.round(response.incorrect));
    const unattempted = Math.max(0, Math.round(response.unattempted));
    const subjectQuestions = Math.max(0, response.questions ?? q);
    const marks = correct * mc + incorrect * mw;
    totalMarks += marks;
    totalCorrect += correct;
    totalIncorrect += incorrect;
    totalUnattempted += unattempted;
    return {
      name: response.name,
      correct,
      incorrect,
      unattempted,
      marks,
      maxMarks: subjectQuestions * mc,
      accounted: correct + incorrect + unattempted
    };
  });
  const computedMax = responses.reduce(
    (sum, response) => sum + Math.max(0, response.questions ?? q) * mc,
    0
  );
  const maxMarks = maxMarksOverride ?? computedMax;
  const percentage = maxMarks > 0 ? Number((totalMarks / maxMarks * 100).toFixed(2)) : 0;
  return {
    totalMarks,
    maxMarks,
    percentage,
    subjects,
    totalCorrect,
    totalIncorrect,
    totalUnattempted
  };
}
function calculateAdvancedExamScore(papers, marksCorrect, marksIncorrect, partialMarks, questionsPerSubject) {
  const mc = marksCorrect;
  const mw = marksIncorrect;
  const q = Math.max(0, questionsPerSubject);
  let totalMarks = 0;
  const subjectMap = /* @__PURE__ */ new Map();
  const breakdown = papers.map((paper) => {
    let paperTotal = 0;
    const subjects = paper.subjects.map((subject) => {
      const correct = Math.max(0, Math.round(subject.correct));
      const incorrect = Math.max(0, Math.round(subject.incorrect));
      const marks = correct * mc + incorrect * mw;
      paperTotal += marks;
      const existing = subjectMap.get(subject.name) ?? { marks: 0, correct: 0, incorrect: 0 };
      existing.marks += marks;
      existing.correct += correct;
      existing.incorrect += incorrect;
      subjectMap.set(subject.name, existing);
      return { name: subject.name, correct, incorrect, marks, maxMarks: q * mc };
    });
    const partial = Math.max(0, Math.round(paper.partialCorrect)) * partialMarks;
    paperTotal += partial;
    totalMarks += paperTotal;
    return {
      paper: paper.paper,
      subjects,
      partialCorrect: Math.max(0, Math.round(paper.partialCorrect)),
      partialMarks: partial,
      totalMarks: paperTotal,
      maxMarks: paper.subjects.length * q * mc
    };
  });
  const maxMarks = papers.reduce((sum, paper) => sum + paper.subjects.length * q * mc, 0);
  const percentage = maxMarks > 0 ? Number((totalMarks / maxMarks * 100).toFixed(2)) : 0;
  return {
    totalMarks,
    maxMarks,
    percentage,
    papers: breakdown,
    subjectTotals: Array.from(subjectMap.entries()).map(([name, value]) => ({ name, ...value }))
  };
}
function calculateUPSCPrelims(gsCorrect, gsIncorrect, csatCorrect, csatIncorrect, marksPerQuestion, negativeMarkingPct, gsQuestions, csatQuestions, csatQualifyingPct) {
  const mpq = Math.max(0, marksPerQuestion);
  const negative = mpq * Math.max(0, negativeMarkingPct) / 100;
  const gc = Math.max(0, Math.round(gsCorrect));
  const gi = Math.max(0, Math.round(gsIncorrect));
  const cc = Math.max(0, Math.round(csatCorrect));
  const ci = Math.max(0, Math.round(csatIncorrect));
  const gsScore = Number((gc * mpq - gi * negative).toFixed(2));
  const csatScore = Number((cc * mpq - ci * negative).toFixed(2));
  const csatQualifyingMarks = csatQuestions * mpq * Math.max(0, csatQualifyingPct) / 100;
  return {
    gsScore,
    csatScore,
    totalScore: Number((gsScore + csatScore).toFixed(2)),
    negativeMarkPerWrong: Number(negative.toFixed(4)),
    csatQualifyingMarks: Number(csatQualifyingMarks.toFixed(2)),
    csatQualified: csatScore >= csatQualifyingMarks,
    gsCorrect: gc,
    gsIncorrect: gi,
    csatCorrect: cc,
    csatIncorrect: ci,
    gsUnattempted: Math.max(0, gsQuestions - gc - gi),
    csatUnattempted: Math.max(0, csatQuestions - cc - ci)
  };
}

// src/utils/calculations/math.ts
function calculateWhatPercentageIs(value, total) {
  if (total === 0) return 0;
  return Number((value / total * 100).toFixed(2));
}
function calculateAverage(numbers) {
  if (!numbers || numbers.length === 0) {
    return { mean: 0, median: 0, count: 0, sum: 0, min: 0, max: 0 };
  }
  const valid = numbers.filter((n) => !isNaN(n));
  if (valid.length === 0) return { mean: 0, median: 0, count: 0, sum: 0, min: 0, max: 0 };
  const sum = valid.reduce((acc, curr) => acc + curr, 0);
  const mean = Number((sum / valid.length).toFixed(2));
  const sorted = [...valid].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  const median = sorted.length % 2 !== 0 ? sorted[mid] : Number(((sorted[mid - 1] + sorted[mid]) / 2).toFixed(2));
  return {
    mean,
    median,
    count: valid.length,
    sum: Number(sum.toFixed(2)),
    min: sorted[0],
    max: sorted[sorted.length - 1]
  };
}
function gcd(a, b) {
  a = Math.abs(Math.round(a));
  b = Math.abs(Math.round(b));
  while (b) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a;
}
function simplifyRatio(a, b) {
  if (b === 0) return { simplified: `${a} : 0`, factorA: a, factorB: 0 };
  const divisor = gcd(a, b);
  return {
    simplified: `${a / divisor} : ${b / divisor}`,
    factorA: a / divisor,
    factorB: b / divisor
  };
}
function calculateSquareRoot(n) {
  return {
    root: n >= 0 ? Number(Math.sqrt(n).toFixed(6)) : 0,
    square: Number((n * n).toFixed(2))
  };
}
function calculatePercentageIncrease(originalValue, newValue) {
  if (originalValue === 0) {
    return { percentageChange: 0, type: "no change", difference: 0, valid: false };
  }
  const difference = newValue - originalValue;
  const change = difference / Math.abs(originalValue) * 100;
  const type = change > 0 ? "increase" : change < 0 ? "decrease" : "no change";
  return {
    percentageChange: Math.abs(change),
    type,
    difference: Number(difference.toFixed(4)),
    valid: true
  };
}
function calculateFraction(numA, denA, numB, denB, operation) {
  if (denA === 0 || denB === 0) return { valid: false, numerator: 0, denominator: 1, whole: 0, remainder: 0, decimal: 0, mixed: "Undefined" };
  if (operation === "divide" && numB === 0) return { valid: false, numerator: 0, denominator: 1, whole: 0, remainder: 0, decimal: 0, mixed: "Undefined" };
  let num;
  let den;
  switch (operation) {
    case "add":
      num = numA * denB + numB * denA;
      den = denA * denB;
      break;
    case "subtract":
      num = numA * denB - numB * denA;
      den = denA * denB;
      break;
    case "multiply":
      num = numA * numB;
      den = denA * denB;
      break;
    case "divide":
      num = numA * denB;
      den = denA * numB;
      break;
    default:
      num = numA * denB + numB * denA;
      den = denA * denB;
  }
  if (den < 0) {
    num = -num;
    den = -den;
  }
  const divisor = gcd(num, den);
  const simplifiedNum = num / divisor;
  const simplifiedDen = den / divisor;
  const absNum = Math.abs(simplifiedNum);
  const whole = Math.floor(absNum / simplifiedDen);
  const remainder = absNum % simplifiedDen;
  const sign = simplifiedNum < 0 ? -1 : 1;
  const decimal = Number((simplifiedNum / simplifiedDen).toFixed(6));
  let mixed;
  if (whole > 0 && remainder > 0) mixed = `${sign * whole} ${remainder}/${simplifiedDen}`;
  else if (whole > 0) mixed = `${sign * whole}`;
  else mixed = `${simplifiedNum}/${simplifiedDen}`;
  return {
    valid: true,
    numerator: simplifiedNum,
    denominator: simplifiedDen,
    whole: sign * whole,
    remainder,
    decimal,
    mixed
  };
}
function evaluateExpression(expr, mode = "DEG") {
  let angleMode = mode;
  const funcs = ["sin", "cos", "tan", "asin", "acos", "atan", "log", "ln", "exp", "sqrt", "cbrt", "abs"];
  const constants = { \u03C0: Math.PI, e: Math.E, pi: Math.PI };
  const tokens = [];
  let i = 0;
  while (i < expr.length) {
    const ch = expr[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (/[0-9.]/.test(ch)) {
      let num = "";
      while (i < expr.length && /[0-9.]/.test(expr[i])) {
        num += expr[i];
        i++;
      }
      tokens.push({ type: "NUMBER", value: parseFloat(num) });
      continue;
    }
    if (/[a-zA-Z]/.test(ch)) {
      let word = "";
      while (i < expr.length && /[a-zA-Z]/.test(expr[i])) {
        word += expr[i];
        i++;
      }
      if (funcs.includes(word)) tokens.push({ type: "FUNCTION", value: word });
      else if (word in constants) tokens.push({ type: "CONSTANT", value: constants[word] });
      else throw new Error(`Unknown identifier: ${word}`);
      continue;
    }
    if (ch === "(") {
      tokens.push({ type: "LPAREN", value: ch });
      i++;
      continue;
    }
    if (ch === ")") {
      tokens.push({ type: "RPAREN", value: ch });
      i++;
      continue;
    }
    if (ch === ",") {
      tokens.push({ type: "COMMA", value: ch });
      i++;
      continue;
    }
    if ("+-*/^%!".includes(ch)) {
      tokens.push({ type: "OPERATOR", value: ch });
      i++;
      continue;
    }
    throw new Error(`Unexpected character: ${ch}`);
  }
  tokens.push({ type: "EOF", value: null });
  let pos = 0;
  const peek = () => tokens[pos];
  const advance = () => tokens[pos++];
  const expect = (type) => {
    const tok = peek();
    if (tok.type !== type) throw new Error(`Expected ${type}, got ${tok.type}`);
    return advance();
  };
  const applyFunc = (name, args) => {
    const rad = angleMode === "DEG" ? Math.PI / 180 : 1;
    switch (name) {
      case "sin":
        return Math.sin(args[0] * rad);
      case "cos":
        return Math.cos(args[0] * rad);
      case "tan":
        return Math.tan(args[0] * rad);
      case "asin": {
        if (args[0] < -1 || args[0] > 1) throw new Error("asin domain error");
        return Math.asin(args[0]) / rad;
      }
      case "acos": {
        if (args[0] < -1 || args[0] > 1) throw new Error("acos domain error");
        return Math.acos(args[0]) / rad;
      }
      case "atan":
        return Math.atan(args[0]) / rad;
      case "log": {
        if (args[0] <= 0) throw new Error("log domain error");
        return Math.log10(args[0]);
      }
      case "ln": {
        if (args[0] <= 0) throw new Error("ln domain error");
        return Math.log(args[0]);
      }
      case "exp":
        return Math.exp(args[0]);
      case "sqrt": {
        if (args[0] < 0) throw new Error("sqrt domain error");
        return Math.sqrt(args[0]);
      }
      case "cbrt":
        return Math.cbrt(args[0]);
      case "abs":
        return Math.abs(args[0]);
      default:
        throw new Error(`Unknown function: ${name}`);
    }
  };
  const factorial = (n) => {
    let result = 1;
    for (let k = 2; k <= n; k++) result *= k;
    return result;
  };
  function parse() {
    const val = additive();
    if (peek().type !== "EOF") throw new Error("Unexpected token after expression");
    return val;
  }
  function additive() {
    let left = multiplicative();
    while (peek().type === "OPERATOR" && (peek().value === "+" || peek().value === "-")) {
      const op = advance().value;
      const right = multiplicative();
      left = op === "+" ? left + right : left - right;
    }
    return left;
  }
  function multiplicative() {
    let left = unary();
    while (peek().type === "OPERATOR" && (peek().value === "*" || peek().value === "/" || peek().value === "%")) {
      const op = advance().value;
      const right = unary();
      if (op === "*") left = left * right;
      else if (op === "/") {
        if (right === 0) throw new Error("Division by zero");
        left = left / right;
      } else left = left % right;
    }
    return left;
  }
  function unary() {
    const tok = peek();
    if (tok.type === "OPERATOR" && (tok.value === "+" || tok.value === "-")) {
      advance();
      const val = unary();
      return tok.value === "-" ? -val : val;
    }
    return power();
  }
  function power() {
    const base = postfix();
    if (peek().type === "OPERATOR" && peek().value === "^") {
      advance();
      const exp3 = unary();
      return Math.pow(base, exp3);
    }
    return base;
  }
  function postfix() {
    let val = primary();
    while (peek().type === "OPERATOR" && peek().value === "!") {
      advance();
      if (!Number.isInteger(val) || val < 0) throw new Error("Factorial undefined");
      val = factorial(val);
    }
    return val;
  }
  function primary() {
    let val;
    const tok = peek();
    if (tok.type === "NUMBER") {
      advance();
      val = tok.value;
    } else if (tok.type === "CONSTANT") {
      advance();
      val = tok.value;
    } else if (tok.type === "FUNCTION") {
      const name = advance().value;
      expect("LPAREN");
      const args = [];
      if (peek().type !== "RPAREN") {
        args.push(additive());
        while (peek().type === "COMMA") {
          advance();
          args.push(additive());
        }
      }
      expect("RPAREN");
      val = applyFunc(name, args);
    } else if (tok.type === "LPAREN") {
      advance();
      val = additive();
      expect("RPAREN");
    } else throw new Error(`Unexpected token: ${tok.type}`);
    const next = peek();
    if (next.type === "NUMBER" || next.type === "CONSTANT" || next.type === "FUNCTION" || next.type === "LPAREN") {
      val = val * primary();
    }
    return val;
  }
  return parse();
}
function calculateProbability(mode, params) {
  const pA = Number(params.pA) || 0;
  const pB = Number(params.pB) || 0;
  const pAandB = Number(params.pAandB) || 0;
  const n = Number(params.n) || 0;
  const r = Number(params.r) || 0;
  const p = Number(params.p) || 0;
  const nCr = (nn, rr) => {
    if (rr < 0 || rr > nn) return 0;
    let result = 1;
    for (let i = 0; i < rr; i++) result = result * (nn - i) / (i + 1);
    return result;
  };
  switch (mode) {
    case "single": {
      if (pA < 0 || pA > 1) throw new Error("P(A) must be between 0 and 1");
      return {
        primaryLabel: "P(A)",
        primaryResult: `${(pA * 100).toFixed(4)}% (${pA})`,
        breakdown: [{ label: "Probability of A", value: pA.toFixed(4), highlight: true }],
        steps: [`P(A) = ${pA}`]
      };
    }
    case "combined": {
      const union = pA + pB - pAandB;
      return {
        primaryLabel: "P(A \u222A B)",
        primaryResult: `${(union * 100).toFixed(4)}% (${union.toFixed(4)})`,
        breakdown: [
          { label: "P(A)", value: pA.toFixed(4) },
          { label: "P(B)", value: pB.toFixed(4) },
          { label: "P(A \u2229 B)", value: pAandB.toFixed(4), highlight: true }
        ],
        steps: [`P(A \u222A B) = P(A) + P(B) \u2212 P(A \u2229 B) = ${pA} + ${pB} \u2212 ${pAandB} = ${union.toFixed(4)}`]
      };
    }
    case "conditional": {
      if (pA <= 0) throw new Error("P(A) must be greater than 0 for conditional probability");
      const cond = pAandB / pA;
      return {
        primaryLabel: "P(B | A)",
        primaryResult: `${(cond * 100).toFixed(4)}% (${cond.toFixed(4)})`,
        breakdown: [
          { label: "P(A \u2229 B)", value: pAandB.toFixed(4) },
          { label: "P(A)", value: pA.toFixed(4), highlight: true }
        ],
        steps: [`P(B | A) = P(A \u2229 B) / P(A) = ${pAandB} / ${pA} = ${cond.toFixed(4)}`]
      };
    }
    case "combinations": {
      if (n < 0 || r < 0 || r > n) throw new Error("Invalid n or r");
      const comb = nCr(n, r);
      return {
        primaryLabel: "nCr (Combinations)",
        primaryResult: `${Math.round(comb)}`,
        breakdown: [
          { label: "n (total items)", value: String(n) },
          { label: "r (chosen)", value: String(r), highlight: true }
        ],
        steps: [`nCr = n! / (r! \xD7 (n\u2212r)!) = ${Math.round(comb)}`]
      };
    }
    case "permutations": {
      if (n < 0 || r < 0 || r > n) throw new Error("Invalid n or r");
      let result = 1;
      for (let i = 0; i < r; i++) result = result * (n - i);
      return {
        primaryLabel: "nPr (Permutations)",
        primaryResult: `${Math.round(result)}`,
        breakdown: [
          { label: "n (total items)", value: String(n) },
          { label: "r (chosen)", value: String(r), highlight: true }
        ],
        steps: [`nPr = n! / (n\u2212r)! = ${Math.round(result)}`]
      };
    }
    case "binomial": {
      if (p < 0 || p > 1 || n < 0 || r < 0 || r > n) throw new Error("Invalid binomial parameters");
      const comb = nCr(n, r);
      const prob = comb * Math.pow(p, r) * Math.pow(1 - p, n - r);
      return {
        primaryLabel: "P(X = k)",
        primaryResult: `${(prob * 100).toFixed(4)}% (${prob.toFixed(6)})`,
        breakdown: [
          { label: "n (trials)", value: String(n) },
          { label: "k (successes)", value: String(r), highlight: true },
          { label: "p (success probability)", value: p.toFixed(4) }
        ],
        steps: [`P(X=k) = C(n,k) \xD7 p\u1D4F \xD7 (1\u2212p)^(n\u2212k) = ${prob.toFixed(6)}`]
      };
    }
    default:
      throw new Error("Invalid probability mode");
  }
}
function calculateGCDMulti(numbers) {
  let result = numbers[0];
  for (let i = 1; i < numbers.length; i++) result = gcd(result, numbers[i]);
  return result;
}
function calculateLCMMulti(numbers) {
  let result = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    result = Math.abs(result * numbers[i]) / gcd(result, numbers[i]);
  }
  return result;
}
function calculateStatistics(numbers, datasetType) {
  const valid = numbers.filter((n) => !isNaN(n));
  if (valid.length === 0) throw new Error("No valid numbers");
  const count = valid.length;
  const sum = valid.reduce((a, b) => a + b, 0);
  const mean = Number((sum / count).toFixed(4));
  const sorted = [...valid].sort((a, b) => a - b);
  const min = sorted[0];
  const max = sorted[count - 1];
  const range = Number((max - min).toFixed(4));
  const mid = Math.floor(count / 2);
  const median = count % 2 !== 0 ? sorted[mid] : Number(((sorted[mid - 1] + sorted[mid]) / 2).toFixed(4));
  const freq = {};
  valid.forEach((n) => {
    freq[n] = (freq[n] || 0) + 1;
  });
  const maxFreq = Math.max(...Object.values(freq));
  const mode = maxFreq <= 1 ? [] : Object.entries(freq).filter(([, v]) => v === maxFreq).map(([k]) => Number(k));
  const meanDevSq = valid.reduce((acc, n) => acc + Math.pow(n - mean, 2), 0);
  const divisor = datasetType === "sample" ? count - 1 : count;
  const variance = Number((meanDevSq / divisor).toFixed(4));
  const stdDev = Number(Math.sqrt(variance).toFixed(4));
  const q1Idx = Math.max(0, Math.ceil(count * 0.25) - 1);
  const q3Idx = Math.min(count - 1, Math.ceil(count * 0.75) - 1);
  const q1 = sorted[q1Idx];
  const q3 = sorted[q3Idx];
  return { mean, median, mode, range, variance, stdDev, min, max, count, sum, q1, q3 };
}
function calculateQuadratic(a, b, c) {
  if (a === 0) throw new Error("Not a quadratic equation (a cannot be 0)");
  const discriminant = Number((b * b - 4 * a * c).toFixed(6));
  const axis = Number((-b / (2 * a)).toFixed(6));
  const h = axis;
  const k = Number((a * h * h + b * h + c).toFixed(6));
  let roots;
  let nature;
  if (discriminant > 0) {
    const sqrtD = Math.sqrt(discriminant);
    const r1 = Number(((-b + sqrtD) / (2 * a)).toFixed(6));
    const r2 = Number(((-b - sqrtD) / (2 * a)).toFixed(6));
    roots = [String(r1), String(r2)];
    nature = "Two real distinct roots";
  } else if (discriminant === 0) {
    const r = Number((-b / (2 * a)).toFixed(6));
    roots = [String(r)];
    nature = "One real repeated root";
  } else {
    const realPart = Number((-b / (2 * a)).toFixed(6));
    const imagPart = Number((Math.sqrt(-discriminant) / (2 * a)).toFixed(6));
    roots = [`${realPart} + ${imagPart}i`, `${realPart} \u2212 ${imagPart}i`];
    nature = "Two complex conjugate roots";
  }
  return { discriminant, roots, vertex: { h, k }, axisOfSymmetry: axis, nature };
}

// src/utils/calculations/business.ts
function calculateProfitMargin(cost, revenue) {
  const grossProfit = revenue - cost;
  const marginPercent = revenue > 0 ? Number((grossProfit / revenue * 100).toFixed(2)) : 0;
  const markupPercent = cost > 0 ? Number((grossProfit / cost * 100).toFixed(2)) : 0;
  return {
    cost,
    revenue,
    grossProfit: Number(grossProfit.toFixed(2)),
    marginPercent,
    markupPercent
  };
}
function calculateTax(amount, ratePercent, mode = "add") {
  if (mode === "add") {
    const taxAmount = amount * ratePercent / 100;
    return {
      baseAmount: amount,
      taxAmount: Number(taxAmount.toFixed(2)),
      totalAmount: Number((amount + taxAmount).toFixed(2))
    };
  } else {
    const baseAmount = amount / (1 + ratePercent / 100);
    const taxAmount = amount - baseAmount;
    return {
      baseAmount: Number(baseAmount.toFixed(2)),
      taxAmount: Number(taxAmount.toFixed(2)),
      totalAmount: amount
    };
  }
}
function calculateROI(investmentAmount, returnedAmount) {
  const netProfit = returnedAmount - investmentAmount;
  const roiPercent = investmentAmount > 0 ? Number((netProfit / investmentAmount * 100).toFixed(2)) : 0;
  const multiplier = investmentAmount > 0 ? Number((returnedAmount / investmentAmount).toFixed(2)) : 0;
  return {
    netProfit: Number(netProfit.toFixed(2)),
    roiPercent,
    multiplier
  };
}
function calculateBreakEven(fixedCosts, variableCostPerUnit, salePricePerUnit) {
  const contributionMargin = salePricePerUnit - variableCostPerUnit;
  if (contributionMargin <= 0) {
    return { unitsToBreakEven: 0, revenueToBreakEven: 0, contributionMarginPerUnit: 0 };
  }
  const units = Math.ceil(fixedCosts / contributionMargin);
  const revenue = units * salePricePerUnit;
  return {
    unitsToBreakEven: units,
    revenueToBreakEven: Number(revenue.toFixed(2)),
    contributionMarginPerUnit: Number(contributionMargin.toFixed(2))
  };
}
function calculateDiscount(originalPrice, discountPercent) {
  const savings = originalPrice * discountPercent / 100;
  const finalPrice = Math.max(0, originalPrice - savings);
  return {
    finalPrice: Number(finalPrice.toFixed(2)),
    savings: Number(savings.toFixed(2))
  };
}

// src/utils/calculations/conversions.ts
var lengthInMeters = {
  meter: 1,
  kilometer: 1e3,
  centimeter: 0.01,
  millimeter: 1e-3,
  inch: 0.0254,
  foot: 0.3048,
  yard: 0.9144,
  mile: 1609.344
};
function convertLength(value, fromUnit, toUnit) {
  const fromFactor = lengthInMeters[fromUnit] || 1;
  const toFactor = lengthInMeters[toUnit] || 1;
  const inMeters = value * fromFactor;
  return Number((inMeters / toFactor).toFixed(6));
}
var weightInKg = {
  kilogram: 1,
  gram: 1e-3,
  milligram: 1e-6,
  pound: 0.45359237,
  ounce: 0.0283495,
  ton: 1e3
};
function convertWeight(value, fromUnit, toUnit) {
  const fromFactor = weightInKg[fromUnit] || 1;
  const toFactor = weightInKg[toUnit] || 1;
  const inKg = value * fromFactor;
  return Number((inKg / toFactor).toFixed(6));
}
function convertTemperature(value, fromUnit, toUnit) {
  if (fromUnit === toUnit) return value;
  let c = value;
  if (fromUnit === "fahrenheit") c = (value - 32) * (5 / 9);
  else if (fromUnit === "kelvin") c = value - 273.15;
  if (toUnit === "celsius") return Number(c.toFixed(2));
  if (toUnit === "fahrenheit") return Number((c * (9 / 5) + 32).toFixed(2));
  if (toUnit === "kelvin") return Number((c + 273.15).toFixed(2));
  return value;
}
var dataInBytes = {
  B: 1,
  KB: 1024,
  MB: 1024 * 1024,
  GB: 1024 * 1024 * 1024,
  TB: 1024 * 1024 * 1024 * 1024,
  PB: 1024 * 1024 * 1024 * 1024 * 1024
};
function convertDataStorage(value, fromUnit, toUnit) {
  const fromFactor = dataInBytes[fromUnit] || 1;
  const toFactor = dataInBytes[toUnit] || 1;
  const bytes = value * fromFactor;
  return Number((bytes / toFactor).toFixed(4));
}

// src/utils/calculations/everyday.ts
function calculateTip(billAmount, tipPercent, numPeople = 1) {
  const people = Math.max(1, numPeople);
  const tipAmount = billAmount * tipPercent / 100;
  const totalWithTip = billAmount + tipAmount;
  return {
    tipAmount: Number(tipAmount.toFixed(2)),
    totalWithTip: Number(totalWithTip.toFixed(2)),
    perPersonTip: Number((tipAmount / people).toFixed(2)),
    perPersonTotal: Number((totalWithTip / people).toFixed(2))
  };
}
function calculateFuelCost(distanceKm, mileageKmPerLiter, fuelPricePerLiter) {
  if (mileageKmPerLiter <= 0) {
    return { totalFuelLiters: 0, totalFuelCost: 0, costPerKm: 0 };
  }
  const litersNeeded = distanceKm / mileageKmPerLiter;
  const totalCost = litersNeeded * fuelPricePerLiter;
  const costPerKm = distanceKm > 0 ? totalCost / distanceKm : 0;
  return {
    totalFuelLiters: Number(litersNeeded.toFixed(2)),
    totalFuelCost: Number(totalCost.toFixed(2)),
    costPerKm: Number(costPerKm.toFixed(2))
  };
}
function calculateElectricityCost(powerWatts, hoursPerDay, costPerKwh, daysPerMonth = 30) {
  const dailyKwh = powerWatts * hoursPerDay / 1e3;
  const monthlyKwh = dailyKwh * daysPerMonth;
  const monthlyCost = monthlyKwh * costPerKwh;
  const yearlyCost = monthlyCost * 12;
  return {
    dailyKwh: Number(dailyKwh.toFixed(3)),
    monthlyKwh: Number(monthlyKwh.toFixed(2)),
    monthlyCost: Number(monthlyCost.toFixed(2)),
    yearlyCost: Number(yearlyCost.toFixed(2))
  };
}
function calculateTimeDuration(h1, m1, s1, operation, h2, m2, s2) {
  const t1 = h1 * 3600 + m1 * 60 + s1;
  const t2 = h2 * 3600 + m2 * 60 + s2;
  const resultSeconds = operation === "add" ? t1 + t2 : Math.max(0, t1 - t2);
  const hours = Math.floor(resultSeconds / 3600);
  const minutes = Math.floor(resultSeconds % 3600 / 60);
  const seconds = resultSeconds % 60;
  return {
    resultSeconds,
    hours,
    minutes,
    seconds,
    totalHours: Number((resultSeconds / 3600).toFixed(4)),
    totalMinutes: Number((resultSeconds / 60).toFixed(4)),
    formatted: `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
  };
}
function calculateHoursBetween(startTime, endTime, breakMinutes) {
  const [sh, sm] = startTime.split(":").map(Number);
  const [eh, em] = endTime.split(":").map(Number);
  const startMinutes = sh * 60 + sm;
  let endMinutes = eh * 60 + em;
  if (endMinutes <= startMinutes) endMinutes += 24 * 60;
  const rawDuration = endMinutes - startMinutes;
  const deduction = Math.max(0, breakMinutes);
  const durationMinutes = Math.max(0, rawDuration - deduction);
  const hours = Math.floor(durationMinutes / 60);
  const minutes = durationMinutes % 60;
  return {
    startMinutes,
    endMinutes,
    rawDurationMinutes: rawDuration,
    breakMinutes: deduction,
    durationMinutes,
    durationHours: Number((durationMinutes / 60).toFixed(2)),
    hours,
    minutes,
    formatted: `${hours}:${String(minutes).padStart(2, "0")}`
  };
}
function calculateFuelMileage(distanceKm, fuelConsumed, fuelPricePerLiter) {
  if (fuelConsumed <= 0) return { kmPerLiter: 0, litersPer100Km: 0, totalCost: 0, costPerKm: 0 };
  const kmPerLiter = distanceKm / fuelConsumed;
  const litersPer100Km = fuelConsumed / distanceKm * 100;
  const totalCost = fuelConsumed * fuelPricePerLiter;
  const costPerKm = distanceKm > 0 ? totalCost / distanceKm : 0;
  return {
    kmPerLiter: Number(kmPerLiter.toFixed(2)),
    litersPer100Km: Number(litersPer100Km.toFixed(2)),
    totalCost: Number(totalCost.toFixed(2)),
    costPerKm: Number(costPerKm.toFixed(2))
  };
}

// src/utils/calculations/index.ts
function parseNum(val, fallback) {
  if (val === void 0 || val === null || val === "") return fallback;
  const n = Number(val);
  return isNaN(n) ? fallback : n;
}
function executeCalculator(slug, values) {
  switch (slug) {
    // 1. Finance & Money
    case "emi-calculator": {
      const p = Number(values.principal) || 1e6;
      const r = Number(values.interestRate) || 8.5;
      const n = Number(values.tenureYears) * 12 || 120;
      const res = calculateEMI(p, r, n);
      return {
        primaryLabel: "Monthly EMI",
        primaryResult: `\u20B9${res.monthlyEmi.toLocaleString("en-IN")}`,
        breakdown: [
          { label: "Principal Loan Amount", value: `\u20B9${p.toLocaleString("en-IN")}` },
          { label: "Total Interest Payable", value: `\u20B9${res.totalInterest.toLocaleString("en-IN")}`, highlight: true },
          { label: "Total Payment (Principal + Interest)", value: `\u20B9${res.totalPayment.toLocaleString("en-IN")}` }
        ],
        steps: [
          `Monthly interest rate (r) = ${r}% / 12 / 100 = ${(r / 1200).toFixed(6)}`,
          `Number of monthly payments (n) = ${values.tenureYears} years \xD7 12 = ${n} months`,
          `Applied standard EMI formula: E = P \xD7 r \xD7 (1 + r)^n / ((1 + r)^n - 1)`,
          `Computed monthly installment: \u20B9${res.monthlyEmi.toLocaleString("en-IN")}`
        ]
      };
    }
    case "loan-calculator": {
      const p = Number(values.principal) || 5e5;
      const r = Number(values.interestRate) || 9.5;
      const n = Number(values.tenureYears) * 12 || 60;
      const res = calculateEMI(p, r, n);
      return {
        primaryLabel: "Estimated Monthly Payment",
        primaryResult: `\u20B9${res.monthlyEmi.toLocaleString("en-IN")}`,
        breakdown: [
          { label: "Loan Principal", value: `\u20B9${p.toLocaleString("en-IN")}` },
          { label: "Total Interest", value: `\u20B9${res.totalInterest.toLocaleString("en-IN")}`, highlight: true },
          { label: "Total Repayment Cost", value: `\u20B9${res.totalPayment.toLocaleString("en-IN")}` }
        ],
        steps: [
          `Calculated amortization over ${values.tenureYears} years (${n} installments).`,
          `Total interest represents ${(res.totalInterest / p * 100).toFixed(1)}% of your borrowed loan amount.`
        ]
      };
    }
    case "compound-interest-calculator": {
      const p = Number(values.principal) || 5e4;
      const r = Number(values.annualRate) || 8;
      const y = Number(values.years) || 5;
      const n = Number(values.compoundsPerYear) || 12;
      const res = calculateCompoundInterest(p, r, y, n);
      return {
        primaryLabel: "Future Value",
        primaryResult: `\u20B9${res.futureValue.toLocaleString("en-IN")}`,
        breakdown: [
          { label: "Initial Principal", value: `\u20B9${p.toLocaleString("en-IN")}` },
          { label: "Total Compound Interest", value: `\u20B9${res.totalInterest.toLocaleString("en-IN")}`, highlight: true },
          { label: "Compounds per Year", value: `${n} times` }
        ],
        steps: [
          `Formula: A = P \xD7 (1 + r/n)^(nt)`,
          `Annual Rate: ${r}%, Compounded ${n} times annually over ${y} years.`,
          `Effective compounding growth adds \u20B9${res.totalInterest.toLocaleString("en-IN")} to initial deposit.`
        ]
      };
    }
    case "simple-interest-calculator": {
      const p = Number(values.principal) || 2e4;
      const r = Number(values.rate) || 6;
      const t = Number(values.years) || 3;
      const res = calculateSimpleInterest(p, r, t);
      return {
        primaryLabel: "Total Interest",
        primaryResult: `\u20B9${res.totalInterest.toLocaleString("en-IN")}`,
        breakdown: [
          { label: "Principal Amount", value: `\u20B9${p.toLocaleString("en-IN")}` },
          { label: "Total Payable Value", value: `\u20B9${res.totalAmount.toLocaleString("en-IN")}` }
        ],
        steps: [
          `Formula: SI = (P \xD7 R \xD7 T) / 100`,
          `SI = (${p} \xD7 ${r} \xD7 ${t}) / 100 = \u20B9${res.totalInterest.toLocaleString("en-IN")}`
        ]
      };
    }
    case "mortgage-calculator": {
      const price = Number(values.homePrice) || 5e6;
      const down = Number(values.downPayment) || 1e6;
      const r = Number(values.interestRate) || 7.5;
      const term = Number(values.termYears) || 20;
      const res = calculateMortgage(price, down, r, term);
      return {
        primaryLabel: "Total Monthly Payment",
        primaryResult: `\u20B9${res.monthlyPayment.toLocaleString("en-IN")}`,
        breakdown: [
          { label: "Principal & Interest", value: `\u20B9${res.principalAndInterest.toLocaleString("en-IN")}` },
          { label: "Loan Amount (After Down Payment)", value: `\u20B9${(price - down).toLocaleString("en-IN")}` },
          { label: "Total Interest Paid Over Term", value: `\u20B9${res.totalInterest.toLocaleString("en-IN")}`, highlight: true }
        ],
        steps: [
          `Calculated down payment: \u20B9${down.toLocaleString("en-IN")} (${(down / price * 100).toFixed(0)}% of home value).`,
          `Net loan principal: \u20B9${(price - down).toLocaleString("en-IN")}.`,
          `Monthly payment amortized across ${term * 12} payments.`
        ]
      };
    }
    case "salary-calculator": {
      const gross = Number(values.grossAnnual) || 9e5;
      const taxRate = Number(values.taxRate) || 15;
      const res = calculateSalary(gross, taxRate);
      return {
        primaryLabel: "Net In-Hand Monthly Salary",
        primaryResult: `\u20B9${res.netMonthly.toLocaleString("en-IN")}`,
        breakdown: [
          { label: "Net Annual Take-Home", value: `\u20B9${res.netAnnual.toLocaleString("en-IN")}` },
          { label: "Estimated Annual Tax", value: `\u20B9${res.taxDeductions.toLocaleString("en-IN")}`, highlight: true },
          { label: "Gross Annual Salary", value: `\u20B9${gross.toLocaleString("en-IN")}` }
        ],
        steps: [
          `Estimated tax deductions applied at ${taxRate}%.`,
          `Annual net compensation: \u20B9${res.netAnnual.toLocaleString("en-IN")}.`,
          `Monthly take-home: \u20B9${res.netMonthly.toLocaleString("en-IN")}.`
        ]
      };
    }
    case "investment-calculator": {
      const monthly = Number(values.monthlyDeposit) || 5e3;
      const rate2 = Number(values.annualRate) || 12;
      const years = Number(values.years) || 10;
      const res = calculateInvestment(monthly, rate2, years);
      return {
        primaryLabel: "Maturity Wealth Value",
        primaryResult: `\u20B9${res.totalValue.toLocaleString("en-IN")}`,
        breakdown: [
          { label: "Invested Amount", value: `\u20B9${res.investedAmount.toLocaleString("en-IN")}` },
          { label: "Wealth Gain (Returns)", value: `\u20B9${res.estReturns.toLocaleString("en-IN")}`, highlight: true }
        ],
        steps: [
          `Total monthly installments: ${years * 12} months.`,
          `Compounded growth yields \u20B9${res.estReturns.toLocaleString("en-IN")} in total returns.`
        ]
      };
    }
    case "sip-calculator": {
      const monthly = Number(values.monthlyInvestment) || 5e3;
      const rate2 = Number(values.expectedReturn) || 12;
      const years = Number(values.investmentPeriod) || 10;
      const res = calculateSIP(monthly, rate2, years);
      return {
        primaryLabel: "Estimated Maturity Value",
        primaryResult: `\u20B9${res.totalValue.toLocaleString("en-IN")}`,
        breakdown: [
          { label: "Total Amount Invested", value: `\u20B9${res.investedAmount.toLocaleString("en-IN")}` },
          { label: "Estimated Wealth Gain", value: `\u20B9${res.estReturns.toLocaleString("en-IN")}`, highlight: true }
        ],
        steps: [
          `Monthly SIP of \u20B9${monthly} for ${years} years = ${years * 12} instalments.`,
          `Estimated wealth gain at ${rate2}% p.a.: \u20B9${res.estReturns.toLocaleString("en-IN")}.`
        ]
      };
    }
    case "fd-calculator": {
      const principal = Number(values.principal) || 1e5;
      const rate2 = Number(values.interestRate) || 7;
      const years = Number(values.tenureYears) || 5;
      const compounds = Number(values.compoundingFrequency) || 4;
      const res = calculateFD(principal, rate2, years, compounds);
      return {
        primaryLabel: "Maturity Value",
        primaryResult: `\u20B9${res.maturityValue.toLocaleString("en-IN")}`,
        breakdown: [
          { label: "Principal Deposit", value: `\u20B9${principal.toLocaleString("en-IN")}` },
          { label: "Interest Earned", value: `\u20B9${res.interestEarned.toLocaleString("en-IN")}`, highlight: true },
          { label: "Compounding Frequency", value: `${compounds} times per year` }
        ],
        steps: [
          `Formula: A = P \xD7 (1 + r/n)^(n\xD7t)`,
          `\u20B9${principal.toLocaleString("en-IN")} at ${rate2}% compounded ${compounds} times yearly for ${years} years.`,
          `Interest earned: \u20B9${res.interestEarned.toLocaleString("en-IN")}.`
        ]
      };
    }
    case "rd-calculator": {
      const monthly = Number(values.monthlyDeposit) || 5e3;
      const rate2 = Number(values.interestRate) || 7;
      const years = Number(values.tenureYears) || 5;
      const res = calculateRD(monthly, rate2, years);
      return {
        primaryLabel: "Maturity Value",
        primaryResult: `\u20B9${res.maturityValue.toLocaleString()}`,
        breakdown: [
          { label: "Total Amount Deposited", value: `\u20B9${res.totalDeposited.toLocaleString()}` },
          { label: "Interest Earned", value: `\u20B9${res.interestEarned.toLocaleString()}`, highlight: true }
        ],
        steps: [
          `Monthly deposit \u20B9${monthly} for ${years} years = ${years * 12} deposits (\u20B9${res.totalDeposited.toLocaleString()} total).`,
          `Interest earned at ${rate2}% p.a.: \u20B9${res.interestEarned.toLocaleString()}.`
        ]
      };
    }
    case "retirement-calculator": {
      const currentAge = Number(values.currentAge) || 30;
      const retirementAge = Number(values.retirementAge) || 60;
      const currentSavings = Number(values.currentSavings) || 5e5;
      const monthlyContribution = Number(values.monthlyContribution) || 1e4;
      const expectedReturn = Number(values.expectedReturn) || 10;
      const inflationRate = Number(values.inflationRate) || 6;
      const annualExpense = Number(values.annualExpense) || 6e5;
      const yearsToRetire = retirementAge - currentAge;
      const months = yearsToRetire * 12;
      const monthlyRate = expectedReturn / 12 / 100;
      const fvSavings = currentSavings * Math.pow(1 + monthlyRate, months);
      const fvContributions = monthlyContribution * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
      const projectedCorpus = fvSavings + fvContributions;
      const inflatedAnnualExpense = annualExpense * Math.pow(1 + inflationRate / 100, yearsToRetire);
      const corpusNeeded = inflatedAnnualExpense / 0.04;
      const shortfall = Math.max(0, corpusNeeded - projectedCorpus);
      const monthlyShortfallContribution = shortfall > 0 && months > 0 ? shortfall * monthlyRate / (Math.pow(1 + monthlyRate, months) - 1) : 0;
      const onTrack = projectedCorpus >= corpusNeeded;
      return {
        primaryLabel: onTrack ? "On Track for Retirement" : "Retirement Shortfall",
        primaryResult: `\u20B9${Math.round(projectedCorpus).toLocaleString("en-IN")} projected vs \u20B9${Math.round(corpusNeeded).toLocaleString("en-IN")} needed`,
        breakdown: [
          { label: "Years to Retirement", value: `${yearsToRetire} years` },
          { label: "Projected Corpus at Retirement", value: `\u20B9${Math.round(projectedCorpus).toLocaleString("en-IN")}` },
          { label: "Corpus Needed (4% Rule)", value: `\u20B9${Math.round(corpusNeeded).toLocaleString("en-IN")}`, highlight: true },
          { label: "Projected Shortfall", value: `\u20B9${Math.round(shortfall).toLocaleString("en-IN")}` },
          { label: "Extra Monthly Savings Needed", value: `\u20B9${Math.round(monthlyShortfallContribution).toLocaleString("en-IN")}` }
        ],
        steps: [
          `Years to retirement: ${retirementAge} \u2212 ${currentAge} = ${yearsToRetire} years (${months} months).`,
          `Future value of current savings \u20B9${currentSavings.toLocaleString("en-IN")} at ${expectedReturn}%: \u20B9${Math.round(fvSavings).toLocaleString("en-IN")}.`,
          `Future value of \u20B9${monthlyContribution.toLocaleString("en-IN")} monthly contributions: \u20B9${Math.round(fvContributions).toLocaleString("en-IN")}.`,
          `Projected corpus: \u20B9${Math.round(projectedCorpus).toLocaleString("en-IN")}.`,
          `Annual expense at retirement (inflated ${yearsToRetire} years at ${inflationRate}%): \u20B9${Math.round(inflatedAnnualExpense).toLocaleString("en-IN")}.`,
          `Corpus needed (4% rule): \u20B9${Math.round(inflatedAnnualExpense).toLocaleString("en-IN")} \xF7 0.04 = \u20B9${Math.round(corpusNeeded).toLocaleString("en-IN")}.`
        ]
      };
    }
    case "income-tax-calculator": {
      const income = Number(values.annualIncome) || 0;
      const fy = values.financialYear || "fy-2025-26";
      const regime = values.regime || "new";
      const age = values.ageCategory || "below-60";
      const deductions = Number(values.deductions) || 0;
      const res = calculateIncomeTax(income, fy, regime, age, deductions);
      return {
        primaryLabel: "Estimated Annual Income Tax",
        primaryResult: `\u20B9${Math.round(res.totalTax).toLocaleString("en-IN")}`,
        breakdown: [
          { label: "Taxable Income", value: `\u20B9${Math.round(res.taxableIncome).toLocaleString("en-IN")}` },
          { label: "Tax Before Cess", value: `\u20B9${Math.round(res.taxBeforeCess).toLocaleString("en-IN")}` },
          { label: "Health & Education Cess (4%)", value: `\u20B9${Math.round(res.cess).toLocaleString("en-IN")}` },
          { label: "Total Tax Liability", value: `\u20B9${Math.round(res.totalTax).toLocaleString("en-IN")}`, highlight: true },
          { label: "Effective Tax Rate", value: `${res.effectiveRate.toFixed(2)}%` },
          { label: "Estimated Monthly Tax", value: `\u20B9${Math.round(res.totalTax / 12).toLocaleString("en-IN")}` }
        ],
        steps: [
          `Taxable income = Annual income \u2212 standard deduction${regime === "old" ? ` \u2212 deductions` : ""} = \u20B9${Math.round(res.taxableIncome).toLocaleString("en-IN")}.`,
          `Slab-based tax = \u20B9${Math.round(res.taxBeforeCess).toLocaleString("en-IN")}.`,
          `Cess (4%) = \u20B9${Math.round(res.cess).toLocaleString("en-IN")} \u2192 Total tax = \u20B9${Math.round(res.totalTax).toLocaleString("en-IN")}.`
        ]
      };
    }
    // 2. Health & Fitness
    case "bmi-calculator": {
      const w = Number(values.weight) || 70;
      const h = Number(values.height) || 175;
      const res = calculateBMI(w, h);
      return {
        primaryLabel: "Body Mass Index (BMI)",
        primaryResult: `${res.bmi} kg/m\xB2`,
        breakdown: [
          { label: "Weight Category", value: res.category, highlight: true },
          { label: "Healthy Weight Range for Height", value: res.healthyWeightRange }
        ],
        steps: [
          `Height converted to meters: ${h} cm = ${(h / 100).toFixed(2)} m`,
          `Formula: BMI = weight / (height)\xB2 = ${w} / ${(h / 100).toFixed(2)}\xB2`,
          `Calculated index: ${res.bmi} (${res.category})`
        ]
      };
    }
    case "bmr-calculator": {
      const w = Number(values.weight) || 70;
      const h = Number(values.height) || 175;
      const age = Number(values.age) || 25;
      const gender = values.gender || "male";
      const bmr = calculateBMR(w, h, age, gender);
      return {
        primaryLabel: "Basal Metabolic Rate",
        primaryResult: `${bmr.toLocaleString()} kcal/day`,
        breakdown: [
          { label: "Daily Resting Energy Burn", value: `${bmr} calories` },
          { label: "Light Activity Maintenance", value: `${Math.round(bmr * 1.375)} calories` },
          { label: "Moderate Activity Maintenance", value: `${Math.round(bmr * 1.55)} calories` }
        ],
        steps: [
          `Applied Mifflin-St Jeor formula for ${gender}.`,
          `This is the minimum energy your body burns every day while completely at rest.`
        ]
      };
    }
    case "calorie-calculator": {
      const w = Number(values.weight) || 70;
      const h = Number(values.height) || 175;
      const age = Number(values.age) || 25;
      const bmr = calculateBMR(w, h, age, values.gender || "male");
      const mult = Number(values.activityMultiplier) || 1.375;
      const tdee = calculateTDEE(bmr, mult);
      return {
        primaryLabel: "Maintenance Calories (TDEE)",
        primaryResult: `${tdee.maintenance.toLocaleString()} kcal/day`,
        breakdown: [
          { label: "Mild Weight Loss (-0.25 kg/wk)", value: `${tdee.mildWeightLoss} kcal` },
          { label: "Standard Weight Loss (-0.5 kg/wk)", value: `${tdee.weightLoss} kcal`, highlight: true },
          { label: "Mild Weight Gain (+0.25 kg/wk)", value: `${tdee.mildWeightGain} kcal` }
        ],
        steps: [
          `BMR calculated: ${bmr} kcal/day.`,
          `Multiplied by chosen activity factor (${mult}) to derive Total Daily Energy Expenditure (TDEE).`
        ]
      };
    }
    case "ideal-weight-calculator": {
      const h = Number(values.height) || 175;
      const gender = values.gender || "male";
      const res = calculateIdealWeight(h, gender);
      return {
        primaryLabel: "Ideal Body Weight (Devine)",
        primaryResult: `${res.idealWeightKg} kg`,
        breakdown: [
          { label: "Weight in Pounds", value: `${res.idealWeightLbs} lbs` },
          { label: "Healthy BMI Window (18.5 - 24.9)", value: `${(18.5 * Math.pow(h / 100, 2)).toFixed(1)} - ${(24.9 * Math.pow(h / 100, 2)).toFixed(1)} kg` }
        ],
        steps: [
          `Based on Dr. B.J. Devine's clinical formula widely adopted in pharmacokinetics.`,
          `Height evaluation: ${h} cm (~${(h / 2.54).toFixed(1)} inches).`
        ]
      };
    }
    case "water-intake-calculator": {
      const w = Number(values.weight) || 68;
      const ex = Number(values.exerciseMinutes) || 45;
      const res = calculateWaterIntake(w, ex);
      return {
        primaryLabel: "Recommended Daily Water",
        primaryResult: `${res.litersPerDay} Liters`,
        breakdown: [
          { label: "Equivalent in 250ml Glasses", value: `~${res.glassesPerDay} glasses` },
          { label: "Fluid for Body Mass", value: `${(w * 0.035).toFixed(2)} L` },
          { label: "Hydration for Exercise", value: `${(ex / 30 * 0.35).toFixed(2)} L` }
        ],
        steps: [
          `Base guideline: 35 ml per kg body weight = ${(w * 35).toFixed(0)} ml.`,
          `Added ${(ex / 30 * 350).toFixed(0)} ml replenishment for ${ex} minutes of daily exercise.`
        ]
      };
    }
    // 3. Age & Date
    case "age-calculator": {
      const birth = values.birthDate || "2000-01-01";
      const res = calculateAge(birth);
      return {
        primaryLabel: "Chronological Age",
        primaryResult: `${res.years} Years, ${res.months} Mos, ${res.days} Days`,
        breakdown: [
          { label: "Total Elapsed Days", value: `${res.totalDays.toLocaleString()} days` },
          { label: "Total Elapsed Weeks", value: `${res.totalWeeks.toLocaleString()} weeks` },
          { label: "Days Until Next Birthday", value: `${res.daysUntilNextBirthday} days`, highlight: true }
        ],
        steps: [
          `Calculated exact date delta from ${birth} to current date.`,
          `Accounted for leap years and varying month days.`
        ]
      };
    }
    case "date-difference-calculator":
    case "days-between-dates-calculator": {
      const start = values.startDate || "2025-01-01";
      const end = values.endDate || "2025-12-31";
      const res = calculateDaysBetweenDates(start, end);
      return {
        primaryLabel: "Total Days Between Dates",
        primaryResult: `${res.totalDays.toLocaleString()} Days`,
        breakdown: [
          { label: "Weeks & Days", value: res.weeksAndDays },
          { label: "Total Hours", value: `${(res.totalDays * 24).toLocaleString()} hours` }
        ],
        steps: [
          `Calculated absolute difference between ${start} and ${end}.`
        ]
      };
    }
    case "working-days-calculator": {
      const start = values.startDate || "2025-01-01";
      const end = values.endDate || "2025-01-31";
      const res = calculateWorkingDays(start, end);
      return {
        primaryLabel: "Working Business Days",
        primaryResult: `${res.workingDays} Business Days`,
        breakdown: [
          { label: "Weekend Days Excluded", value: `${res.weekendDays} days` },
          { label: "Total Calendar Days", value: `${res.totalDays} days` }
        ],
        steps: [
          `Scanned date range excluding Saturdays and Sundays.`
        ]
      };
    }
    case "age-difference-calculator": {
      const dob1 = values.dob1 || "1995-01-01";
      const dob2 = values.dob2 || "2000-03-15";
      const res = calculateAgeDifference(dob1, dob2);
      if (!res) {
        return {
          primaryLabel: "Age Difference",
          primaryResult: "Invalid dates",
          breakdown: [],
          steps: ["Enter two valid dates of birth (not in the future)."]
        };
      }
      return {
        primaryLabel: "Age Difference",
        primaryResult: `${res.years} Y, ${res.months} M, ${res.days} D`,
        breakdown: [
          { label: "Older Person", value: `Person ${res.olderPerson}`, highlight: true },
          { label: "Total Days Between", value: `${res.totalDays.toLocaleString()} days` },
          { label: "Total Weeks Between", value: `${res.totalWeeks.toLocaleString()} weeks` }
        ],
        steps: [
          `Person ${res.olderPerson} is older by ${res.years} years, ${res.months} months, and ${res.days} days.`,
          `Calendar-aware difference computed between ${dob1} and ${dob2}.`
        ]
      };
    }
    // 4. Mathematics
    case "percentage-calculator": {
      const val = Number(values.value) || 25;
      const total = Number(values.total) || 200;
      const pct = calculateWhatPercentageIs(val, total);
      return {
        primaryLabel: "Result Percentage",
        primaryResult: `${pct}%`,
        breakdown: [
          { label: "Part Value", value: `${val}` },
          { label: "Whole Total", value: `${total}` },
          { label: "Fraction Equivalent", value: `${val} / ${total}` }
        ],
        steps: [
          `Formula: Percentage = (Part / Total) \xD7 100`,
          `= (${val} / ${total}) \xD7 100 = ${pct}%`
        ]
      };
    }
    case "average-calculator": {
      const raw = String(values.numbers || "10, 20, 30, 40, 50");
      const nums = raw.split(/[\s,]+/).map(Number).filter((n) => !isNaN(n));
      const res = calculateAverage(nums);
      return {
        primaryLabel: "Mean (Average)",
        primaryResult: `${res.mean}`,
        breakdown: [
          { label: "Median", value: `${res.median}` },
          { label: "Total Sum", value: `${res.sum}` },
          { label: "Count of Numbers", value: `${res.count}` },
          { label: "Range (Min - Max)", value: `${res.min} - ${res.max}` }
        ],
        steps: [
          `Summed ${res.count} values: ${res.sum}`,
          `Divided sum by count: ${res.sum} / ${res.count} = ${res.mean}`
        ]
      };
    }
    case "ratio-calculator": {
      const a = Number(values.partA) || 16;
      const b = Number(values.partB) || 24;
      const res = simplifyRatio(a, b);
      return {
        primaryLabel: "Simplified Ratio",
        primaryResult: res.simplified,
        breakdown: [
          { label: "Original Ratio", value: `${a} : ${b}` },
          { label: "Decimal Equivalent", value: `${b !== 0 ? (a / b).toFixed(4) : "N/A"}` }
        ],
        steps: [
          `Found greatest common divisor (GCD) of ${a} and ${b}.`,
          `Divided both terms by GCD to yield irreducible ratio.`
        ]
      };
    }
    case "square-root-calculator": {
      const n = Number(values.number) || 144;
      const res = calculateSquareRoot(n);
      return {
        primaryLabel: "Square Root (\u221Ax)",
        primaryResult: `${res.root}`,
        breakdown: [
          { label: "Squared Value (x\xB2)", value: `${res.square}` },
          { label: "Input Value", value: `${n}` }
        ],
        steps: [
          `Calculated principal square root: \u221A${n} = ${res.root}.`
        ]
      };
    }
    case "percentage-increase-calculator": {
      const original = parseNum(values.originalValue, 200);
      const current = parseNum(values.newValue, 250);
      const res = calculatePercentageIncrease(original, current);
      if (!res.valid) {
        return {
          primaryLabel: "Percentage Change",
          primaryResult: "Undefined",
          breakdown: [{ label: "Reason", value: "Original value cannot be zero", highlight: true }],
          steps: ["Percentage change is undefined when the original value is zero."]
        };
      }
      return {
        primaryLabel: "Percentage Change",
        primaryResult: `${res.percentageChange.toFixed(2)}% ${res.type}`,
        breakdown: [
          { label: "Original Value", value: `${original}` },
          { label: "New Value", value: `${current}` },
          { label: "Absolute Difference", value: `${res.difference}`, highlight: true },
          { label: "Type of Change", value: res.type.charAt(0).toUpperCase() + res.type.slice(1) }
        ],
        steps: [
          `Percentage Change = (${current} \u2212 ${original}) \xF7 |${original}| \xD7 100 = ${res.percentageChange.toFixed(2)}% (${res.type}).`
        ]
      };
    }
    case "fraction-calculator": {
      const numA = Number(values.numeratorA) || 1;
      const denA = Number(values.denominatorA) || 2;
      const numB = Number(values.numeratorB) || 1;
      const denB = Number(values.denominatorB) || 3;
      const operation = values.operation || "add";
      const res = calculateFraction(numA, denA, numB, denB, operation);
      if (!res.valid) {
        return {
          primaryLabel: "Result",
          primaryResult: "Undefined",
          breakdown: [{ label: "Reason", value: "Denominator cannot be zero", highlight: true }],
          steps: ["Fraction arithmetic is undefined when a denominator is zero."]
        };
      }
      const opLabel = { add: "+", subtract: "\u2212", multiply: "\xD7", divide: "\xF7" }[operation];
      return {
        primaryLabel: "Result",
        primaryResult: res.mixed,
        breakdown: [
          { label: "Expression", value: `${numA}/${denA} ${opLabel} ${numB}/${denB}` },
          { label: "Simplified Fraction", value: `${res.numerator}/${res.denominator}`, highlight: true },
          { label: "Mixed Number", value: res.mixed },
          { label: "Decimal Value", value: `${res.decimal}` }
        ],
        steps: [
          `Computed ${numA}/${denA} ${opLabel} ${numB}/${denB} and reduced by GCD to ${res.numerator}/${res.denominator} (${res.decimal}).`
        ]
      };
    }
    // 5. Business
    case "profit-margin-calculator": {
      const cost = Number(values.cost) || 60;
      const rev = Number(values.revenue) || 100;
      const res = calculateProfitMargin(cost, rev);
      return {
        primaryLabel: "Gross Profit Margin",
        primaryResult: `${res.marginPercent}%`,
        breakdown: [
          { label: "Gross Profit", value: `\u20B9${res.grossProfit}`, highlight: true },
          { label: "Markup Percentage", value: `${res.markupPercent}%` },
          { label: "Total Revenue", value: `\u20B9${rev}` }
        ],
        steps: [
          `Gross profit = Revenue - Cost = \u20B9${rev} - \u20B9${cost} = \u20B9${res.grossProfit}.`,
          `Margin % = (Gross Profit / Revenue) \xD7 100 = ${res.marginPercent}%.`,
          `Markup % = (Gross Profit / Cost) \xD7 100 = ${res.markupPercent}%.`
        ]
      };
    }
    case "gst-calculator":
    case "vat-calculator": {
      const amt = Number(values.amount) || 1e3;
      const rate2 = Number(values.rate) || 18;
      const mode = values.mode || "add";
      const res = calculateTax(amt, rate2, mode);
      return {
        primaryLabel: mode === "add" ? "Total with Tax" : "Pre-Tax Base Amount",
        primaryResult: `\u20B9${res.totalAmount}`,
        breakdown: [
          { label: "Net Base Amount", value: `\u20B9${res.baseAmount}` },
          { label: "Tax Amount", value: `\u20B9${res.taxAmount}`, highlight: true },
          { label: "Tax Rate", value: `${rate2}%` }
        ],
        steps: [
          mode === "add" ? `Tax calculated at ${rate2}% on \u20B9${amt} = \u20B9${res.taxAmount}. Total = \u20B9${res.totalAmount}.` : `Extracted ${rate2}% inclusive tax: Base = \u20B9${amt} / (1 + ${rate2}/100) = \u20B9${res.baseAmount}.`
        ]
      };
    }
    case "roi-calculator": {
      const inv = Number(values.investment) || 5e4;
      const ret = Number(values.returned) || 75e3;
      const res = calculateROI(inv, ret);
      return {
        primaryLabel: "Return on Investment (ROI)",
        primaryResult: `${res.roiPercent}%`,
        breakdown: [
          { label: "Net Profit", value: `\u20B9${res.netProfit}`, highlight: true },
          { label: "Return Multiplier", value: `${res.multiplier}x` }
        ],
        steps: [
          `Net Profit = Return - Investment = \u20B9${ret} - \u20B9${inv} = \u20B9${res.netProfit}.`,
          `ROI = (Net Profit / Investment) \xD7 100 = ${res.roiPercent}%.`
        ]
      };
    }
    case "break-even-calculator": {
      const fixed = Number(values.fixedCosts) || 1e5;
      const variable = Number(values.variableCost) || 20;
      const price = Number(values.salePrice) || 50;
      const res = calculateBreakEven(fixed, variable, price);
      return {
        primaryLabel: "Break-Even Units",
        primaryResult: `${res.unitsToBreakEven.toLocaleString()} Units`,
        breakdown: [
          { label: "Break-Even Revenue", value: `\u20B9${res.revenueToBreakEven.toLocaleString()}` },
          { label: "Contribution Margin / Unit", value: `\u20B9${res.contributionMarginPerUnit}` }
        ],
        steps: [
          `Contribution Margin = Price - Variable Cost = \u20B9${price} - \u20B9${variable} = \u20B9${res.contributionMarginPerUnit}.`,
          `Break-Even Units = Fixed Costs / Margin = \u20B9${fixed} / \u20B9${res.contributionMarginPerUnit} = ${res.unitsToBreakEven} units.`
        ]
      };
    }
    case "discount-calculator": {
      const orig = parseNum(values.originalPrice, 1200);
      const disc = parseNum(values.discountPercent, 25);
      const res = calculateDiscount(orig, disc);
      return {
        primaryLabel: "Discounted Price",
        primaryResult: `\u20B9${res.finalPrice}`,
        breakdown: [
          { label: "You Save", value: `\u20B9${res.savings}`, highlight: true },
          { label: "Original List Price", value: `\u20B9${orig}` }
        ],
        steps: [
          `Discount = \u20B9${orig} \xD7 ${disc}% = \u20B9${res.savings}.`,
          `Final Payable = \u20B9${orig} - \u20B9${res.savings} = \u20B9${res.finalPrice}.`
        ]
      };
    }
    // 6. Education
    case "marks-percentage-calculator": {
      const scored = Number(values.marksScored) || 435;
      const total = Number(values.totalMarks) || 500;
      const res = calculateMarksPercentage(scored, total);
      return {
        primaryLabel: "Total Percentage",
        primaryResult: `${res.percentage}%`,
        breakdown: [
          { label: "Letter Grade", value: res.letterGrade, highlight: true },
          { label: "Marks Ratio", value: res.fraction }
        ],
        steps: [
          `Divided marks scored by total: (${scored} / ${total}) \xD7 100 = ${res.percentage}%.`
        ]
      };
    }
    case "cgpa-calculator":
    case "percentage-to-cgpa-calculator": {
      const cgpa = Number(values.cgpa) || 8.4;
      const res = calculateCGPAToPercentage(cgpa);
      return {
        primaryLabel: "Equivalent Percentage",
        primaryResult: `${res.percentage}%`,
        breakdown: [
          { label: "Academic Division", value: res.classification, highlight: true },
          { label: "Evaluation Base Scale", value: "10.0" }
        ],
        steps: [
          `Applied AICTE/CBSE standard conversion: Percentage = CGPA \xD7 9.5`,
          `= ${cgpa} \xD7 9.5 = ${res.percentage}%.`
        ]
      };
    }
    case "exam-score-calculator": {
      const current = Number(values.currentGrade) || 82;
      const target = Number(values.targetGrade) || 85;
      const weight = Number(values.finalWeight) || 30;
      const res = calculateTargetExamScore(current, target, weight);
      return {
        primaryLabel: "Required Final Exam Score",
        primaryResult: `${res.requiredFinalScorePct}%`,
        breakdown: [
          { label: "Feasibility Status", value: res.isAchievable ? "Achievable" : "Exceeds 100%", highlight: true },
          { label: "Current Standing", value: `${current}%` }
        ],
        steps: [
          `Target grade calculation weighted by final exam weighting (${weight}%).`
        ]
      };
    }
    case "grade-calculator": {
      const raw = String(values.componentEntries || "85: 20, 78: 30, 92: 50");
      const targetGrade = Number(values.targetGrade) || 85;
      const components = raw.split(/[,;]/).map((entry) => {
        const parts = entry.trim().split(":");
        if (parts.length !== 2) return null;
        const score = Number(parts[0].trim());
        const weight = Number(parts[1].trim());
        if (isNaN(score) || isNaN(weight) || score < 0 || score > 100 || weight < 0) return null;
        return { score, weight };
      }).filter((c) => c !== null);
      if (components.length === 0) {
        return {
          primaryLabel: "Weighted Grade",
          primaryResult: "No valid components",
          breakdown: [{ label: "Error", value: "Enter components as Score: Weight pairs", highlight: true }],
          steps: ["Enter comma-separated pairs like 85: 20, 78: 30, 92: 50"]
        };
      }
      const totalWeight = components.reduce((sum, c) => sum + c.weight, 0);
      const weightedSum = components.reduce((sum, c) => sum + c.score * c.weight, 0);
      const weightedGrade = totalWeight > 0 ? weightedSum / totalWeight : 0;
      const remainingWeight = 100 - totalWeight;
      const neededOnRemaining = remainingWeight > 0 ? (targetGrade * 100 - weightedSum) / remainingWeight : weightedGrade >= targetGrade ? 0 : -1;
      return {
        primaryLabel: "Weighted Course Grade",
        primaryResult: `${weightedGrade.toFixed(2)}%`,
        breakdown: [
          { label: "Total Weight Entered", value: `${totalWeight}%` },
          { label: "Weighted Score Sum", value: `${weightedSum.toFixed(2)}` },
          { label: "Components Count", value: `${components.length}` },
          { label: "Target Grade", value: `${targetGrade}%`, highlight: true },
          { label: "Needed on Remaining", value: remainingWeight > 0 ? `${neededOnRemaining.toFixed(2)}%` : "All components complete", highlight: true }
        ],
        steps: [
          `Parsed ${components.length} component(s): ${components.map((c) => `${c.score}@${c.weight}%`).join(", ")}.`,
          `Total weight entered: ${totalWeight}%.`,
          `Weighted grade = ${weightedSum.toFixed(2)} \xF7 ${totalWeight} = ${weightedGrade.toFixed(2)}%.`,
          `Remaining weight: ${remainingWeight}%. Needed on remaining to reach ${targetGrade}%: ${remainingWeight > 0 ? neededOnRemaining.toFixed(2) + "%" : "N/A"}.`
        ]
      };
    }
    case "gpa-calculator": {
      const gradingScale = values.gradingScale || "scale-4.0";
      const res = calculateGPAFromEntries(values.courseEntries || "A: 3, B: 4, A: 4, C: 3", gradingScale);
      return {
        primaryLabel: "Grade Point Average (GPA)",
        primaryResult: `${res.gpa} / 4.00`,
        breakdown: [
          { label: "Total Credits", value: `${res.totalCredits}` },
          { label: "Quality Points", value: `${res.qualityPoints}`, highlight: true },
          { label: "Valid Courses", value: `${res.validCourses}` },
          { label: "Percentage Equivalent (4.0)", value: `${res.percentageEquivalent}%` }
        ],
        steps: [
          `GPA = Quality Points (${res.qualityPoints}) \xF7 Total Credits (${res.totalCredits}) = ${res.gpa}.`,
          res.ignoredCourses.length > 0 ? `Ignored unrecognised entries: ${res.ignoredCourses.join(", ")}.` : "All course entries were recognised."
        ]
      };
    }
    case "cgpa-to-percentage-calculator": {
      const cgpa = Number(values.cgpa) || 8.4;
      const scale = values.gradingScale || "scale-10.0-cbse";
      const customMultiplier = Number(values.customMultiplier) || 9.5;
      let multiplier = 9.5;
      let scaleMax = 10;
      let scaleLabel = "CBSE/AICTE 10.0 \xD7 9.5";
      if (scale === "scale-10.0-x10") {
        multiplier = 10;
        scaleLabel = "10.0 \xD7 10";
      } else if (scale === "scale-4.0") {
        multiplier = 100 / 4;
        scaleMax = 4;
        scaleLabel = "4.0 \xD7 25";
      } else if (scale === "scale-7.0") {
        multiplier = 100 / 7;
        scaleMax = 7;
        scaleLabel = "7.0 \xD7 14.29";
      } else if (scale === "scale-5.0") {
        multiplier = 100 / 5;
        scaleMax = 5;
        scaleLabel = "5.0 \xD7 20";
      } else if (scale === "custom") {
        multiplier = customMultiplier;
        scaleLabel = `Custom \xD7 ${customMultiplier}`;
      }
      let percentage;
      if (scale === "scale-4.0" || scale === "scale-7.0" || scale === "scale-5.0") {
        percentage = cgpa / scaleMax * 100;
      } else {
        percentage = cgpa * multiplier;
      }
      percentage = Number(Math.min(100, Math.max(0, percentage)).toFixed(2));
      let classification = "First Class with Distinction";
      if (percentage >= 75) classification = "First Class with Distinction";
      else if (percentage >= 60) classification = "First Class";
      else if (percentage >= 50) classification = "Second Class";
      else if (percentage >= 40) classification = "Pass Class";
      else classification = "Needs Improvement";
      return {
        primaryLabel: "Equivalent Percentage",
        primaryResult: `${percentage}%`,
        breakdown: [
          { label: "CGPA", value: `${cgpa}` },
          { label: "Grading Scale", value: scaleLabel },
          { label: "Multiplier Used", value: `\xD7 ${multiplier.toFixed(2)}` },
          { label: "Academic Classification", value: classification, highlight: true }
        ],
        steps: [
          `Applied conversion: Percentage = ${cgpa} \xD7 ${multiplier.toFixed(2)} = ${percentage}%.`
        ]
      };
    }
    // 7. Conversions
    case "length-converter": {
      const val = parseNum(values.value, 10);
      const from = values.fromUnit || "kilometer";
      const to = values.toUnit || "mile";
      const conv = convertLength(val, from, to);
      return {
        primaryLabel: "Converted Length",
        primaryResult: `${conv} ${to}s`,
        breakdown: [
          { label: "Original Value", value: `${val} ${from}` }
        ],
        steps: [
          `Converted ${val} ${from} through SI meter standard to ${conv} ${to}.`
        ]
      };
    }
    case "weight-converter": {
      const val = parseNum(values.value, 75);
      const from = values.fromUnit || "kilogram";
      const to = values.toUnit || "pound";
      const conv = convertWeight(val, from, to);
      return {
        primaryLabel: "Converted Weight",
        primaryResult: `${conv} ${to}s`,
        breakdown: [
          { label: "Original Value", value: `${val} ${from}` }
        ],
        steps: [
          `Applied precise international avoirdupois conversion.`
        ]
      };
    }
    case "temperature-converter": {
      const val = parseNum(values.value, 100);
      const from = values.fromUnit || "celsius";
      const to = values.toUnit || "fahrenheit";
      const conv = convertTemperature(val, from, to);
      return {
        primaryLabel: "Converted Temperature",
        primaryResult: `${conv}\xB0`,
        breakdown: [
          { label: "Input Value", value: `${val}\xB0 ${from}` }
        ],
        steps: [
          `Applied standard thermodynamic conversion formula.`
        ]
      };
    }
    case "data-storage-converter": {
      const val = parseNum(values.value, 16);
      const from = values.fromUnit || "GB";
      const to = values.toUnit || "MB";
      const conv = convertDataStorage(val, from, to);
      return {
        primaryLabel: "Converted Data Size",
        primaryResult: `${conv.toLocaleString()} ${to}`,
        breakdown: [
          { label: "Original Data Size", value: `${val} ${from}` }
        ],
        steps: [
          `Evaluated in binary storage standard (1024 bytes/KB).`
        ]
      };
    }
    // 8. Everyday Life
    case "tip-calculator": {
      const bill = Number(values.billAmount) || 1500;
      const tipPct = Number(values.tipPercent) || 15;
      const people = Number(values.numPeople) || 3;
      const res = calculateTip(bill, tipPct, people);
      return {
        primaryLabel: "Total Bill with Tip",
        primaryResult: `\u20B9${res.totalWithTip}`,
        breakdown: [
          { label: "Each Person Pays", value: `\u20B9${res.perPersonTotal}`, highlight: true },
          { label: "Total Gratuity Tip", value: `\u20B9${res.tipAmount}` },
          { label: "Tip per Person", value: `\u20B9${res.perPersonTip}` }
        ],
        steps: [
          `Tip calculation: \u20B9${bill} \xD7 ${tipPct}% = \u20B9${res.tipAmount}.`,
          `Total payable = \u20B9${bill} + \u20B9${res.tipAmount} = \u20B9${res.totalWithTip}.`,
          `Split between ${people} guests: \u20B9${res.totalWithTip} / ${people} = \u20B9${res.perPersonTotal} each.`
        ]
      };
    }
    case "split-bill-calculator": {
      const bill = Number(values.billAmount) || 2400;
      const people = Number(values.numPeople) || 4;
      const tipPct = Number(values.tipPercent) || 10;
      const res = calculateTip(bill, tipPct, people);
      return {
        primaryLabel: "Per Person Share",
        primaryResult: `\u20B9${res.perPersonTotal}`,
        breakdown: [
          { label: "Total Split Bill", value: `\u20B9${res.totalWithTip}` },
          { label: "Guest Count", value: `${people} people` }
        ],
        steps: [
          `Divided total (with tip) evenly across ${people} friends.`
        ]
      };
    }
    case "fuel-cost-calculator": {
      const dist = Number(values.distanceKm) || 350;
      const mileage = Number(values.mileageKmPerLiter) || 16;
      const price = Number(values.fuelPrice) || 102;
      const res = calculateFuelCost(dist, mileage, price);
      return {
        primaryLabel: "Estimated Fuel Expense",
        primaryResult: `\u20B9${res.totalFuelCost.toLocaleString()}`,
        breakdown: [
          { label: "Total Fuel Required", value: `${res.totalFuelLiters} Liters` },
          { label: "Travel Cost per Kilometer", value: `\u20B9${res.costPerKm.toFixed(2)} / km` }
        ],
        steps: [
          `Liters required = Distance / Mileage = ${dist} km / ${mileage} km/L = ${res.totalFuelLiters} L.`,
          `Total cost = ${res.totalFuelLiters} L \xD7 \u20B9${price}/L = \u20B9${res.totalFuelCost.toLocaleString()}.`
        ]
      };
    }
    case "electricity-bill-calculator": {
      const watts = Number(values.powerWatts) || 1500;
      const hrs = Number(values.hoursPerDay) || 8;
      const rate2 = Number(values.costPerKwh) || 7.5;
      const res = calculateElectricityCost(watts, hrs, rate2);
      return {
        primaryLabel: "Monthly Electricity Cost",
        primaryResult: `\u20B9${res.monthlyCost.toLocaleString()}`,
        breakdown: [
          { label: "Monthly Energy Consumed", value: `${res.monthlyKwh} kWh (Units)` },
          { label: "Daily Energy Consumed", value: `${res.dailyKwh} kWh` },
          { label: "Annual Estimated Cost", value: `\u20B9${res.yearlyCost.toLocaleString()}` }
        ],
        steps: [
          `Daily consumption = (${watts} W \xD7 ${hrs} hrs) / 1000 = ${res.dailyKwh} kWh.`,
          `Monthly energy (30 days) = ${res.monthlyKwh} units.`,
          `Monthly expense = ${res.monthlyKwh} units \xD7 \u20B9${rate2} = \u20B9${res.monthlyCost.toLocaleString()}.`
        ]
      };
    }
    case "time-calculator": {
      const h1 = Number(values.hours1) || 0;
      const m1 = Number(values.minutes1) || 0;
      const s1 = Number(values.seconds1) || 0;
      const operation = values.operation || "add";
      const h2 = Number(values.hours2) || 0;
      const m2 = Number(values.minutes2) || 0;
      const s2 = Number(values.seconds2) || 0;
      const res = calculateTimeDuration(h1, m1, s1, operation, h2, m2, s2);
      return {
        primaryLabel: "Resulting Time",
        primaryResult: res.formatted,
        breakdown: [
          { label: "Total Seconds", value: `${res.resultSeconds.toLocaleString()} seconds` },
          { label: "Total Minutes", value: `${res.totalMinutes} minutes` },
          { label: "Total Hours", value: `${res.totalHours} hours` },
          { label: "Operation", value: operation.charAt(0).toUpperCase() + operation.slice(1) }
        ],
        steps: [
          `Converted both durations to seconds, ${operation}ed them, and converted back to HH:MM:SS.`
        ]
      };
    }
    case "hours-calculator": {
      const startTime = values.startTime || "09:00";
      const endTime = values.endTime || "17:00";
      const breakMinutes = Number(values.breakMinutes) || 30;
      const res = calculateHoursBetween(startTime, endTime, breakMinutes);
      return {
        primaryLabel: "Net Duration",
        primaryResult: `${res.formatted} hours`,
        breakdown: [
          { label: "Start Time", value: startTime },
          { label: "End Time", value: endTime },
          { label: "Break Deducted", value: `${res.breakMinutes} minutes` },
          { label: "Gross Duration", value: `${res.rawDurationMinutes} minutes` },
          { label: "Net Duration (decimal)", value: `${res.durationHours} hours`, highlight: true }
        ],
        steps: [
          `Raw duration = ${res.rawDurationMinutes} minutes; after ${res.breakMinutes} minutes break = ${res.durationMinutes} minutes (${res.durationHours} hours).`
        ]
      };
    }
    case "fuel-mileage-calculator": {
      const distance = Number(values.distanceKm) || 350;
      const fuel = Number(values.fuelConsumed) || 22;
      const price = Number(values.fuelPrice) || 102;
      const res = calculateFuelMileage(distance, fuel, price);
      return {
        primaryLabel: "Fuel Mileage",
        primaryResult: `${res.kmPerLiter} km/L`,
        breakdown: [
          { label: "Fuel Consumption", value: `${res.litersPer100Km} L / 100 km` },
          { label: "Total Fuel Cost", value: `\u20B9${res.totalCost.toLocaleString()}` },
          { label: "Cost per Kilometre", value: `\u20B9${res.costPerKm} / km`, highlight: true }
        ],
        steps: [
          `Mileage = ${distance} km \xF7 ${fuel} L = ${res.kmPerLiter} km/L.`,
          `Consumption = (${fuel} \xF7 ${distance}) \xD7 100 = ${res.litersPer100Km} L/100km.`,
          `Cost per km = \u20B9${res.totalCost.toLocaleString()} \xF7 ${distance} km = \u20B9${res.costPerKm} / km.`
        ]
      };
    }
    case "scientific-calculator": {
      const expression = String(values.expression || "sin(30) + log(100)");
      const angleMode = values.angleMode || "DEG";
      try {
        const result = evaluateExpression(expression, angleMode);
        return {
          primaryLabel: "Result",
          primaryResult: `${Number(result.toFixed(6))}`,
          breakdown: [
            { label: "Expression", value: expression },
            { label: "Angle Mode", value: angleMode },
            { label: "Computed Value", value: `${Number(result.toFixed(6))}`, highlight: true }
          ],
          steps: [`Parsed expression: ${expression}`, `Angle mode: ${angleMode}`, `Evaluated result: ${Number(result.toFixed(6))}`]
        };
      } catch {
        return {
          primaryLabel: "Result",
          primaryResult: "Invalid expression",
          breakdown: [{ label: "Error", value: "Check syntax and domain constraints", highlight: true }],
          steps: ["Enter a valid mathematical expression (e.g., sin(30) + log(100))."]
        };
      }
    }
    case "probability-calculator": {
      const mode = values.mode || "single";
      try {
        const res = calculateProbability(mode, values);
        return res;
      } catch {
        return {
          primaryLabel: "Result",
          primaryResult: "Error",
          breakdown: [{ label: "Error", value: "Check input ranges (0\u20131 for probabilities, 0 \u2264 r \u2264 n)", highlight: true }],
          steps: ["Enter valid probability values and parameters."]
        };
      }
    }
    case "lcm-gcd-calculator": {
      const raw = String(values.numbers || "12, 18");
      const nums = raw.split(/[\s,]+/).map(Number).filter((n) => !isNaN(n) && Number.isInteger(n) && n > 0);
      const operation = values.operation || "both";
      if (nums.length < 2) {
        return {
          primaryLabel: "Result",
          primaryResult: "Enter \u2265 2 positive integers",
          breakdown: [{ label: "Error", value: "At least two positive integers required", highlight: true }],
          steps: ["Enter two or more positive integers separated by commas or spaces."]
        };
      }
      const g = calculateGCDMulti(nums);
      const l = calculateLCMMulti(nums);
      if (operation === "gcd only") {
        return {
          primaryLabel: "GCD (HCF/GCF)",
          primaryResult: `${g}`,
          breakdown: [
            { label: "Numbers", value: nums.join(", ") },
            { label: "Greatest Common Divisor", value: `${g}`, highlight: true }
          ],
          steps: [`Computed GCD of ${nums.join(", ")} using the Euclidean algorithm.`]
        };
      }
      if (operation === "lcm only") {
        return {
          primaryLabel: "LCM",
          primaryResult: `${l}`,
          breakdown: [
            { label: "Numbers", value: nums.join(", ") },
            { label: "Least Common Multiple", value: `${l}`, highlight: true }
          ],
          steps: [`Computed LCM of ${nums.join(", ")}.`]
        };
      }
      return {
        primaryLabel: "GCD & LCM",
        primaryResult: `GCD: ${g} | LCM: ${l}`,
        breakdown: [
          { label: "Numbers", value: nums.join(", ") },
          { label: "GCD", value: `${g}`, highlight: true },
          { label: "LCM", value: `${l}`, highlight: true },
          { label: "Verification (GCD \xD7 LCM = a \xD7 b)", value: nums.length === 2 ? `${g * l} = ${nums[0] * nums[1]}` : "N/A (multi-number)" }
        ],
        steps: [`GCD of ${nums.join(", ")} = ${g} (Euclidean algorithm).`, `LCM of ${nums.join(", ")} = ${l}.`]
      };
    }
    case "statistics-calculator": {
      const raw = String(values.numbers || "2, 4, 4, 4, 5, 5, 7, 9");
      const nums = raw.split(/[\s,]+/).map(Number).filter((n) => !isNaN(n));
      const datasetType = values.datasetType || "sample";
      if (nums.length === 0) {
        return {
          primaryLabel: "Result",
          primaryResult: "No data",
          breakdown: [{ label: "Error", value: "Enter at least one number", highlight: true }],
          steps: ["Enter comma- or space-separated numbers."]
        };
      }
      try {
        const res = calculateStatistics(nums, datasetType);
        const modeLabel = res.mode.length > 0 ? res.mode.join(", ") : "No mode";
        return {
          primaryLabel: "Mean (Average)",
          primaryResult: `${res.mean}`,
          breakdown: [
            { label: "Count", value: `${res.count}` },
            { label: "Sum", value: `${res.sum}` },
            { label: "Median", value: `${res.median}` },
            { label: "Mode", value: modeLabel },
            { label: "Min", value: `${res.min}` },
            { label: "Max", value: `${res.max}` },
            { label: "Range", value: `${res.range}` },
            { label: `Variance (${datasetType})`, value: `${res.variance}`, highlight: true },
            { label: "Std. Deviation", value: `${res.stdDev}` },
            { label: "Q1", value: `${res.q1}` },
            { label: "Q3", value: `${res.q3}` }
          ],
          steps: [
            `Dataset: ${nums.join(", ")} (n = ${res.count})`,
            `Mean = \u03A3x / n = ${res.sum} / ${res.count} = ${res.mean}`,
            `Variance (${datasetType}) = ${res.variance}`,
            `Std. Deviation = \u221A${res.variance} = ${res.stdDev}`
          ]
        };
      } catch {
        return {
          primaryLabel: "Result",
          primaryResult: "Error",
          breakdown: [{ label: "Error", value: "Enter valid numeric values", highlight: true }],
          steps: ["Enter comma- or space-separated numbers."]
        };
      }
    }
    case "quadratic-equation-calculator": {
      const a = parseNum(values.a, 1);
      const b = parseNum(values.b, -5);
      const c = parseNum(values.c, 6);
      try {
        const res = calculateQuadratic(a, b, c);
        return {
          primaryLabel: "Roots (x\u2081, x\u2082)",
          primaryResult: res.roots.join(", "),
          breakdown: [
            { label: "a", value: `${a}` },
            { label: "b", value: `${b}` },
            { label: "c", value: `${c}` },
            { label: "Discriminant (D)", value: `${res.discriminant}`, highlight: true },
            { label: "Nature of Roots", value: res.nature },
            { label: "Vertex (h, k)", value: `(${res.vertex.h}, ${res.vertex.k})` },
            { label: "Axis of Symmetry", value: `x = ${res.axisOfSymmetry}` }
          ],
          steps: [
            `Equation: ${a}x\xB2 + ${b}x + ${c} = 0`,
            `Discriminant D = b\xB2 \u2212 4ac = ${b}\xB2 \u2212 4(${a})(${c}) = ${res.discriminant}`,
            `Roots: x = (\u2212b \xB1 \u221AD) / (2a) = ${res.roots.join(", ")}`
          ]
        };
      } catch {
        return {
          primaryLabel: "Result",
          primaryResult: "Error",
          breakdown: [{ label: "Error", value: "a cannot be 0 for a quadratic equation", highlight: true }],
          steps: ["Enter non-zero coefficient a and valid numbers for b and c."]
        };
      }
    }
    // ==========================================================================
    // 9. Finance — EPF Calculator
    // ==========================================================================
    case "epf-calculator": {
      const basic = Number(values.monthlyBasic) || 0;
      const da = Number(values.dearnessAllowance) || 0;
      const empPct = Number(values.employeeContributionPct) || 12;
      const erPct = Number(values.employerContributionPct) || 12;
      const balance = Number(values.currentEpfBalance) || 0;
      const rate2 = Number(values.annualInterestRate) || 8.25;
      const years = Number(values.remainingYears) || 0;
      const res = calculateEPF(basic, da, empPct, erPct, balance, rate2, years);
      return {
        primaryLabel: "Estimated Retirement Corpus",
        primaryResult: `\u20B9${Math.round(res.retirementCorpus).toLocaleString("en-IN")}`,
        breakdown: [
          { label: "Monthly Basic + DA", value: `\u20B9${Math.round(res.monthlyBase).toLocaleString("en-IN")}` },
          { label: "Employee Monthly Contribution", value: `\u20B9${Math.round(res.employeeMonthly).toLocaleString("en-IN")}` },
          { label: "Employer Monthly Contribution", value: `\u20B9${Math.round(res.employerMonthly).toLocaleString("en-IN")}` },
          { label: "Total Employee Contribution", value: `\u20B9${Math.round(res.employeeTotal).toLocaleString("en-IN")}` },
          { label: "Total Employer Contribution", value: `\u20B9${Math.round(res.employerTotal).toLocaleString("en-IN")}` },
          { label: "Interest Earned", value: `\u20B9${Math.round(res.totalInterest).toLocaleString("en-IN")}`, highlight: true }
        ],
        steps: [
          `Monthly contribution base (Basic + DA): \u20B9${Math.round(res.monthlyBase).toLocaleString("en-IN")}.`,
          `Employee contribution at ${empPct}% = \u20B9${Math.round(res.employeeMonthly).toLocaleString("en-IN")}; employer at ${erPct}% = \u20B9${Math.round(res.employerMonthly).toLocaleString("en-IN")}.`,
          `Total monthly contribution: \u20B9${Math.round(res.totalMonthly).toLocaleString("en-IN")} across ${Math.round(years * 12)} months.`,
          `Future value of the current balance at ${rate2}%: \u20B9${Math.round(res.futureValueBalance).toLocaleString("en-IN")}.`,
          `Future value of monthly contributions: \u20B9${Math.round(res.futureValueContributions).toLocaleString("en-IN")}.`,
          `Estimated retirement corpus = \u20B9${Math.round(res.retirementCorpus).toLocaleString("en-IN")}.`
        ]
      };
    }
    // ==========================================================================
    // 9. Finance — PF Calculator
    // ==========================================================================
    case "pf-calculator": {
      const salary = Number(values.monthlySalary) || 0;
      const empPct = Number(values.employeeContributionPct) || 12;
      const erPct = Number(values.employerContributionPct) || 12;
      const existing = Number(values.existingBalance) || 0;
      const rate2 = Number(values.interestRate) || 7.5;
      const years = Number(values.durationYears) || 0;
      const res = calculatePF(salary, empPct, erPct, existing, rate2, years);
      return {
        primaryLabel: "Total Accumulated Amount",
        primaryResult: `\u20B9${Math.round(res.totalAccumulated).toLocaleString("en-IN")}`,
        breakdown: [
          { label: "Employee Monthly Contribution", value: `\u20B9${Math.round(res.employeeMonthly).toLocaleString("en-IN")}` },
          { label: "Employer Monthly Contribution", value: `\u20B9${Math.round(res.employerMonthly).toLocaleString("en-IN")}` },
          { label: "Total Contribution", value: `\u20B9${Math.round(res.totalContribution).toLocaleString("en-IN")}` },
          { label: "Interest Earned", value: `\u20B9${Math.round(res.totalInterest).toLocaleString("en-IN")}`, highlight: true }
        ],
        steps: [
          `Monthly contribution base: \u20B9${Math.round(res.monthlySalary).toLocaleString("en-IN")}.`,
          `Employee contribution at ${empPct}% = \u20B9${Math.round(res.employeeMonthly).toLocaleString("en-IN")}; employer at ${erPct}% = \u20B9${Math.round(res.employerMonthly).toLocaleString("en-IN")}.`,
          `Total contributions over ${years} years: \u20B9${Math.round(res.totalContribution).toLocaleString("en-IN")}.`,
          `Future value of the existing balance: \u20B9${Math.round(res.futureValueBalance).toLocaleString("en-IN")}.`,
          `Future value of contributions: \u20B9${Math.round(res.futureValueContributions).toLocaleString("en-IN")}.`,
          `Total accumulated = \u20B9${Math.round(res.totalAccumulated).toLocaleString("en-IN")}.`
        ]
      };
    }
    // ==========================================================================
    // 9. Finance — Gratuity Calculator
    // ==========================================================================
    case "gratuity-calculator": {
      const basic = Number(values.lastBasic) || 0;
      const da = Number(values.dearnessAllowance) || 0;
      const years = Number(values.yearsOfService) || 0;
      const res = calculateGratuity(basic, da, years);
      if (!res.eligible) {
        return {
          primaryLabel: "Estimated Gratuity",
          primaryResult: "Not eligible (under 5 years)",
          breakdown: [
            { label: "Completed Years of Service", value: `${res.completedYears} year(s)` },
            { label: "Eligibility", value: "Minimum 5 completed years required", highlight: true }
          ],
          steps: [
            "The Payment of Gratuity Act, 1972 requires at least 5 completed years of continuous service.",
            `You entered ${years} years, which is ${res.completedYears} completed year(s).`
          ]
        };
      }
      return {
        primaryLabel: "Estimated Gratuity Amount",
        primaryResult: `\u20B9${Math.round(res.statutoryCappedGratuity).toLocaleString("en-IN")}`,
        breakdown: [
          { label: "Last Drawn Basic + DA", value: `\u20B9${Math.round(res.eligibleSalary).toLocaleString("en-IN")}` },
          { label: "Completed Years of Service", value: `${res.completedYears} years` },
          { label: "15 Days\u2019 Wage (Basic + DA \xD7 15/26)", value: `\u20B9${Math.round(res.fifteenDaysWage).toLocaleString("en-IN")}` },
          { label: "Statutory Ceiling", value: "\u20B920,00,000" },
          { label: "Tax-exempt Gratuity", value: `\u20B9${Math.round(res.exemptGratuity).toLocaleString("en-IN")}`, highlight: true },
          { label: "Taxable Gratuity", value: `\u20B9${Math.round(res.taxableGratuity).toLocaleString("en-IN")}` }
        ],
        steps: [
          "Gratuity = (Basic + DA) \xD7 15/26 \xD7 completed years of service.",
          `Eligible salary = \u20B9${Math.round(res.eligibleSalary).toLocaleString("en-IN")}.`,
          `15 days\u2019 wage = \u20B9${Math.round(res.eligibleSalary).toLocaleString("en-IN")} \xD7 15/26 = \u20B9${Math.round(res.fifteenDaysWage).toLocaleString("en-IN")}.`,
          `Gratuity = \u20B9${Math.round(res.fifteenDaysWage).toLocaleString("en-IN")} \xD7 ${res.completedYears} = \u20B9${Math.round(res.gratuityAmount).toLocaleString("en-IN")}.`,
          `Statutory ceiling of \u20B920,00,000 applied \u2192 \u20B9${Math.round(res.statutoryCappedGratuity).toLocaleString("en-IN")}.`
        ]
      };
    }
    // ==========================================================================
    // 9. Finance — PPF Calculator
    // ==========================================================================
    case "ppf-calculator": {
      const annual = Number(values.annualInvestment) || 15e4;
      const years = Number(values.investmentPeriod) || 15;
      const rate2 = Number(values.interestRate) || 7.1;
      const res = calculatePPF(annual, years, rate2);
      return {
        primaryLabel: "Estimated Maturity Amount",
        primaryResult: `\u20B9${Math.round(res.maturityAmount).toLocaleString("en-IN")}`,
        breakdown: [
          { label: "Annual Investment", value: `\u20B9${Math.round(res.annualInvestment).toLocaleString("en-IN")}` },
          { label: "Investment Period", value: `${res.years} years` },
          { label: "Total Investment", value: `\u20B9${Math.round(res.totalInvestment).toLocaleString("en-IN")}` },
          { label: "Interest Earned", value: `\u20B9${Math.round(res.interestEarned).toLocaleString("en-IN")}`, highlight: true }
        ],
        steps: [
          "PPF interest is compounded annually and credited at the end of each financial year.",
          "Each annual subscription is treated as invested at the start of the financial year (annuity due).",
          `Maturity = P \xD7 [((1 + r)^n \u2212 1) / r] \xD7 (1 + r) = \u20B9${Math.round(res.maturityAmount).toLocaleString("en-IN")}.`
        ]
      };
    }
    // ==========================================================================
    // 9. Finance — NPS Calculator
    // ==========================================================================
    case "nps-calculator": {
      const monthly = Number(values.monthlyContribution) || 5e3;
      const currentAge = Number(values.currentAge) || 30;
      const retirementAge = Number(values.retirementAge) || 60;
      const expectedReturn = Number(values.expectedReturn) || 10;
      const annuityPct = Number(values.annuityAllocationPct) || 40;
      const annuityRate = Number(values.annuityRate) || 6;
      const annuityYears = Number(values.annuityYears) || 25;
      const res = calculateNPS(monthly, currentAge, retirementAge, expectedReturn, annuityPct, annuityRate, annuityYears);
      return {
        primaryLabel: "Estimated Retirement Corpus",
        primaryResult: `\u20B9${Math.round(res.estimatedCorpus).toLocaleString("en-IN")}`,
        breakdown: [
          { label: "Years to Retirement", value: `${res.yearsToRetirement} years` },
          { label: "Total Contribution", value: `\u20B9${Math.round(res.totalContribution).toLocaleString("en-IN")}` },
          { label: "Estimated Interest", value: `\u20B9${Math.round(res.estimatedInterest).toLocaleString("en-IN")}`, highlight: true },
          { label: `Annuity Allocation (${res.annuityAllocationPct}%)`, value: `\u20B9${Math.round(res.annuityAmount).toLocaleString("en-IN")}` },
          { label: "Lump-sum Withdrawal", value: `\u20B9${Math.round(res.lumpSumAmount).toLocaleString("en-IN")}` },
          { label: "Estimated Monthly Pension", value: `\u20B9${Math.round(res.monthlyPension).toLocaleString("en-IN")}`, highlight: true }
        ],
        steps: [
          `Monthly contribution \u20B9${Math.round(monthly).toLocaleString("en-IN")} for ${res.yearsToRetirement} years = \u20B9${Math.round(res.totalContribution).toLocaleString("en-IN")} invested.`,
          `Corpus accumulated at ${expectedReturn}% p.a. (monthly compounding): \u20B9${Math.round(res.estimatedCorpus).toLocaleString("en-IN")}.`,
          `${res.annuityAllocationPct}% annuitised at ${res.annuityRate}% over ${res.annuityYears} years \u2192 \u20B9${Math.round(res.monthlyPension).toLocaleString("en-IN")} per month.`,
          `Remaining \u20B9${Math.round(res.lumpSumAmount).toLocaleString("en-IN")} is available as a lump sum.`
        ]
      };
    }
    // ==========================================================================
    // 10. Precious Metals — Gold Calculator
    // ==========================================================================
    case "gold-calculator": {
      const weight = Number(values.goldWeight) || 10;
      const purity = Number(values.purity) || 24;
      const rate2 = Number(values.pricePerGram) || 7500;
      const making = Number(values.makingCharges) || 10;
      const wastage = Number(values.wastageCharges) || 2;
      const gst = Number(values.gstRate) || 3;
      const res = calculateGoldJewellery(weight, purity, rate2, making, wastage, gst);
      return {
        primaryLabel: "Estimated Jewellery Price",
        primaryResult: `\u20B9${Math.round(res.finalPrice).toLocaleString("en-IN")}`,
        breakdown: [
          { label: `Gold Rate per Gram (${res.purityLabel})`, value: `\u20B9${Math.round(res.ratePerGram).toLocaleString("en-IN")}` },
          { label: `Gold Value (${res.weightGrams} g)`, value: `\u20B9${Math.round(res.metalValue).toLocaleString("en-IN")}` },
          { label: `Making Charges (${making}%)`, value: `\u20B9${Math.round(res.makingCharges).toLocaleString("en-IN")}` },
          { label: `Wastage (${wastage}%)`, value: `\u20B9${Math.round(res.wastageCharges).toLocaleString("en-IN")}` },
          { label: `GST (${gst}%)`, value: `\u20B9${Math.round(res.gst).toLocaleString("en-IN")}`, highlight: true },
          { label: "Taxable Value", value: `\u20B9${Math.round(res.taxableValue).toLocaleString("en-IN")}` }
        ],
        steps: [
          `Purity adjustment: ${res.purityLabel} = \u20B9${Math.round(rate2).toLocaleString("en-IN")} \xD7 ${res.purityFactor.toFixed(4)} = \u20B9${Math.round(res.ratePerGram).toLocaleString("en-IN")}/g.`,
          `Gold value = ${res.weightGrams} g \xD7 \u20B9${Math.round(res.ratePerGram).toLocaleString("en-IN")} = \u20B9${Math.round(res.metalValue).toLocaleString("en-IN")}.`,
          `Making charges = ${making}% \xD7 \u20B9${Math.round(res.metalValue).toLocaleString("en-IN")} = \u20B9${Math.round(res.makingCharges).toLocaleString("en-IN")}.`,
          `Wastage = ${wastage}% \xD7 \u20B9${Math.round(res.metalValue).toLocaleString("en-IN")} = \u20B9${Math.round(res.wastageCharges).toLocaleString("en-IN")}.`,
          `GST = ${gst}% \xD7 \u20B9${Math.round(res.taxableValue).toLocaleString("en-IN")} = \u20B9${Math.round(res.gst).toLocaleString("en-IN")}.`,
          `Final price = \u20B9${Math.round(res.finalPrice).toLocaleString("en-IN")}.`
        ]
      };
    }
    // ==========================================================================
    // 10. Precious Metals — Silver Calculator
    // ==========================================================================
    case "silver-calculator": {
      const weight = Number(values.silverWeight) || 100;
      const purity = Number(values.purity) || 999;
      const rate2 = Number(values.ratePerGram) || 95;
      const making = Number(values.makingCharges) || 8;
      const gst = Number(values.gstRate) || 3;
      const res = calculateSilverJewellery(weight, purity, rate2, making, gst);
      return {
        primaryLabel: "Estimated Silver Value",
        primaryResult: `\u20B9${Math.round(res.finalPrice).toLocaleString("en-IN")}`,
        breakdown: [
          { label: `Silver Rate per Gram (${res.purityLabel})`, value: `\u20B9${Math.round(res.ratePerGram).toLocaleString("en-IN")}` },
          { label: `Silver Value (${res.weightGrams} g)`, value: `\u20B9${Math.round(res.metalValue).toLocaleString("en-IN")}` },
          { label: `Making Charges (${making}%)`, value: `\u20B9${Math.round(res.makingCharges).toLocaleString("en-IN")}` },
          { label: `GST (${gst}%)`, value: `\u20B9${Math.round(res.gst).toLocaleString("en-IN")}`, highlight: true },
          { label: "Taxable Value", value: `\u20B9${Math.round(res.taxableValue).toLocaleString("en-IN")}` }
        ],
        steps: [
          `Purity adjustment: ${res.purityLabel} = \u20B9${Math.round(rate2).toLocaleString("en-IN")} \xD7 ${res.purityFactor.toFixed(4)} = \u20B9${Math.round(res.ratePerGram).toLocaleString("en-IN")}/g.`,
          `Silver value = ${res.weightGrams} g \xD7 \u20B9${Math.round(res.ratePerGram).toLocaleString("en-IN")} = \u20B9${Math.round(res.metalValue).toLocaleString("en-IN")}.`,
          `Making charges = ${making}% \xD7 \u20B9${Math.round(res.metalValue).toLocaleString("en-IN")} = \u20B9${Math.round(res.makingCharges).toLocaleString("en-IN")}.`,
          `GST = ${gst}% \xD7 \u20B9${Math.round(res.taxableValue).toLocaleString("en-IN")} = \u20B9${Math.round(res.gst).toLocaleString("en-IN")}.`,
          `Final price = \u20B9${Math.round(res.finalPrice).toLocaleString("en-IN")}.`
        ]
      };
    }
    // ==========================================================================
    // 10. Precious Metals — Gold Loan Calculator
    // ==========================================================================
    case "gold-loan-calculator": {
      const weight = Number(values.goldWeight) || 20;
      const purity = Number(values.purity) || 22;
      const rate2 = Number(values.goldRate) || 7500;
      const ltv = Number(values.ltvRatio) || 75;
      const interest = Number(values.interestRate) || 12;
      const months = Number(values.tenureMonths) || 12;
      const res = calculateGoldLoan(weight, purity, rate2, ltv, interest, months);
      return {
        primaryLabel: "Eligible Loan Amount",
        primaryResult: `\u20B9${Math.round(res.eligibleLoanAmount).toLocaleString("en-IN")}`,
        breakdown: [
          { label: "Gold Value (pledged)", value: `\u20B9${Math.round(res.goldValue).toLocaleString("en-IN")}` },
          { label: "Loan-to-Value Ratio", value: `${res.ltvPct}%` },
          { label: "Monthly EMI", value: `\u20B9${Math.round(res.monthlyEmi).toLocaleString("en-IN")}`, highlight: true },
          { label: "Total Interest Payable", value: `\u20B9${Math.round(res.totalInterest).toLocaleString("en-IN")}`, highlight: true },
          { label: "Total Repayment", value: `\u20B9${Math.round(res.totalRepayment).toLocaleString("en-IN")}` }
        ],
        steps: [
          `Purity-adjusted rate: ${res.purityLabel} = \u20B9${Math.round(res.ratePerGram).toLocaleString("en-IN")}/g.`,
          `Gold value = ${weight} g \xD7 \u20B9${Math.round(res.ratePerGram).toLocaleString("en-IN")} = \u20B9${Math.round(res.goldValue).toLocaleString("en-IN")}.`,
          `Eligible loan = \u20B9${Math.round(res.goldValue).toLocaleString("en-IN")} \xD7 ${res.ltvPct}% = \u20B9${Math.round(res.eligibleLoanAmount).toLocaleString("en-IN")}.`,
          `EMI at ${interest}% p.a. for ${months} months = \u20B9${Math.round(res.monthlyEmi).toLocaleString("en-IN")}.`
        ]
      };
    }
    // ==========================================================================
    // 10. Precious Metals — Gold Rate Calculator
    // ==========================================================================
    case "gold-rate-calculator": {
      const base = Number(values.baseRate24k) || 7500;
      const purity = Number(values.purity) || 22;
      const weight = Number(values.weight) || 10;
      const res = calculateGoldRate(base, purity, weight);
      return {
        primaryLabel: "Estimated Gold Value",
        primaryResult: `\u20B9${Math.round(res.totalValue).toLocaleString("en-IN")}`,
        breakdown: [
          { label: "24K Rate per Gram", value: `\u20B9${Math.round(res.rate24k).toLocaleString("en-IN")}` },
          { label: "22K Rate per Gram", value: `\u20B9${Math.round(res.rate22k).toLocaleString("en-IN")}`, highlight: true },
          { label: "18K Rate per Gram", value: `\u20B9${Math.round(res.rate18k).toLocaleString("en-IN")}` },
          { label: "14K Rate per Gram", value: `\u20B9${Math.round(res.rate14k).toLocaleString("en-IN")}` },
          { label: `Selected ${res.selectedPurity}K Value (${weight} g)`, value: `\u20B9${Math.round(res.totalValue).toLocaleString("en-IN")}`, highlight: true },
          { label: "22K per Sovereign (8 g)", value: `\u20B9${Math.round(res.sovereign8g22k).toLocaleString("en-IN")}` }
        ],
        steps: [
          `24K base rate entered by you: \u20B9${Math.round(res.baseRate24k).toLocaleString("en-IN")}/g.`,
          `22K = \u20B9${Math.round(base).toLocaleString("en-IN")} \xD7 22/24 = \u20B9${Math.round(res.rate22k).toLocaleString("en-IN")}/g.`,
          `18K = \u20B9${Math.round(base).toLocaleString("en-IN")} \xD7 18/24 = \u20B9${Math.round(res.rate18k).toLocaleString("en-IN")}/g.`,
          `14K = \u20B9${Math.round(base).toLocaleString("en-IN")} \xD7 14/24 = \u20B9${Math.round(res.rate14k).toLocaleString("en-IN")}/g.`,
          `Total value = ${weight} g \xD7 \u20B9${Math.round(res.selectedRatePerGram).toLocaleString("en-IN")} = \u20B9${Math.round(res.totalValue).toLocaleString("en-IN")}.`
        ]
      };
    }
    // ==========================================================================
    // 11. Health — Maintenance Calories Calculator
    // ==========================================================================
    case "maintenance-calories-calculator": {
      const w = Number(values.weight) || 70;
      const h = Number(values.height) || 175;
      const age = Number(values.age) || 25;
      const gender = values.gender || "male";
      const mult = Number(values.activityMultiplier) || 1.375;
      const res = calculateMaintenanceCalories(w, h, age, gender, mult);
      return {
        primaryLabel: "Maintenance Calories (TDEE)",
        primaryResult: `${res.maintenance.toLocaleString("en-IN")} kcal/day`,
        breakdown: [
          { label: "Basal Metabolic Rate (BMR)", value: `${res.bmr.toLocaleString("en-IN")} kcal/day` },
          { label: "Activity Multiplier", value: `${res.activityMultiplier}\xD7` },
          { label: "Weight Loss (\u22120.5 kg/week)", value: `${res.weightLoss.toLocaleString("en-IN")} kcal`, highlight: true },
          { label: "Mild Weight Loss (\u22120.25 kg/week)", value: `${res.mildWeightLoss.toLocaleString("en-IN")} kcal` },
          { label: "Mild Weight Gain (+0.25 kg/week)", value: `${res.mildWeightGain.toLocaleString("en-IN")} kcal` },
          { label: "Weight Gain (+0.5 kg/week)", value: `${res.weightGain.toLocaleString("en-IN")} kcal` }
        ],
        steps: [
          `BMR (Mifflin-St Jeor, ${gender}) = ${res.bmr.toLocaleString("en-IN")} kcal/day.`,
          `TDEE = BMR \xD7 ${res.activityMultiplier} = ${res.maintenance.toLocaleString("en-IN")} kcal/day.`,
          `Weight loss target = TDEE \u2212 500 = ${res.weightLoss.toLocaleString("en-IN")} kcal/day.`,
          `Weight gain target = TDEE + 500 = ${res.weightGain.toLocaleString("en-IN")} kcal/day.`
        ]
      };
    }
    // ==========================================================================
    // 12. Age & Date — Experience Calculator
    // ==========================================================================
    case "experience-calculator": {
      const start = values.startDate || "";
      const status = values.employmentStatus || "currently-employed";
      const end = values.endDate || "";
      const additionalRaw = String(values.additionalPeriods || "").trim();
      const periods = [];
      if (start) {
        periods.push({ start, end: status === "left" && end ? end : "" });
      }
      if (additionalRaw) {
        for (const entry of additionalRaw.split(/[,;]/)) {
          const parts = entry.split(":").map((s) => s.trim());
          if (parts.length === 2 && parts[0] && parts[1]) {
            periods.push({ start: parts[0], end: parts[1] });
          }
        }
      }
      if (periods.length === 0) {
        return {
          primaryLabel: "Total Work Experience",
          primaryResult: "Enter your employment dates",
          breakdown: [{ label: "Hint", value: "Add a start date and optional additional periods", highlight: true }],
          steps: ["Enter your employment start date, or add periods as start:end pairs."]
        };
      }
      const res = calculateExperience(periods);
      return {
        primaryLabel: "Total Work Experience",
        primaryResult: `${res.years} years, ${res.months} months, ${res.days} days`,
        breakdown: [
          { label: "Total Days", value: `${res.totalDays.toLocaleString("en-IN")} days` },
          { label: "Total Weeks", value: `${res.totalWeeks.toLocaleString("en-IN")} weeks` },
          { label: "Continuous Spans (overlaps merged)", value: `${res.mergedCount}` },
          ...res.spans.slice(0, 4).map((span) => ({
            label: `${span.start} \u2192 ${span.end}`,
            value: `${span.days} days`
          }))
        ],
        steps: [
          `Parsed ${periods.length} employment period(s).`,
          `Overlapping periods merged into ${res.mergedCount} continuous span(s).`,
          `Total elapsed working days = ${res.totalDays.toLocaleString("en-IN")} (${res.totalWeeks.toLocaleString("en-IN")} weeks).`,
          `Converted to ${res.years} years, ${res.months} months and ${res.days} days (30-day months).`
        ]
      };
    }
    // ==========================================================================
    // 13. Competitive Exams — JEE Main Marks Calculator
    // ==========================================================================
    case "jee-main-marks-calculator": {
      const marksCorrect = Number(values.marksCorrect) || 4;
      const marksIncorrect = Number(values.marksIncorrect) || -1;
      const q = Number(values.questionsPerSubject) || 25;
      const responses = [
        { name: "Physics", correct: Number(values.physicsCorrect) || 0, incorrect: Number(values.physicsIncorrect) || 0, unattempted: Number(values.physicsUnattempted) || 0 },
        { name: "Chemistry", correct: Number(values.chemistryCorrect) || 0, incorrect: Number(values.chemistryIncorrect) || 0, unattempted: Number(values.chemistryUnattempted) || 0 },
        { name: "Mathematics", correct: Number(values.mathsCorrect) || 0, incorrect: Number(values.mathsIncorrect) || 0, unattempted: Number(values.mathsUnattempted) || 0 }
      ];
      const res = calculateExamScore(responses, marksCorrect, marksIncorrect, q);
      return {
        primaryLabel: "Estimated Total Marks",
        primaryResult: `${res.totalMarks} / ${res.maxMarks}`,
        breakdown: [
          ...res.subjects.map((s) => ({ label: `${s.name} (${s.correct} correct, ${s.incorrect} wrong)`, value: `${s.marks} marks`, highlight: true })),
          { label: "Total Correct / Incorrect", value: `${res.totalCorrect} / ${res.totalIncorrect}` },
          { label: "Percentage of Maximum", value: `${res.percentage}%` }
        ],
        steps: [
          `Marks = correct \xD7 ${marksCorrect} + incorrect \xD7 ${marksIncorrect}.`,
          ...res.subjects.map((s) => `${s.name}: ${s.correct} \xD7 ${marksCorrect} + ${s.incorrect} \xD7 ${marksIncorrect} = ${s.marks} marks.`),
          `Total = ${res.totalMarks} out of ${res.maxMarks} (${res.percentage}%).`
        ]
      };
    }
    // ==========================================================================
    // 13. Competitive Exams — JEE Advanced Marks Calculator
    // ==========================================================================
    case "jee-advanced-marks-calculator": {
      const mc = Number(values.marksCorrect) || 4;
      const mi = Number(values.marksIncorrect) || -2;
      const partial = Number(values.partialMarks) || 0;
      const q = Number(values.questionsPerSubject) || 18;
      const papers = [
        {
          paper: "Paper 1",
          subjects: [
            { name: "Physics", correct: Number(values.p1PhysicsCorrect) || 0, incorrect: Number(values.p1PhysicsIncorrect) || 0 },
            { name: "Chemistry", correct: Number(values.p1ChemistryCorrect) || 0, incorrect: Number(values.p1ChemistryIncorrect) || 0 },
            { name: "Mathematics", correct: Number(values.p1MathsCorrect) || 0, incorrect: Number(values.p1MathsIncorrect) || 0 }
          ],
          partialCorrect: Number(values.p1PartialCorrect) || 0
        },
        {
          paper: "Paper 2",
          subjects: [
            { name: "Physics", correct: Number(values.p2PhysicsCorrect) || 0, incorrect: Number(values.p2PhysicsIncorrect) || 0 },
            { name: "Chemistry", correct: Number(values.p2ChemistryCorrect) || 0, incorrect: Number(values.p2ChemistryIncorrect) || 0 },
            { name: "Mathematics", correct: Number(values.p2MathsCorrect) || 0, incorrect: Number(values.p2MathsIncorrect) || 0 }
          ],
          partialCorrect: Number(values.p2PartialCorrect) || 0
        }
      ];
      const res = calculateAdvancedExamScore(papers, mc, mi, partial, q);
      return {
        primaryLabel: "Estimated Combined Score",
        primaryResult: `${res.totalMarks} / ${res.maxMarks}`,
        breakdown: [
          ...res.papers.map((p) => ({ label: `${p.paper} Total`, value: `${p.totalMarks} marks`, highlight: true })),
          ...res.subjectTotals.map((s) => ({ label: `${s.name} (both papers)`, value: `${s.marks} marks` })),
          { label: "Percentage of Maximum", value: `${res.percentage}%` }
        ],
        steps: [
          `Marks = correct \xD7 ${mc} + incorrect \xD7 ${mi}${partial !== 0 ? ` + partial \xD7 ${partial}` : ""}.`,
          ...res.papers.map((p) => `${p.paper}: ${p.totalMarks} marks across ${p.subjects.length} subjects.`),
          `Combined total = ${res.totalMarks} out of ${res.maxMarks} (${res.percentage}%).`
        ]
      };
    }
    // ==========================================================================
    // 13. Competitive Exams — NEET Marks Calculator
    // ==========================================================================
    case "neet-marks-calculator": {
      const mc = Number(values.marksCorrect) || 4;
      const mi = Number(values.marksIncorrect) || -1;
      const responses = [
        { name: "Physics", correct: Number(values.physicsCorrect) || 0, incorrect: Number(values.physicsIncorrect) || 0, unattempted: Number(values.physicsUnattempted) || 0, questions: 50 },
        { name: "Chemistry", correct: Number(values.chemistryCorrect) || 0, incorrect: Number(values.chemistryIncorrect) || 0, unattempted: Number(values.chemistryUnattempted) || 0, questions: 50 },
        { name: "Biology", correct: Number(values.biologyCorrect) || 0, incorrect: Number(values.biologyIncorrect) || 0, unattempted: Number(values.biologyUnattempted) || 0, questions: 100 }
      ];
      const res = calculateExamScore(responses, mc, mi, 50, 720);
      return {
        primaryLabel: "Estimated NEET Score",
        primaryResult: `${res.totalMarks} / 720`,
        breakdown: [
          ...res.subjects.map((s) => ({ label: `${s.name} (${s.correct} correct, ${s.incorrect} wrong)`, value: `${s.marks} marks`, highlight: true })),
          { label: "Total Correct / Incorrect", value: `${res.totalCorrect} / ${res.totalIncorrect}` },
          { label: "Percentage of 720", value: `${res.percentage}%` }
        ],
        steps: [
          `Marks = correct \xD7 ${mc} + incorrect \xD7 ${mi}.`,
          ...res.subjects.map((s) => `${s.name}: ${s.correct} \xD7 ${mc} + ${s.incorrect} \xD7 ${mi} = ${s.marks} marks.`),
          `Total = ${res.totalMarks} out of the official NEET maximum of 720 (${res.percentage}%).`
        ]
      };
    }
    // ==========================================================================
    // 13. Competitive Exams — UPSC Prelims Marks Calculator
    // ==========================================================================
    case "upsc-prelims-marks-calculator": {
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
        primaryLabel: "Estimated GS Paper I Score",
        primaryResult: `${res.gsScore} / ${gsQ * mpq}`,
        breakdown: [
          { label: "GS Paper I Score", value: `${res.gsScore} marks`, highlight: true },
          { label: "CSAT Paper II Score", value: `${res.csatScore} marks` },
          { label: "Combined Score", value: `${res.totalScore} marks` },
          { label: "Negative Mark per Wrong Answer", value: `${res.negativeMarkPerWrong} marks` },
          { label: "CSAT Qualifying Marks (33%)", value: `${res.csatQualifyingMarks} marks` },
          { label: "CSAT Qualifying Status", value: res.csatQualified ? "Qualifying threshold met" : "Below qualifying threshold", highlight: true }
        ],
        steps: [
          `Negative marking per wrong answer = ${mpq} \xD7 ${negPct}% = ${res.negativeMarkPerWrong} marks.`,
          `GS Paper I = ${res.gsCorrect} \xD7 ${mpq} \u2212 ${res.gsIncorrect} \xD7 ${res.negativeMarkPerWrong} = ${res.gsScore} marks.`,
          `CSAT Paper II = ${res.csatCorrect} \xD7 ${mpq} \u2212 ${res.csatIncorrect} \xD7 ${res.negativeMarkPerWrong} = ${res.csatScore} marks.`,
          `CSAT qualifying marks = ${csatQ} \xD7 ${mpq} \xD7 ${qualifyPct}% = ${res.csatQualifyingMarks} marks.`,
          res.csatQualified ? "CSAT score meets the 33% qualifying threshold (provisional only \u2014 official qualification is decided by UPSC)." : "CSAT score is below the 33% qualifying threshold (provisional only \u2014 official qualification is decided by UPSC)."
        ]
      };
    }
    default: {
      return {
        primaryLabel: "Result",
        primaryResult: "0",
        breakdown: [],
        steps: ["Enter values above and click Calculate."]
      };
    }
  }
}

// verify-calc.ts
var failures = 0;
function check(name, actual, expected, tolerance = 0.01) {
  const ok = Math.abs(actual - expected) <= tolerance;
  if (!ok) failures++;
  console.log(`${ok ? "PASS" : "FAIL"} ${name}: got ${actual}, expected ${expected} (\xB1${tolerance})`);
}
function checkEq(name, actual, expected) {
  const ok = actual === expected;
  if (!ok) failures++;
  console.log(`${ok ? "PASS" : "FAIL"} ${name}: got ${String(actual)}, expected ${String(expected)}`);
}
var epf = calculateEPF(25e3, 0, 12, 12, 1e5, 8.25, 25);
check("EPF monthlyBase", epf.monthlyBase, 25e3);
check("EPF employeeMonthly", epf.employeeMonthly, 3e3);
check("EPF totalMonthly", epf.totalMonthly, 6e3);
check("EPF corpus", epf.retirementCorpus, 6765430, 6e3);
check("EPF interest", epf.totalInterest, 5765430, 6e3);
var pf = calculatePF(2e4, 12, 12, 5e4, 7.5, 10);
check("PF employeeMonthly", pf.employeeMonthly, 2400);
check("PF totalContribution", pf.totalContribution, 576e3);
check("PF accumulated", pf.totalAccumulated, 964944, 5e3);
var gr = calculateGratuity(5e4, 1e4, 10);
check("Gratuity salary", gr.eligibleSalary, 6e4);
check("Gratuity 15-day", gr.fifteenDaysWage, 34615.38, 1);
check("Gratuity amount", gr.gratuityAmount, 346153.85, 1);
checkEq("Gratuity eligible", gr.eligible, true);
check("Gratuity taxable", gr.taxableGratuity, 0);
var grIneligible = calculateGratuity(5e4, 0, 4);
checkEq("Gratuity ineligible flag", grIneligible.eligible, false);
check("Gratuity ineligible amount", grIneligible.gratuityAmount, 0);
var ppf = calculatePPF(15e4, 15, 7.1);
check("PPF total investment", ppf.totalInvestment, 225e4);
check("PPF maturity", ppf.maturityAmount, 4068330, 5e3);
var nps = calculateNPS(5e3, 30, 60, 10, 40, 6, 25);
check("NPS corpus", nps.estimatedCorpus, 11397900, 8e3);
check("NPS annuity", nps.annuityAmount, 4559160, 8e3);
check("NPS lump", nps.lumpSumAmount, 6838740, 8e3);
check("NPS pension", nps.monthlyPension, 29375, 400);
var gold = calculateGoldJewellery(10, 22, 7500, 10, 2, 3);
check("Gold rate/gram", gold.ratePerGram, 6875);
check("Gold metal", gold.metalValue, 68750);
check("Gold making", gold.makingCharges, 6875);
check("Gold wastage", gold.wastageCharges, 1375);
check("Gold taxable", gold.taxableValue, 77e3);
check("Gold GST", gold.gst, 2310);
check("Gold final", gold.finalPrice, 79310);
var silver = calculateSilverJewellery(100, 925, 95, 8, 3);
check("Silver rate/gram", silver.ratePerGram, 87.96296, 0.01);
check("Silver metal", silver.metalValue, 8796.3, 1);
check("Silver making", silver.makingCharges, 703.7, 1);
check("Silver taxable", silver.taxableValue, 9500, 1);
check("Silver GST", silver.gst, 285, 1);
check("Silver final", silver.finalPrice, 9785, 1);
var loan = calculateGoldLoan(20, 22, 7500, 75, 12, 12);
check("Loan gold value", loan.goldValue, 137500);
check("Loan eligible", loan.eligibleLoanAmount, 103125);
check("Loan EMI", loan.monthlyEmi, 9163, 20);
check("Loan interest", loan.totalInterest, 6826, 40);
check("Loan repayment", loan.totalRepayment, 109951, 40);
var rate = calculateGoldRate(7500, 22, 10);
check("Rate 24K", rate.rate24k, 7500);
check("Rate 22K", rate.rate22k, 6875);
check("Rate 18K", rate.rate18k, 5625);
check("Rate 14K", rate.rate14k, 4375);
check("Rate total", rate.totalValue, 68750);
check("Rate sovereign", rate.sovereign8g22k, 55e3);
var cal = calculateMaintenanceCalories(70, 175, 25, "male", 1.375);
check("BMR", cal.bmr, 1674);
check("Maintenance", cal.maintenance, 2302);
check("Weight loss", cal.weightLoss, 1802);
check("Weight gain", cal.weightGain, 2802);
check("Mild loss", cal.mildWeightLoss, 2052);
check("Mild gain", cal.mildWeightGain, 2552);
var exp = calculateExperience([
  { start: "2018-01-01", end: "" },
  { start: "2015-04-01", end: "2018-06-30" }
], "2026-11-20");
checkEq("Experience merged spans", exp.mergedCount, 1);
var expectedDays = Math.round(((/* @__PURE__ */ new Date("2026-11-20")).getTime() - (/* @__PURE__ */ new Date("2015-04-01")).getTime()) / 864e5);
check("Experience total days", exp.totalDays, expectedDays);
var exp2 = calculateExperience([
  { start: "2015-01-01", end: "2016-01-01" },
  { start: "2017-01-01", end: "2018-01-01" }
], "2026-11-20");
check("Experience two spans days", exp2.totalDays, 731);
checkEq("Experience two spans count", exp2.mergedCount, 2);
var jee = calculateExamScore([
  { name: "Physics", correct: 18, incorrect: 4, unattempted: 3 },
  { name: "Chemistry", correct: 16, incorrect: 5, unattempted: 4 },
  { name: "Mathematics", correct: 15, incorrect: 6, unattempted: 4 }
], 4, -1, 25);
check("JEE total", jee.totalMarks, 181);
check("JEE max", jee.maxMarks, 300);
check("JEE pct", jee.percentage, 60.33, 0.01);
var adv = calculateAdvancedExamScore([
  { paper: "Paper 1", subjects: [
    { name: "Physics", correct: 12, incorrect: 2 },
    { name: "Chemistry", correct: 10, incorrect: 3 },
    { name: "Mathematics", correct: 14, incorrect: 1 }
  ], partialCorrect: 0 },
  { paper: "Paper 2", subjects: [
    { name: "Physics", correct: 11, incorrect: 3 },
    { name: "Chemistry", correct: 12, incorrect: 2 },
    { name: "Mathematics", correct: 13, incorrect: 2 }
  ], partialCorrect: 0 }
], 4, -2, 0, 15);
check("Advanced total", adv.totalMarks, 262);
check("Advanced max", adv.maxMarks, 360);
check("Advanced pct", adv.percentage, 72.78, 0.01);
var neet = calculateExamScore([
  { name: "Physics", correct: 38, incorrect: 5, unattempted: 7, questions: 50 },
  { name: "Chemistry", correct: 40, incorrect: 6, unattempted: 4, questions: 50 },
  { name: "Biology", correct: 82, incorrect: 8, unattempted: 10, questions: 100 }
], 4, -1, 50, 720);
check("NEET total", neet.totalMarks, 621);
check("NEET max", neet.maxMarks, 720);
check("NEET pct", neet.percentage, 86.25, 0.01);
check("NEET bio marks", neet.subjects[2].marks, 320);
var upsc = calculateUPSCPrelims(70, 15, 55, 10, 2, 33.33, 100, 80, 33);
check("UPSC GS", upsc.gsScore, 130, 0.01);
check("UPSC CSAT", upsc.csatScore, 103.33, 0.01);
check("UPSC total", upsc.totalScore, 233.33, 0.01);
check("UPSC qualifying", upsc.csatQualifyingMarks, 52.8, 0.01);
checkEq("UPSC qualified", upsc.csatQualified, true);
var engineGold = executeCalculator("gold-calculator", {
  goldWeight: 10,
  purity: 22,
  pricePerGram: 7500,
  makingCharges: 10,
  wastageCharges: 2,
  gstRate: 3
});
checkEq("Engine gold label", engineGold.primaryLabel, "Estimated Jewellery Price");
console.log("Engine gold result:", engineGold.primaryResult);
var engineEmpty = executeCalculator("epf-calculator", {});
console.log("Engine empty EPF result:", engineEmpty.primaryResult);
var engineNegative = executeCalculator("gold-calculator", {
  goldWeight: -5,
  purity: 22,
  pricePerGram: 7500,
  makingCharges: 10,
  wastageCharges: 2,
  gstRate: 3
});
console.log("Engine negative gold result:", engineNegative.primaryResult);
var engineExam = executeCalculator("neet-marks-calculator", {
  marksCorrect: 4,
  marksIncorrect: -1,
  physicsCorrect: 38,
  physicsIncorrect: 5,
  physicsUnattempted: 7,
  chemistryCorrect: 40,
  chemistryIncorrect: 6,
  chemistryUnattempted: 4,
  biologyCorrect: 82,
  biologyIncorrect: 8,
  biologyUnattempted: 10
});
console.log("Engine NEET result:", engineExam.primaryResult);
console.log(`
${failures === 0 ? "ALL CHECKS PASSED" : failures + " CHECK(S) FAILED"}`);
process.exit(failures === 0 ? 0 : 1);
