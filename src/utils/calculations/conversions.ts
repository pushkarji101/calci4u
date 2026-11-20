/**
 * Unit Conversion Calculation Utilities
 */

// Length Conversions (Base: meters)
const lengthInMeters: Record<string, number> = {
  meter: 1,
  kilometer: 1000,
  centimeter: 0.01,
  millimeter: 0.001,
  inch: 0.0254,
  foot: 0.3048,
  yard: 0.9144,
  mile: 1609.344
};

export function convertLength(value: number, fromUnit: string, toUnit: string): number {
  const fromFactor = lengthInMeters[fromUnit] || 1;
  const toFactor = lengthInMeters[toUnit] || 1;
  const inMeters = value * fromFactor;
  return Number((inMeters / toFactor).toFixed(6));
}

// Weight Conversions (Base: kilograms)
const weightInKg: Record<string, number> = {
  kilogram: 1,
  gram: 0.001,
  milligram: 0.000001,
  pound: 0.45359237,
  ounce: 0.0283495,
  ton: 1000
};

export function convertWeight(value: number, fromUnit: string, toUnit: string): number {
  const fromFactor = weightInKg[fromUnit] || 1;
  const toFactor = weightInKg[toUnit] || 1;
  const inKg = value * fromFactor;
  return Number((inKg / toFactor).toFixed(6));
}

// Temperature Conversions
export function convertTemperature(value: number, fromUnit: 'celsius' | 'fahrenheit' | 'kelvin', toUnit: 'celsius' | 'fahrenheit' | 'kelvin'): number {
  if (fromUnit === toUnit) return value;

  // Convert to Celsius first
  let c = value;
  if (fromUnit === 'fahrenheit') c = (value - 32) * (5 / 9);
  else if (fromUnit === 'kelvin') c = value - 273.15;

  // Convert Celsius to Target
  if (toUnit === 'celsius') return Number(c.toFixed(2));
  if (toUnit === 'fahrenheit') return Number((c * (9 / 5) + 32).toFixed(2));
  if (toUnit === 'kelvin') return Number((c + 273.15).toFixed(2));
  return value;
}

// Data Storage Conversions (Base: Bytes)
const dataInBytes: Record<string, number> = {
  B: 1,
  KB: 1024,
  MB: 1024 * 1024,
  GB: 1024 * 1024 * 1024,
  TB: 1024 * 1024 * 1024 * 1024,
  PB: 1024 * 1024 * 1024 * 1024 * 1024
};

export function convertDataStorage(value: number, fromUnit: string, toUnit: string): number {
  const fromFactor = dataInBytes[fromUnit] || 1;
  const toFactor = dataInBytes[toUnit] || 1;
  const bytes = value * fromFactor;
  return Number((bytes / toFactor).toFixed(4));
}

// Speed Conversions (Base: km/h)
const speedInKmh: Record<string, number> = {
  kmh: 1,
  mph: 1.60934,
  ms: 3.6,
  knot: 1.852
};

export function convertSpeed(value: number, fromUnit: string, toUnit: string): number {
  const fromFactor = speedInKmh[fromUnit] || 1;
  const toFactor = speedInKmh[toUnit] || 1;
  const kmh = value * fromFactor;
  return Number((kmh / toFactor).toFixed(2));
}

