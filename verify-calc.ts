/* Temporary verification harness — not part of the site. */
import { calculateEPF, calculatePF, calculateGratuity, calculatePPF, calculateNPS, calculateGoldJewellery, calculateSilverJewellery, calculateGoldLoan, calculateGoldRate } from './src/utils/calculations/finance';
import { calculateMaintenanceCalories } from './src/utils/calculations/health';
import { calculateExperience } from './src/utils/calculations/age-date';
import { calculateExamScore, calculateAdvancedExamScore, calculateUPSCPrelims } from './src/utils/calculations/education';
import { executeCalculator } from './src/utils/calculations';

let failures = 0;
function check(name: string, actual: number, expected: number, tolerance = 0.01) {
  const ok = Math.abs(actual - expected) <= tolerance;
  if (!ok) failures++;
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}: got ${actual}, expected ${expected} (±${tolerance})`);
}
function checkEq(name: string, actual: unknown, expected: unknown) {
  const ok = actual === expected;
  if (!ok) failures++;
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}: got ${String(actual)}, expected ${String(expected)}`);
}

// 1. EPF
const epf = calculateEPF(25000, 0, 12, 12, 100000, 8.25, 25);
check('EPF monthlyBase', epf.monthlyBase, 25000);
check('EPF employeeMonthly', epf.employeeMonthly, 3000);
check('EPF totalMonthly', epf.totalMonthly, 6000);
check('EPF corpus', epf.retirementCorpus, 6765430, 6000);
check('EPF interest', epf.totalInterest, 5765430, 6000);

// 2. PF
const pf = calculatePF(20000, 12, 12, 50000, 7.5, 10);
check('PF employeeMonthly', pf.employeeMonthly, 2400);
check('PF totalContribution', pf.totalContribution, 576000);
check('PF accumulated', pf.totalAccumulated, 964944, 5000);

// 3. Gratuity
const gr = calculateGratuity(50000, 10000, 10);
check('Gratuity salary', gr.eligibleSalary, 60000);
check('Gratuity 15-day', gr.fifteenDaysWage, 34615.38, 1);
check('Gratuity amount', gr.gratuityAmount, 346153.85, 1);
checkEq('Gratuity eligible', gr.eligible, true);
check('Gratuity taxable', gr.taxableGratuity, 0);
const grIneligible = calculateGratuity(50000, 0, 4);
checkEq('Gratuity ineligible flag', grIneligible.eligible, false);
check('Gratuity ineligible amount', grIneligible.gratuityAmount, 0);

// 4. PPF
const ppf = calculatePPF(150000, 15, 7.1);
check('PPF total investment', ppf.totalInvestment, 2250000);
check('PPF maturity', ppf.maturityAmount, 4068330, 5000);

// 5. NPS
const nps = calculateNPS(5000, 30, 60, 10, 40, 6, 25);
check('NPS corpus', nps.estimatedCorpus, 11397900, 8000);
check('NPS annuity', nps.annuityAmount, 4559160, 8000);
check('NPS lump', nps.lumpSumAmount, 6838740, 8000);
check('NPS pension', nps.monthlyPension, 29375, 400);

// 6. Gold
const gold = calculateGoldJewellery(10, 22, 7500, 10, 2, 3);
check('Gold rate/gram', gold.ratePerGram, 6875);
check('Gold metal', gold.metalValue, 68750);
check('Gold making', gold.makingCharges, 6875);
check('Gold wastage', gold.wastageCharges, 1375);
check('Gold taxable', gold.taxableValue, 77000);
check('Gold GST', gold.gst, 2310);
check('Gold final', gold.finalPrice, 79310);

// 7. Silver
const silver = calculateSilverJewellery(100, 925, 95, 8, 3);
check('Silver rate/gram', silver.ratePerGram, 87.96296, 0.01);
check('Silver metal', silver.metalValue, 8796.30, 1);
check('Silver making', silver.makingCharges, 703.70, 1);
check('Silver taxable', silver.taxableValue, 9500, 1);
check('Silver GST', silver.gst, 285, 1);
check('Silver final', silver.finalPrice, 9785, 1);

// 8. Gold loan
const loan = calculateGoldLoan(20, 22, 7500, 75, 12, 12);
check('Loan gold value', loan.goldValue, 137500);
check('Loan eligible', loan.eligibleLoanAmount, 103125);
check('Loan EMI', loan.monthlyEmi, 9163, 20);
check('Loan interest', loan.totalInterest, 6826, 40);
check('Loan repayment', loan.totalRepayment, 109951, 40);

// 9. Gold rate
const rate = calculateGoldRate(7500, 22, 10);
check('Rate 24K', rate.rate24k, 7500);
check('Rate 22K', rate.rate22k, 6875);
check('Rate 18K', rate.rate18k, 5625);
check('Rate 14K', rate.rate14k, 4375);
check('Rate total', rate.totalValue, 68750);
check('Rate sovereign', rate.sovereign8g22k, 55000);

// 10. Maintenance calories
const cal = calculateMaintenanceCalories(70, 175, 25, 'male', 1.375);
check('BMR', cal.bmr, 1674);
check('Maintenance', cal.maintenance, 2302);
check('Weight loss', cal.weightLoss, 1802);
check('Weight gain', cal.weightGain, 2802);
check('Mild loss', cal.mildWeightLoss, 2052);
check('Mild gain', cal.mildWeightGain, 2552);

// 11. Experience (overlap merge)
const exp = calculateExperience([
  { start: '2018-01-01', end: '' },
  { start: '2015-04-01', end: '2018-06-30' }
], '2026-11-20');
checkEq('Experience merged spans', exp.mergedCount, 1);
const expectedDays = Math.round((new Date('2026-11-20').getTime() - new Date('2015-04-01').getTime()) / 86400000);
check('Experience total days', exp.totalDays, expectedDays);
// Non-overlapping periods are summed
const exp2 = calculateExperience([
  { start: '2015-01-01', end: '2016-01-01' },
  { start: '2017-01-01', end: '2018-01-01' }
], '2026-11-20');
check('Experience two spans days', exp2.totalDays, 731);
checkEq('Experience two spans count', exp2.mergedCount, 2);

// 12. JEE Main
const jee = calculateExamScore([
  { name: 'Physics', correct: 18, incorrect: 4, unattempted: 3 },
  { name: 'Chemistry', correct: 16, incorrect: 5, unattempted: 4 },
  { name: 'Mathematics', correct: 15, incorrect: 6, unattempted: 4 }
], 4, -1, 25);
check('JEE total', jee.totalMarks, 181);
check('JEE max', jee.maxMarks, 300);
check('JEE pct', jee.percentage, 60.33, 0.01);

// 13. JEE Advanced
const adv = calculateAdvancedExamScore([
  { paper: 'Paper 1', subjects: [
    { name: 'Physics', correct: 12, incorrect: 2 },
    { name: 'Chemistry', correct: 10, incorrect: 3 },
    { name: 'Mathematics', correct: 14, incorrect: 1 }
  ], partialCorrect: 0 },
  { paper: 'Paper 2', subjects: [
    { name: 'Physics', correct: 11, incorrect: 3 },
    { name: 'Chemistry', correct: 12, incorrect: 2 },
    { name: 'Mathematics', correct: 13, incorrect: 2 }
  ], partialCorrect: 0 }
], 4, -2, 0, 15);
check('Advanced total', adv.totalMarks, 262);
check('Advanced max', adv.maxMarks, 360);
check('Advanced pct', adv.percentage, 72.78, 0.01);

// 14. NEET
const neet = calculateExamScore([
  { name: 'Physics', correct: 38, incorrect: 5, unattempted: 7, questions: 50 },
  { name: 'Chemistry', correct: 40, incorrect: 6, unattempted: 4, questions: 50 },
  { name: 'Biology', correct: 82, incorrect: 8, unattempted: 10, questions: 100 }
], 4, -1, 50, 720);
check('NEET total', neet.totalMarks, 621);
check('NEET max', neet.maxMarks, 720);
check('NEET pct', neet.percentage, 86.25, 0.01);
check('NEET bio marks', neet.subjects[2].marks, 320);

// 15. UPSC
const upsc = calculateUPSCPrelims(70, 15, 55, 10, 2, 33.33, 100, 80, 33);
check('UPSC GS', upsc.gsScore, 130, 0.01);
check('UPSC CSAT', upsc.csatScore, 103.33, 0.01);
check('UPSC total', upsc.totalScore, 233.33, 0.01);
check('UPSC qualifying', upsc.csatQualifyingMarks, 52.8, 0.01);
checkEq('UPSC qualified', upsc.csatQualified, true);

// 16. Engine integration + robustness
const engineGold = executeCalculator('gold-calculator', {
  goldWeight: 10, purity: 22, pricePerGram: 7500, makingCharges: 10, wastageCharges: 2, gstRate: 3
});
checkEq('Engine gold label', engineGold.primaryLabel, 'Estimated Jewellery Price');
console.log('Engine gold result:', engineGold.primaryResult);
const engineEmpty = executeCalculator('epf-calculator', {});
console.log('Engine empty EPF result:', engineEmpty.primaryResult);
const engineNegative = executeCalculator('gold-calculator', {
  goldWeight: -5, purity: 22, pricePerGram: 7500, makingCharges: 10, wastageCharges: 2, gstRate: 3
});
console.log('Engine negative gold result:', engineNegative.primaryResult);
const engineExam = executeCalculator('neet-marks-calculator', {
  marksCorrect: 4, marksIncorrect: -1, physicsCorrect: 38, physicsIncorrect: 5, physicsUnattempted: 7,
  chemistryCorrect: 40, chemistryIncorrect: 6, chemistryUnattempted: 4,
  biologyCorrect: 82, biologyIncorrect: 8, biologyUnattempted: 10
});
console.log('Engine NEET result:', engineExam.primaryResult);

console.log(`\n${failures === 0 ? 'ALL CHECKS PASSED' : failures + ' CHECK(S) FAILED'}`);
process.exit(failures === 0 ? 0 : 1);
