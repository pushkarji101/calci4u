import type { ConversionUnit } from '../../data/units/units';

export interface ConversionResult {
  result: number;
  fromValue: number;
  fromUnit: string;
  fromSymbol: string;
  toUnit: string;
  toSymbol: string;
  formula: string;
  steps: string[];
  breakdown: { label: string; value: string; highlight?: boolean }[];
}

/**
 * Convert a temperature value between Celsius, Fahrenheit, and Kelvin.
 * All temperatures are normalized through Celsius as the intermediate.
 */
function convertTemperature(value: number, from: string, to: string): number {
  if (from === to) return value;

  let celsius: number;
  if (from === 'fahrenheit') {
    celsius = (value - 32) * (5 / 9);
  } else if (from === 'kelvin') {
    celsius = value - 273.15;
  } else {
    celsius = value;
  }

  if (to === 'celsius') return celsius;
  if (to === 'fahrenheit') return celsius * (9 / 5) + 32;
  if (to === 'kelvin') return celsius + 273.15;
  return value;
}

/**
 * Format a number for clean display: adds thousands commas, rounds to maxDecimals,
 * strips trailing zeros, and uses clean exponential notation for extreme numbers.
 */
export function formatNumber(value: number, maxDecimals: number = 6): string {
  if (!Number.isFinite(value)) {
    return value > 0 ? '∞' : value < 0 ? '−∞' : '0';
  }
  if (value === 0) return '0';

  const abs = Math.abs(value);
  if (abs >= 1e12 || (abs < 1e-6 && abs > 0)) {
    return value.toExponential(4).replace(/\.?0+e/, 'e');
  }

  const factor = Math.pow(10, maxDecimals);
  const rounded = Math.round(value * factor) / factor;
  const parts = rounded.toString().split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return parts.join('.');
}

/**
 * Format plain number without thousands commas (useful for attributes or equations).
 */
export function formatPlainNumber(value: number, maxDecimals: number = 6): string {
  if (!Number.isFinite(value)) {
    return value > 0 ? '∞' : value < 0 ? '−∞' : '0';
  }
  if (value === 0) return '0';

  const abs = Math.abs(value);
  if (abs >= 1e12 || (abs < 1e-6 && abs > 0)) {
    return value.toExponential(4).replace(/\.?0+e/, 'e');
  }

  const factor = Math.pow(10, maxDecimals);
  const rounded = Math.round(value * factor) / factor;
  return rounded.toString();
}

/**
 * Convert a value between two units of the same category.
 * Linear units convert through base units; temperature uses standard offset formulas.
 */
export function convertUnit(
  value: number,
  fromUnit: ConversionUnit,
  toUnit: ConversionUnit
): ConversionResult {
  const fromKey = fromUnit.key;
  const toKey = toUnit.key;
  const fromSym = fromUnit.symbol;
  const toSym = toUnit.symbol;

  if (fromKey === toKey) {
    const formattedVal = formatNumber(value);
    return {
      result: value,
      fromValue: value,
      fromUnit: fromUnit.label,
      fromSymbol: fromSym,
      toUnit: toUnit.label,
      toSymbol: toSym,
      formula: `1 ${fromSym} = 1 ${toSym}`,
      steps: [
        `Identical units selected (${fromUnit.label}).`,
        `1 ${fromSym} = 1 ${toSym}`,
        `${formattedVal} ${fromSym} = ${formattedVal} ${toSym}`
      ],
      breakdown: [
        { label: 'Original Value', value: `${formattedVal} ${fromSym}` },
        { label: 'Converted Value', value: `${formattedVal} ${toSym}`, highlight: true }
      ]
    };
  }

  let result: number;
  let formula: string;
  const steps: string[] = [];

  if (fromUnit.isTemperature || toUnit.isTemperature) {
    result = convertTemperature(value, fromKey, toKey);
    const roundedRes = Number(result.toFixed(6));
    const valStr = formatNumber(value);
    const resStr = formatNumber(roundedRes);

    if (fromKey === 'celsius' && toKey === 'fahrenheit') {
      formula = '°F = (°C × 9/5) + 32';
      steps.push(`Formula: °F = (°C × 9/5) + 32`);
      steps.push(`Multiply by 9/5 (1.8): ${valStr} × 1.8 = ${formatNumber(value * 1.8)}`);
      steps.push(`Add 32: ${formatNumber(value * 1.8)} + 32 = ${resStr} °F`);
      steps.push(`Result: ${valStr} °C = ${resStr} °F`);
    } else if (fromKey === 'fahrenheit' && toKey === 'celsius') {
      formula = '°C = (°F − 32) × 5/9';
      steps.push(`Formula: °C = (°F − 32) × 5/9`);
      steps.push(`Subtract 32: ${valStr} − 32 = ${formatNumber(value - 32)}`);
      steps.push(`Multiply by 5/9: ${formatNumber(value - 32)} × (5/9) = ${resStr} °C`);
      steps.push(`Result: ${valStr} °F = ${resStr} °C`);
    } else if (fromKey === 'celsius' && toKey === 'kelvin') {
      formula = 'K = °C + 273.15';
      steps.push(`Formula: K = °C + 273.15`);
      steps.push(`Add 273.15: ${valStr} + 273.15 = ${resStr} K`);
      steps.push(`Result: ${valStr} °C = ${resStr} K`);
    } else if (fromKey === 'kelvin' && toKey === 'celsius') {
      formula = '°C = K − 273.15';
      steps.push(`Formula: °C = K − 273.15`);
      steps.push(`Subtract 273.15: ${valStr} − 273.15 = ${resStr} °C`);
      steps.push(`Result: ${valStr} K = ${resStr} °C`);
    } else if (fromKey === 'fahrenheit' && toKey === 'kelvin') {
      const c = (value - 32) * (5 / 9);
      formula = 'K = (°F − 32) × 5/9 + 273.15';
      steps.push(`Formula: K = (°F − 32) × 5/9 + 273.15`);
      steps.push(`Convert to Celsius: (${valStr} − 32) × 5/9 = ${formatNumber(c)} °C`);
      steps.push(`Convert to Kelvin: ${formatNumber(c)} + 273.15 = ${resStr} K`);
      steps.push(`Result: ${valStr} °F = ${resStr} K`);
    } else if (fromKey === 'kelvin' && toKey === 'fahrenheit') {
      const c = value - 273.15;
      formula = '°F = (K − 273.15) × 9/5 + 32';
      steps.push(`Formula: °F = (K − 273.15) × 9/5 + 32`);
      steps.push(`Convert to Celsius: ${valStr} − 273.15 = ${formatNumber(c)} °C`);
      steps.push(`Convert to Fahrenheit: (${formatNumber(c)} × 1.8) + 32 = ${resStr} °F`);
      steps.push(`Result: ${valStr} K = ${resStr} °F`);
    } else {
      formula = `${fromUnit.label} → ${toUnit.label}`;
      steps.push(`Standard thermodynamic temperature conversion applied.`);
      steps.push(`Result: ${valStr} ${fromSym} = ${resStr} ${toSym}`);
    }

    return {
      result: roundedRes,
      fromValue: value,
      fromUnit: fromUnit.label,
      fromSymbol: fromSym,
      toUnit: toUnit.label,
      toSymbol: toSym,
      formula,
      steps,
      breakdown: [
        { label: 'Original Temperature', value: `${valStr} ${fromSym}` },
        { label: 'Formula Used', value: formula },
        { label: 'Converted Temperature', value: `${resStr} ${toSym}`, highlight: true }
      ]
    };
  }

  // Linear conversion
  const inBase = value * fromUnit.baseFactor;
  result = inBase / toUnit.baseFactor;
  const roundedResult = Number(result.toFixed(6));

  const rate = fromUnit.baseFactor / toUnit.baseFactor;
  const valStr = formatNumber(value);
  const resStr = formatNumber(roundedResult);
  const rateStr = formatNumber(rate);

  formula = `1 ${fromSym} = ${rateStr} ${toSym}`;

  steps.push(`1 ${fromSym} = ${rateStr} ${toSym}`);
  steps.push(`${valStr} × ${rateStr} = ${resStr} ${toSym}`);

  return {
    result: roundedResult,
    fromValue: value,
    fromUnit: fromUnit.label,
    fromSymbol: fromSym,
    toUnit: toUnit.label,
    toSymbol: toSym,
    formula,
    steps,
    breakdown: [
      { label: 'Original Value', value: `${valStr} ${fromSym}` },
      { label: 'Conversion Rate', value: `1 ${fromSym} = ${rateStr} ${toSym}` },
      { label: 'Converted Value', value: `${resStr} ${toSym}`, highlight: true }
    ]
  };
}
