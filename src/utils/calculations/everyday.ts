/**
 * Everyday Life Calculation Utilities
 */

export interface TipResult {
  tipAmount: number;
  totalWithTip: number;
  perPersonTip: number;
  perPersonTotal: number;
}

export function calculateTip(
  billAmount: number,
  tipPercent: number,
  numPeople: number = 1
): TipResult {
  const people = Math.max(1, numPeople);
  const tipAmount = (billAmount * tipPercent) / 100;
  const totalWithTip = billAmount + tipAmount;

  return {
    tipAmount: Number(tipAmount.toFixed(2)),
    totalWithTip: Number(totalWithTip.toFixed(2)),
    perPersonTip: Number((tipAmount / people).toFixed(2)),
    perPersonTotal: Number((totalWithTip / people).toFixed(2))
  };
}

/**
 * Fuel Travel Cost Calculator
 */
export function calculateFuelCost(
  distanceKm: number,
  mileageKmPerLiter: number,
  fuelPricePerLiter: number
): {
  totalFuelLiters: number;
  totalFuelCost: number;
  costPerKm: number;
} {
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

/**
 * Electricity Bill Consumption Calculator
 * Formula: kWh = (Watts * Hours * Days) / 1000
 * Cost = kWh * RatePerKwh
 */
export function calculateElectricityCost(
  powerWatts: number,
  hoursPerDay: number,
  costPerKwh: number,
  daysPerMonth: number = 30
): {
  dailyKwh: number;
  monthlyKwh: number;
  monthlyCost: number;
  yearlyCost: number;
} {
  const dailyKwh = (powerWatts * hoursPerDay) / 1000;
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

/**
 * Time duration addition / subtraction (HH:MM:SS)
 */
export interface TimeDurationResult {
  resultSeconds: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalHours: number;
  totalMinutes: number;
  formatted: string;
}

export function calculateTimeDuration(
  h1: number, m1: number, s1: number,
  operation: 'add' | 'subtract',
  h2: number, m2: number, s2: number
): TimeDurationResult {
  const t1 = h1 * 3600 + m1 * 60 + s1;
  const t2 = h2 * 3600 + m2 * 60 + s2;
  const resultSeconds = operation === 'add' ? t1 + t2 : Math.max(0, t1 - t2);
  const hours = Math.floor(resultSeconds / 3600);
  const minutes = Math.floor((resultSeconds % 3600) / 60);
  const seconds = resultSeconds % 60;
  return {
    resultSeconds,
    hours,
    minutes,
    seconds,
    totalHours: Number((resultSeconds / 3600).toFixed(4)),
    totalMinutes: Number((resultSeconds / 60).toFixed(4)),
    formatted: `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  };
}

/**
 * Hours between two clock times with optional break deduction
 */
export interface HoursBetweenResult {
  startMinutes: number;
  endMinutes: number;
  rawDurationMinutes: number;
  breakMinutes: number;
  durationMinutes: number;
  durationHours: number;
  hours: number;
  minutes: number;
  formatted: string;
}

export function calculateHoursBetween(startTime: string, endTime: string, breakMinutes: number): HoursBetweenResult {
  const [sh, sm] = startTime.split(':').map(Number);
  const [eh, em] = endTime.split(':').map(Number);
  const startMinutes = sh * 60 + sm;
  let endMinutes = eh * 60 + em;
  if (endMinutes <= startMinutes) endMinutes += 24 * 60; // treat as next day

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
    formatted: `${hours}:${String(minutes).padStart(2, '0')}`
  };
}

/**
 * Fuel mileage: km per litre, litres per 100 km, cost per km
 */
export interface FuelMileageResult {
  kmPerLiter: number;
  litersPer100Km: number;
  totalCost: number;
  costPerKm: number;
}

export function calculateFuelMileage(distanceKm: number, fuelConsumed: number, fuelPricePerLiter: number): FuelMileageResult {
  if (fuelConsumed <= 0) return { kmPerLiter: 0, litersPer100Km: 0, totalCost: 0, costPerKm: 0 };
  const kmPerLiter = distanceKm / fuelConsumed;
  const litersPer100Km = (fuelConsumed / distanceKm) * 100;
  const totalCost = fuelConsumed * fuelPricePerLiter;
  const costPerKm = distanceKm > 0 ? totalCost / distanceKm : 0;
  return {
    kmPerLiter: Number(kmPerLiter.toFixed(2)),
    litersPer100Km: Number(litersPer100Km.toFixed(2)),
    totalCost: Number(totalCost.toFixed(2)),
    costPerKm: Number(costPerKm.toFixed(2))
  };
}

// ============================================================================
// Cooking Measurement Converter
// ============================================================================

export type CookingUnit =
  | 'teaspoon' | 'tablespoon' | 'fluid-ounce' | 'cup' | 'pint' | 'quart' | 'gallon'
  | 'milliliter' | 'liter';

export interface CookingConversionResult {
  value: number;
  fromUnit: CookingUnit;
  toUnit: CookingUnit;
  convertedValue: number;
}

const COOKING_ML: Record<CookingUnit, number> = {
  teaspoon: 4.92892,
  tablespoon: 14.7868,
  'fluid-ounce': 29.5735,
  cup: 236.588,
  pint: 473.176,
  quart: 946.353,
  gallon: 3785.41,
  milliliter: 1,
  liter: 1000
};

export function calculateCookingConversion(
  value: number,
  fromUnit: CookingUnit,
  toUnit: CookingUnit
): CookingConversionResult {
  const val = Math.max(0, value);
  const ml = val * (COOKING_ML[fromUnit] ?? 1);
  const converted = ml / (COOKING_ML[toUnit] ?? 1);
  return {
    value: val,
    fromUnit,
    toUnit,
    convertedValue: Number(converted.toFixed(6))
  };
}

