/**
 * Health & Fitness Calculation Utilities
 */

import { classifyBmi } from '../bmi';

export interface BMIOutput {
  bmi: number;
  category: string;
  healthyWeightRange: string;
  categoryColor: string;
}

export function calculateBMI(weightKg: number, heightCm: number): BMIOutput {
  if (weightKg <= 0 || heightCm <= 0) {
    return { bmi: 0, category: 'Invalid Input', healthyWeightRange: '--', categoryColor: '#616161' };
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
    healthyWeightRange: `${minHealthy} kg – ${maxHealthy} kg`,
    categoryColor: category.color
  };
}

/**
 * Basal Metabolic Rate using Mifflin-St Jeor Equation
 */
export function calculateBMR(
  weightKg: number,
  heightCm: number,
  ageYears: number,
  gender: 'male' | 'female' = 'male'
): number {
  if (weightKg <= 0 || heightCm <= 0 || ageYears <= 0) return 0;
  const s = gender === 'male' ? 5 : -161;
  const bmr = 10 * weightKg + 6.25 * heightCm - 5 * ageYears + s;
  return Math.round(bmr);
}

/**
 * Daily Total Energy Expenditure (TDEE / Calories)
 */
export function calculateTDEE(
  bmr: number,
  activityMultiplier: number = 1.2
): {
  maintenance: number;
  mildWeightLoss: number;
  weightLoss: number;
  mildWeightGain: number;
} {
  const maintenance = Math.round(bmr * activityMultiplier);
  return {
    maintenance,
    mildWeightLoss: Math.round(maintenance - 250),
    weightLoss: Math.round(maintenance - 500),
    mildWeightGain: Math.round(maintenance + 250)
  };
}

/**
 * Ideal Body Weight using the Devine Formula
 */
export function calculateIdealWeight(heightCm: number, gender: 'male' | 'female' = 'male'): {
  idealWeightKg: number;
  idealWeightLbs: number;
} {
  const heightInches = heightCm / 2.54;
  const inchesOver5Ft = Math.max(0, heightInches - 60);

  let ibwKg = gender === 'male' ? 50 + 2.3 * inchesOver5Ft : 45.5 + 2.3 * inchesOver5Ft;
  ibwKg = Math.max(30, Number(ibwKg.toFixed(1)));
  const ibwLbs = Number((ibwKg * 2.20462).toFixed(1));

  return { idealWeightKg: ibwKg, idealWeightLbs: ibwLbs };
}

/**
 * Recommended daily water intake
 */
export function calculateWaterIntake(weightKg: number, exerciseMinutesPerDay: number = 30): {
  litersPerDay: number;
  glassesPerDay: number;
} {
  // Base: ~35ml per kg of bodyweight + ~12ml per min of vigorous activity
  const baseMl = weightKg * 35;
  const exerciseMl = (exerciseMinutesPerDay / 30) * 350;
  const totalMl = baseMl + exerciseMl;
  const liters = Number((totalMl / 1000).toFixed(2));
  const glasses = Math.round(totalMl / 250); // standard 250ml glass
  return { litersPerDay: liters, glassesPerDay: glasses };
}

export interface MaintenanceCaloriesResult {
  bmr: number;
  maintenance: number;
  mildWeightLoss: number;
  weightLoss: number;
  mildWeightGain: number;
  weightGain: number;
  activityMultiplier: number;
}

/**
 * Maintenance (TDEE) calories from BMR and an activity multiplier, plus
 * standard deficit / surplus targets.
 */
export function calculateMaintenanceCalories(
  weightKg: number,
  heightCm: number,
  ageYears: number,
  gender: 'male' | 'female' = 'male',
  activityMultiplier: number = 1.375
): MaintenanceCaloriesResult {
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

// ============================================================================
// Body Fat Calculator — US Navy Method
// ============================================================================

export interface BodyFatResult {
  gender: 'male' | 'female';
  heightCm: number;
  waistCm: number;
  neckCm: number;
  hipCm: number | null;
  bodyFatPercent: number;
  leanMassPercent: number;
  category: string;
}

/* U.S. Navy body fat formula. Measurements in cm.
   Men: 86.010·log10(abdomen − neck) − 70.041·log10(height) + 36.76
   Women: 163.205·log10(abdomen + hip − neck) − 97.684·log10(height) + 36.76 */
export function calculateBodyFat(
  gender: 'male' | 'female',
  heightCm: number,
  waistCm: number,
  neckCm: number,
  hipCm: number | null = null
): BodyFatResult {
  const h = Math.max(0, heightCm);
  const waist = Math.max(0, waistCm);
  const neck = Math.max(0, neckCm);
  const hip = gender === 'female' ? Math.max(0, hipCm ?? 0) : 0;

  let bodyFat = 0;
  if (gender === 'male') {
    const diff = waist - neck;
    if (diff > 0 && h > 0) {
      bodyFat = 86.010 * Math.log10(diff) - 70.041 * Math.log10(h) + 36.76;
    }
  } else {
    const sum = waist + hip - neck;
    if (sum > 0 && h > 0) {
      bodyFat = 163.205 * Math.log10(sum) - 97.684 * Math.log10(h) + 36.76;
    }
  }
  bodyFat = Number(Math.min(60, Math.max(0, bodyFat)).toFixed(2));

  let category = 'Essential fat';
  if (gender === 'male') {
    if (bodyFat <= 5) category = 'Essential fat';
    else if (bodyFat <= 13) category = 'Athlete';
    else if (bodyFat <= 18) category = 'Fitness';
    else if (bodyFat <= 24) category = 'Average';
    else category = 'Obese';
  } else {
    if (bodyFat <= 13) category = 'Essential fat';
    else if (bodyFat <= 20) category = 'Athlete';
    else if (bodyFat <= 24) category = 'Fitness';
    else if (bodyFat <= 31) category = 'Average';
    else category = 'Obese';
  }

  return {
    gender,
    heightCm: h,
    waistCm: waist,
    neckCm: neck,
    hipCm: gender === 'female' ? hip : null,
    bodyFatPercent: bodyFat,
    leanMassPercent: Number((100 - bodyFat).toFixed(2)),
    category
  };
}

// ============================================================================
// Target Heart Rate Calculator
// ============================================================================

export interface HeartRateZone {
  label: string;
  percent: string;
  bpm: string;
}

export interface TargetHeartRateResult {
  age: number;
  restingHeartRate: number;
  maxHeartRate: number;
  heartRateReserve: number;
  zones: HeartRateZone[];
}

export function calculateTargetHeartRate(age: number, restingHeartRate: number = 60): TargetHeartRateResult {
  const ageYears = Math.max(0, Math.min(100, age));
  const rest = Math.max(30, Math.min(120, restingHeartRate));
  const maxHR = 220 - ageYears;
  const hrr = Math.max(0, maxHR - rest);

  const zones: HeartRateZone[] = [
    { label: 'Very Light (Recovery)', percent: '50–60%', bpm: '' },
    { label: 'Light (Fat Burn)', percent: '60–70%', bpm: '' },
    { label: 'Moderate (Cardio)', percent: '70–80%', bpm: '' },
    { label: 'Hard (Anaerobic)', percent: '80–90%', bpm: '' },
    { label: 'Maximum', percent: '90–100%', bpm: '' }
  ];

  const pctRanges = [[0.5, 0.6], [0.6, 0.7], [0.7, 0.8], [0.8, 0.9], [0.9, 1.0]];
  zones.forEach((zone, i) => {
    const [lo, hi] = pctRanges[i];
    const lowBpm = Math.round(rest + hrr * lo);
    const highBpm = Math.round(rest + hrr * hi);
    zone.bpm = `${lowBpm} – ${highBpm} bpm`;
  });

  return {
    age: ageYears,
    restingHeartRate: rest,
    maxHeartRate: maxHR,
    heartRateReserve: hrr,
    zones
  };
}

// ============================================================================
// Pregnancy Due Date Calculator (Naegele's rule)
// ============================================================================

export interface PregnancyResult {
  lastMenstrualPeriod: string;
  dueDate: string;
  weeksPregnant: number;
  daysPregnant: number;
  trimester: string;
}

export function calculatePregnancyDueDate(lmpDate: string): PregnancyResult {
  const lmp = new Date(lmpDate);
  lmp.setHours(0, 0, 0, 0);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Naegele's rule: LMP + 280 days (40 weeks)
  const due = new Date(lmp.getTime() + 280 * 24 * 60 * 60 * 1000);

  let daysPregnant = 0;
  let trimester = 'Not yet started';
  if (!isNaN(lmp.getTime()) && today >= lmp) {
    daysPregnant = Math.round((today.getTime() - lmp.getTime()) / (1000 * 60 * 60 * 24));
    const weeks = daysPregnant / 7;
    if (weeks < 13) trimester = 'First Trimester (0–13 weeks)';
    else if (weeks < 27) trimester = 'Second Trimester (14–27 weeks)';
    else trimester = 'Third Trimester (28–40 weeks)';
  }

  return {
    lastMenstrualPeriod: formatIsoDate(lmp),
    dueDate: formatIsoDate(due),
    weeksPregnant: Math.floor(daysPregnant / 7),
    daysPregnant,
    trimester
  };
}

function formatIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

