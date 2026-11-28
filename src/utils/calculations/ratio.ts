/**
 * Exact ratio arithmetic and mode solvers.
 *
 * Every input is parsed into a rational number (BigInt numerator and
 * denominator). All comparisons, simplifications and proportion solutions use
 * integer arithmetic only, so values such as 0.1 + 0.2 never drift and large
 * numbers stay exact. Decimal strings are produced only for display.
 */

export type RatioMode =
  | 'simplify'
  | 'missing'
  | 'equivalent'
  | 'compare'
  | 'scale'
  | 'three'
  | 'four'
  | 'percentage'
  | 'fraction'
  | 'divide';

export interface Rational {
  n: bigint;
  d: bigint; // always positive and reduced
}

export interface RatioBreakdown {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface RatioSolution {
  valid: boolean;
  label: string;
  result: string;
  breakdown: RatioBreakdown[];
  steps: string[];
  formula: string;
  table?: { headers: string[]; rows: string[][] };
  invalidFields?: string[];
  error?: string;
}

const MAX_RAW_LENGTH = 64;
const MAX_DIGITS = 26;
const MAX_SCALE = 24;

function absBig(value: bigint): bigint {
  return value < 0n ? -value : value;
}

export function gcdBig(a: bigint, b: bigint): bigint {
  let x = absBig(a);
  let y = absBig(b);
  while (y !== 0n) {
    const next = x % y;
    x = y;
    y = next;
  }
  return x;
}

function lcmBig(a: bigint, b: bigint): bigint {
  if (a === 0n || b === 0n) return 0n;
  return absBig((a / gcdBig(a, b)) * b);
}

export function makeRational(numerator: bigint, denominator: bigint): Rational {
  if (denominator === 0n) throw new Error('Zero denominator');
  const divisor = gcdBig(numerator, denominator) || 1n;
  let n = numerator / divisor;
  let d = denominator / divisor;
  if (d < 0n) {
    n = -n;
    d = -d;
  }
  return { n, d };
}

/**
 * Parse an integer, decimal or scientific-notation value into an exact
 * rational. Returns null for empty, malformed or unreasonably large input.
 */
export function parseRational(raw: unknown): Rational | null {
  if (raw === null || raw === undefined) return null;

  let text = String(raw).trim().replace(/,/g, '').replace(/−/g, '-');
  if (!text || text.length > MAX_RAW_LENGTH) return null;

  const match = /^([+-]?)(\d*)(?:\.(\d*))?(?:[eE]([+-]?\d+))?$/.exec(text);
  if (!match) return null;

  const integerPart = match[2] || '';
  const fractionPart = match[3] || '';
  if (!integerPart && !fractionPart) return null;

  const exponent = match[4] ? Number(match[4]) : 0;
  if (!Number.isFinite(exponent) || Math.abs(exponent) > 18) return null;

  let digits = (integerPart + fractionPart).replace(/^0+(?=\d)/, '');
  if (!digits) return { n: 0n, d: 1n };

  const scale = fractionPart.length - exponent;
  if (Math.abs(scale) > MAX_SCALE || digits.length > MAX_DIGITS) return null;

  let numerator = BigInt(digits);
  let denominator = 1n;
  // value = digits × 10^(exponent − decimalPlaces) = digits × 10^(−scale).
  // A positive scale means more decimal places than exponent, so divide.
  if (scale > 0) denominator = 10n ** BigInt(scale);
  else if (scale < 0) numerator *= 10n ** BigInt(-scale);

  if (match[1] === '-') numerator = -numerator;
  return makeRational(numerator, denominator);
}

export function add(a: Rational, b: Rational): Rational {
  return makeRational(a.n * b.d + b.n * a.d, a.d * b.d);
}

export function sub(a: Rational, b: Rational): Rational {
  return makeRational(a.n * b.d - b.n * a.d, a.d * b.d);
}

export function mul(a: Rational, b: Rational): Rational {
  return makeRational(a.n * b.n, a.d * b.d);
}

export function div(a: Rational, b: Rational): Rational {
  if (b.n === 0n) throw new Error('Division by zero');
  return makeRational(a.n * b.d, a.d * b.n);
}

export function compare(a: Rational, b: Rational): -1 | 0 | 1 {
  const left = a.n * b.d;
  const right = b.n * a.d;
  return left < right ? -1 : left > right ? 1 : 0;
}

export function isZero(value: Rational): boolean {
  return value.n === 0n;
}

/** Group digits in thousands while preserving decimals and ellipses. */
export function groupDigits(value: string): string {
  const suffix = value.endsWith('…') ? '…' : '';
  const core = suffix ? value.slice(0, -1) : value;
  const negative = core.startsWith('-');
  const unsigned = negative ? core.slice(1) : core;
  const [integerPart, fractionPart] = unsigned.split('.');
  const grouped = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${negative ? '-' : ''}${grouped}${fractionPart ? `.${fractionPart}` : ''}${suffix}`;
}

/**
 * Display a rational as a decimal. Terminating decimals are exact; repeating
 * decimals are rounded half-up to `maxDecimals` places and marked with "…".
 */
export function formatDecimal(value: Rational, maxDecimals = 8): string {
  const scale = 10n ** BigInt(maxDecimals);
  const scaled = absBig(value.n) * scale;
  const quotient = scaled / value.d;
  const remainder = scaled % value.d;
  let rounded = quotient;
  if (remainder * 2n >= value.d) rounded += 1n;

  const exact = remainder === 0n;
  let digits = rounded.toString().padStart(maxDecimals + 1, '0');
  const wholePart = digits.slice(0, digits.length - maxDecimals);
  let fractionPart = digits.slice(digits.length - maxDecimals).replace(/0+$/, '');
  if (!fractionPart && !exact) fractionPart = '0';

  const sign = value.n < 0n && rounded !== 0n ? '-' : '';
  const decimal = fractionPart ? `.${fractionPart}` : '';
  return `${sign}${wholePart}${decimal}${exact ? '' : '…'}`;
}

export function formatInput(value: Rational): string {
  return formatDecimal(value, 8);
}

interface IntegerTerms {
  terms: bigint[];
  divisor: bigint;
  commonDenominator: bigint;
  scaledTerms: bigint[];
}

/**
 * Convert rational ratio terms into integers using a common denominator.
 * With `reduce`, divide by the GCD (simplification). Without it, keep the
 * multiplied form (scaling and equivalent-ratio output).
 */
export function toIntegerTerms(values: Rational[], reduce: boolean): IntegerTerms {
  let commonDenominator = 1n;
  for (const value of values) commonDenominator = lcmBig(commonDenominator, value.d);

  const scaledTerms = values.map((value) => value.n * (commonDenominator / value.d));
  let divisor = 1n;
  if (reduce) {
    divisor = 0n;
    for (const term of scaledTerms) divisor = gcdBig(divisor, term);
    if (divisor === 0n) divisor = 1n;
  }

  const terms = scaledTerms.map((term) => term / divisor);
  const firstNonZero = terms.find((term) => term !== 0n);
  if (firstNonZero !== undefined && firstNonZero < 0n && terms[0] === 0n) {
    for (let i = 0; i < terms.length; i++) terms[i] = -terms[i];
  }

  return { terms, divisor, commonDenominator, scaledTerms };
}

export function joinRatio(terms: bigint[]): string {
  return terms.map((term) => term.toString()).join(' : ');
}

function invalid(label: string, message: string, invalidFields: string[] = []): RatioSolution {
  return {
    valid: false,
    label,
    result: '—',
    breakdown: [],
    steps: [],
    formula: '',
    error: message,
    invalidFields
  };
}

interface ParsedInputs {
  values: Record<string, Rational>;
  invalidFields: string[];
}

function parseInputs(raw: Record<string, unknown>, names: string[]): ParsedInputs {
  const values: Record<string, Rational> = {};
  const invalidFields: string[] = [];
  for (const name of names) {
    const parsed = parseRational(raw[name]);
    if (parsed) values[name] = parsed;
    else invalidFields.push(name);
  }
  return { values, invalidFields };
}

function requiredMessage(fields: string[]): string {
  const labels = fields.map((field) => field.toUpperCase()).join(', ');
  return `Enter a valid number for ${labels}. Use digits, an optional minus sign, decimals or scientific notation.`;
}

function describeTerms(terms: IntegerTerms): string {
  return joinRatio(terms.terms);
}

function simplifySolution(raw: Record<string, unknown>): RatioSolution {
  const label = 'Simplified Ratio';
  const parsed = parseInputs(raw, ['a', 'b']);
  if (parsed.invalidFields.length) return invalid(label, requiredMessage(parsed.invalidFields), parsed.invalidFields);

  const a = parsed.values.a;
  const b = parsed.values.b;
  if (isZero(a) && isZero(b)) {
    return invalid(label, 'Both terms are 0, which has no meaningful ratio. Enter at least one non-zero value.', ['a', 'b']);
  }

  const terms = toIntegerTerms([a, b], true);
  const decimal = isZero(b) ? 'undefined (division by zero)' : formatDecimal(div(a, b), 8);
  const steps: string[] = [];

  if (terms.commonDenominator > 1n) {
    steps.push(
      `Remove decimals by multiplying both terms by ${terms.commonDenominator}: ${formatInput(a)} × ${terms.commonDenominator} = ${terms.scaledTerms[0]}, ${formatInput(b)} × ${terms.commonDenominator} = ${terms.scaledTerms[1]}.`
    );
  }
  steps.push(`Find the greatest common factor: GCF(${terms.scaledTerms[0]}, ${terms.scaledTerms[1]}) = ${terms.divisor}.`);
  steps.push(`Divide both terms by ${terms.divisor}: ${terms.scaledTerms[0]} ÷ ${terms.divisor} = ${terms.terms[0]}, ${terms.scaledTerms[1]} ÷ ${terms.divisor} = ${terms.terms[1]}.`);
  steps.push(`Simplified ratio = ${describeTerms(terms)}.`);
  if (!isZero(b)) steps.push(`As a decimal, A ÷ B = ${decimal}.`);
  else steps.push('The decimal value is undefined because the second term is 0.');

  return {
    valid: true,
    label,
    result: describeTerms(terms),
    breakdown: [
      { label: 'Original ratio', value: `${formatInput(a)} : ${formatInput(b)}` },
      { label: 'Common denominator', value: terms.commonDenominator.toString() },
      { label: 'Greatest common factor', value: terms.divisor.toString(), highlight: true },
      { label: 'Simplified ratio', value: describeTerms(terms), highlight: true },
      { label: 'Decimal (A ÷ B)', value: decimal }
    ],
    steps,
    formula: 'Simplified ratio = A ÷ GCD(A, B) : B ÷ GCD(A, B)'
  };
}

function missingSolution(raw: Record<string, unknown>): RatioSolution {
  const label = 'Missing Ratio Value';
  const unknown = String(raw.unknown ?? 'D').toUpperCase();
  if (!['A', 'B', 'C', 'D'].includes(unknown)) {
    return invalid(label, 'Choose which value (A, B, C or D) to solve for.', ['unknown']);
  }

  const names = ['a', 'b', 'c', 'd'].filter((name) => name !== unknown.toLowerCase());
  const parsed = parseInputs(raw, names);
  if (parsed.invalidFields.length) {
    return invalid(label, `Enter the three known values: ${requiredMessage(parsed.invalidFields)}`, parsed.invalidFields);
  }

  const a = parsed.values.a ?? null;
  const b = parsed.values.b ?? null;
  const c = parsed.values.c ?? null;
  const d = parsed.values.d ?? null;

  if (unknown !== 'B' && b && isZero(b)) {
    return invalid(label, 'B is the denominator of A : B. Enter a non-zero value for B, or choose B as the missing value.', ['b']);
  }
  if (unknown !== 'D' && d && isZero(d)) {
    return invalid(label, 'D is the denominator of C : D. Enter a non-zero value for D, or choose D as the missing value.', ['d']);
  }

  let answer: Rational;
  let substituted: string;
  let solverStep: string;

  switch (unknown) {
    case 'D': {
      if (a && isZero(a)) {
        return invalid(
          label,
          isZero(c!)
            ? 'A and C are both 0, so any non-zero D satisfies the proportion. Enter a non-zero A for one specific answer.'
            : 'No solution exists: 0 ÷ B cannot equal a non-zero C ÷ D. Change A or C.',
          isZero(c!) ? ['a', 'c'] : ['a']
        );
      }
      answer = div(mul(b!, c!), a!);
      if (isZero(answer)) {
        return invalid(label, 'The calculation gives D = 0, which makes C : D undefined. Choose a non-zero C or change the known values.', ['c']);
      }
      substituted = `D = C × B ÷ A = ${formatInput(c!)} × ${formatInput(b!)} ÷ ${formatInput(a!)}`;
      solverStep = `D = ${groupDigits(formatDecimal(answer, 8))}.`;
      break;
    }
    case 'B': {
      if (isZero(c!)) {
        return invalid(
          label,
          isZero(a!)
            ? 'A and C are both 0, so B is not unique. Enter a non-zero value for one of them.'
            : 'No solution exists: a non-zero A ÷ B cannot equal 0 ÷ D. Change A or C.',
          isZero(a!) ? ['a', 'c'] : ['c']
        );
      }
      answer = div(mul(a!, d!), c!);
      if (isZero(answer)) {
        return invalid(label, 'The calculation gives B = 0, which makes A : B undefined. Enter a non-zero A.', ['a']);
      }
      substituted = `B = A × D ÷ C = ${formatInput(a!)} × ${formatInput(d!)} ÷ ${formatInput(c!)}`;
      solverStep = `B = ${groupDigits(formatDecimal(answer, 8))}.`;
      break;
    }
    case 'C': {
      answer = div(mul(a!, d!), b!);
      substituted = `C = A × D ÷ B = ${formatInput(a!)} × ${formatInput(d!)} ÷ ${formatInput(b!)}`;
      solverStep = `C = ${groupDigits(formatDecimal(answer, 8))}.`;
      break;
    }
    default: {
      answer = div(mul(b!, c!), d!);
      substituted = `A = B × C ÷ D = ${formatInput(b!)} × ${formatInput(c!)} ÷ ${formatInput(d!)}`;
      solverStep = `A = ${groupDigits(formatDecimal(answer, 8))}.`;
      break;
    }
  }

  const crossLeft = mul(a ?? answer, d ?? answer);
  const crossRight = mul(b ?? answer, c ?? answer);

  return {
    valid: true,
    label,
    result: `${unknown} = ${groupDigits(formatDecimal(answer, 8))}`,
    breakdown: [
      { label: 'Proportion', value: `${formatInput(a ?? answer)} : ${formatInput(b ?? answer)} = ${formatInput(c ?? answer)} : ${formatInput(d ?? answer)}` },
      { label: 'Cross products', value: `${groupDigits(formatDecimal(crossLeft, 8))} = ${groupDigits(formatDecimal(crossRight, 8))}`, highlight: true },
      { label: `Missing value ${unknown}`, value: groupDigits(formatDecimal(answer, 8)), highlight: true }
    ],
    steps: [
      `Write the proportion as fractions: A ÷ B = C ÷ D.`,
      `Cross-multiply: A × D = B × C.`,
      `Rearrange for ${unknown}: ${substituted}.`,
      solverStep,
      `Check: the cross products are both ${groupDigits(formatDecimal(crossLeft, 8))}.`
    ],
    formula: `A × D = B × C → ${unknown} found by cross-multiplication`
  };
}

function equivalentSolution(raw: Record<string, unknown>): RatioSolution {
  const label = 'Equivalent Ratio';
  const parsed = parseInputs(raw, ['a', 'b', 'factor']);
  if (parsed.invalidFields.length) return invalid(label, requiredMessage(parsed.invalidFields), parsed.invalidFields);

  const a = parsed.values.a;
  const b = parsed.values.b;
  const factor = parsed.values.factor;
  if (isZero(a) && isZero(b)) return invalid(label, 'Both terms are 0. Enter at least one non-zero term.', ['a', 'b']);
  if (isZero(factor)) return invalid(label, 'The multiplier cannot be 0. Enter any other value.', ['factor']);

  const one = makeRational(1n, 1n);
  const candidates = [one, makeRational(2n, 1n), makeRational(3n, 1n), factor];
  const multipliers: Rational[] = [];
  for (const candidate of candidates) {
    if (!multipliers.some((existing) => compare(existing, candidate) === 0)) multipliers.push(candidate);
  }

  const rows = multipliers.map((multiplier) => {
    const terms = toIntegerTerms([mul(a, multiplier), mul(b, multiplier)], false);
    return [
      formatDecimal(multiplier, 6),
      groupDigits(formatDecimal(mul(a, multiplier), 8)),
      groupDigits(formatDecimal(mul(b, multiplier), 8)),
      describeTerms(terms)
    ];
  });

  const scaled = toIntegerTerms([mul(a, factor), mul(b, factor)], false);

  return {
    valid: true,
    label,
    result: describeTerms(scaled),
    breakdown: [
      { label: 'Base ratio', value: `${formatInput(a)} : ${formatInput(b)}` },
      { label: 'Multiplier', value: formatDecimal(factor, 8), highlight: true },
      { label: 'Equivalent ratio', value: describeTerms(scaled), highlight: true }
    ],
    steps: [
      `Multiplying both terms by the same non-zero number gives an equivalent ratio.`,
      `First term: ${formatInput(a)} × ${formatDecimal(factor, 8)} = ${groupDigits(formatDecimal(mul(a, factor), 8))}.`,
      `Second term: ${formatInput(b)} × ${formatDecimal(factor, 8)} = ${groupDigits(formatDecimal(mul(b, factor), 8))}.`,
      `Equivalent ratio = ${describeTerms(scaled)}.`
    ],
    formula: 'Equivalent ratio = (A × k) : (B × k), where k ≠ 0',
    table: { headers: ['Multiplier', 'First term', 'Second term', 'Equivalent ratio'], rows }
  };
}

function compareSolution(raw: Record<string, unknown>): RatioSolution {
  const label = 'Ratio Comparison';
  const parsed = parseInputs(raw, ['a', 'b', 'c', 'd']);
  if (parsed.invalidFields.length) return invalid(label, requiredMessage(parsed.invalidFields), parsed.invalidFields);

  const { a, b, c, d } = parsed.values;
  if (isZero(b)) return invalid(label, 'B is a denominator and cannot be 0. Enter a non-zero value for B.', ['b']);
  if (isZero(d)) return invalid(label, 'D is a denominator and cannot be 0. Enter a non-zero value for D.', ['d']);

  const first = div(a, b);
  const second = div(c, d);
  const comparison = compare(first, second);
  const leftCross = mul(a, d);
  const rightCross = mul(b, c);
  const symbol = comparison === 0 ? '=' : comparison > 0 ? '>' : '<';
  const conclusion = comparison === 0
    ? 'The cross products match, so the ratios are equivalent.'
    : comparison > 0
      ? 'The first cross product is larger, so A : B is the larger ratio.'
      : 'The second cross product is larger, so C : D is the larger ratio.';

  return {
    valid: true,
    label,
    result: `${formatInput(a)} : ${formatInput(b)} ${symbol} ${formatInput(c)} : ${formatInput(d)}`,
    breakdown: [
      { label: 'A ÷ B', value: formatDecimal(first, 8) },
      { label: 'C ÷ D', value: formatDecimal(second, 8) },
      { label: 'A × D', value: groupDigits(formatDecimal(leftCross, 8)), highlight: true },
      { label: 'B × C', value: groupDigits(formatDecimal(rightCross, 8)), highlight: true }
    ],
    steps: [
      `Write each ratio as a fraction: ${formatInput(a)}/${formatInput(b)} and ${formatInput(c)}/${formatInput(d)}.`,
      `Cross-multiply: ${formatInput(a)} × ${formatInput(d)} = ${groupDigits(formatDecimal(leftCross, 8))}.`,
      `Cross-multiply: ${formatInput(b)} × ${formatInput(c)} = ${groupDigits(formatDecimal(rightCross, 8))}.`,
      conclusion
    ],
    formula: 'A : B vs C : D → compare A × D with B × C'
  };
}

function scaleSolution(raw: Record<string, unknown>): RatioSolution {
  const label = 'Scaled Ratio';
  const parsed = parseInputs(raw, ['a', 'b', 'factor']);
  if (parsed.invalidFields.length) return invalid(label, requiredMessage(parsed.invalidFields), parsed.invalidFields);

  const { a, b, factor } = parsed.values;
  if (isZero(a) && isZero(b)) return invalid(label, 'Both terms are 0. Enter at least one non-zero term.', ['a', 'b']);
  if (isZero(factor)) return invalid(label, 'The scale factor cannot be 0. Enter any other value.', ['factor']);

  const operation = String(raw.operation ?? 'multiply') === 'divide' ? 'divide' : 'multiply';
  const scaledA = operation === 'divide' ? div(a, factor) : mul(a, factor);
  const scaledB = operation === 'divide' ? div(b, factor) : mul(b, factor);
  const terms = toIntegerTerms([scaledA, scaledB], false);
  const verb = operation === 'divide' ? '÷' : '×';

  return {
    valid: true,
    label,
    result: describeTerms(terms),
    breakdown: [
      { label: 'Original ratio', value: `${formatInput(a)} : ${formatInput(b)}` },
      { label: 'Scale factor', value: formatDecimal(factor, 8), highlight: true },
      { label: 'Operation', value: operation === 'divide' ? 'Divide both terms' : 'Multiply both terms' },
      { label: 'Scaled ratio', value: describeTerms(terms), highlight: true }
    ],
    steps: [
      `Apply the scale factor to each term: ${formatInput(a)} ${verb} ${formatDecimal(factor, 8)} = ${groupDigits(formatDecimal(scaledA, 8))}.`,
      `${formatInput(b)} ${verb} ${formatDecimal(factor, 8)} = ${groupDigits(formatDecimal(scaledB, 8))}.`,
      `Scaled ratio = ${describeTerms(terms)}. Both terms changed by the same factor, so the ratio is equivalent.`
    ],
    formula: operation === 'divide'
      ? 'Scaled ratio = (A ÷ k) : (B ÷ k), where k ≠ 0'
      : 'Scaled ratio = (A × k) : (B × k), where k ≠ 0'
  };
}

function multiTermSolution(raw: Record<string, unknown>, count: 3 | 4): RatioSolution {
  const names = count === 3 ? ['a', 'b', 'c'] : ['a', 'b', 'c', 'd'];
  const label = `${count}-Part Ratio Simplified`;
  const parsed = parseInputs(raw, names);
  if (parsed.invalidFields.length) return invalid(label, requiredMessage(parsed.invalidFields), parsed.invalidFields);

  const values = names.map((name) => parsed.values[name]);
  if (values.every(isZero)) return invalid(label, 'All terms are 0. Enter at least one non-zero value.', names);

  const terms = toIntegerTerms(values, true);
  const steps: string[] = [];
  if (terms.commonDenominator > 1n) {
    steps.push(`Convert decimals to integers using the common denominator ${terms.commonDenominator}: ${values.map((v, i) => `${formatInput(v)} × ${terms.commonDenominator} = ${terms.scaledTerms[i]}`).join('; ')}.`);
  }
  steps.push(`Find the greatest common factor of ${terms.scaledTerms.join(', ')}: GCF = ${terms.divisor}.`);
  steps.push(`Divide every term by ${terms.divisor}: ${terms.terms.join(' : ')}.`);

  return {
    valid: true,
    label,
    result: describeTerms(terms),
    breakdown: [
      { label: 'Original ratio', value: values.map(formatInput).join(' : ') },
      { label: 'Greatest common factor', value: terms.divisor.toString(), highlight: true },
      { label: 'Simplified ratio', value: describeTerms(terms), highlight: true }
    ],
    steps,
    formula: `${count}-part simplified ratio = A ÷ GCF : B ÷ GCF : ...`
  };
}

function percentageSolution(raw: Record<string, unknown>): RatioSolution {
  const label = 'Ratio to Percentage';
  const parsed = parseInputs(raw, ['a', 'b']);
  if (parsed.invalidFields.length) return invalid(label, requiredMessage(parsed.invalidFields), parsed.invalidFields);

  const { a, b } = parsed.values;
  if (a.n < 0n || b.n < 0n) {
    const negatives = [a.n < 0n ? 'A' : '', b.n < 0n ? 'B' : ''].filter(Boolean);
    return invalid(label, `${negatives.join(' and ')} must be zero or positive for percentage shares. Remove the minus sign.`, negatives.map((n) => n.toLowerCase()));
  }

  const total = add(a, b);
  if (isZero(total)) return invalid(label, 'Both terms are 0, so there is no whole to divide. Enter at least one positive term.', ['a', 'b']);

  const hundred = makeRational(100n, 1n);
  const shareA = mul(div(a, total), hundred);
  const shareB = mul(div(b, total), hundred);
  const percentA = `${formatDecimal(shareA, 4)}%`;
  const percentB = `${formatDecimal(shareB, 4)}%`;

  return {
    valid: true,
    label,
    result: `${percentA} : ${percentB}`,
    breakdown: [
      { label: 'Total parts', value: groupDigits(formatDecimal(total, 8)) },
      { label: 'First share', value: percentA, highlight: true },
      { label: 'Second share', value: percentB, highlight: true }
    ],
    steps: [
      `Add the ratio parts to find the whole: ${formatInput(a)} + ${formatInput(b)} = ${groupDigits(formatDecimal(total, 8))}.`,
      `First share: ${formatInput(a)} ÷ ${groupDigits(formatDecimal(total, 8))} × 100 = ${percentA}.`,
      `Second share: ${formatInput(b)} ÷ ${groupDigits(formatDecimal(total, 8))} × 100 = ${percentB}.`,
      `Check: ${percentA} + ${percentB} = 100%.`
    ],
    formula: 'Share % = part ÷ (sum of all parts) × 100',
    table: {
      headers: ['Part', 'Fraction of whole', 'Percentage'],
      rows: [
        ['First (A)', `${formatInput(a)}/${groupDigits(formatDecimal(total, 8))}`, percentA],
        ['Second (B)', `${formatInput(b)}/${groupDigits(formatDecimal(total, 8))}`, percentB]
      ]
    }
  };
}

function fractionSolution(raw: Record<string, unknown>): RatioSolution {
  const label = 'Ratio as a Fraction';
  const parsed = parseInputs(raw, ['a', 'b']);
  if (parsed.invalidFields.length) return invalid(label, requiredMessage(parsed.invalidFields), parsed.invalidFields);

  const { a, b } = parsed.values;
  if (isZero(b)) return invalid(label, 'A ratio cannot be written as a fraction when B is 0. Enter a non-zero denominator.', ['b']);

  const fraction = div(a, b);
  const fractionText = fraction.d === 1n ? fraction.n.toString() : `${fraction.n}/${fraction.d}`;
  const rawNumerator = a.n * b.d;
  const rawDenominator = a.d * b.n;
  const rawDivisor = gcdBig(absBig(rawNumerator), absBig(rawDenominator)) || 1n;

  return {
    valid: true,
    label,
    result: fractionText,
    breakdown: [
      { label: 'Unreduced fraction', value: `${rawNumerator}/${rawDenominator}` },
      { label: 'Greatest common factor', value: rawDivisor.toString() },
      { label: 'Simplified fraction', value: fractionText, highlight: true },
      { label: 'Decimal value', value: formatDecimal(fraction, 8), highlight: true }
    ],
    steps: [
      `Write the ratio A : B as the fraction ${formatInput(a)}/${formatInput(b)} = ${rawNumerator}/${rawDenominator}.`,
      `Find the greatest common factor: GCF(${absBig(rawNumerator)}, ${absBig(rawDenominator)}) = ${rawDivisor}.`,
      `Divide both by that factor to get ${fractionText}.`,
      `Decimal form: ${formatInput(a)} ÷ ${formatInput(b)} = ${formatDecimal(fraction, 8)}.`
    ],
    formula: 'A : B = A/B (then reduce by the GCD)'
  };
}

function divideSolution(raw: Record<string, unknown>): RatioSolution {
  const label = 'Divided Amounts';
  const count = Number(raw.n) === 3 ? 3 : Number(raw.n) === 4 ? 4 : 2;
  const names = ['total', ...['a', 'b', 'c', 'd'].slice(0, count)];
  const parsed = parseInputs(raw, names);
  if (parsed.invalidFields.length) return invalid(label, requiredMessage(parsed.invalidFields), parsed.invalidFields);

  const total = parsed.values.total;
  const parts = names.slice(1).map((name) => parsed.values[name]);
  if (total.n < 0n) return invalid(label, 'The amount to divide cannot be negative. Enter zero or a positive amount.', ['total']);
  if (parts.some((part) => part.n < 0n)) {
    const bad = names.slice(1).filter((name) => parsed.values[name].n < 0n);
    return invalid(label, `Ratio parts must be zero or positive. Remove the minus sign from ${bad.map((n) => n.toUpperCase()).join(', ')}.`, bad);
  }

  const partSum = parts.reduce((sum, part) => add(sum, part), makeRational(0n, 1n));
  if (isZero(partSum)) return invalid(label, 'All ratio parts are 0. Enter at least one positive part.', names.slice(1));

  const shares = parts.map((part) => mul(total, div(part, partSum)));
  const unit = div(total, partSum);
  const rows = parts.map((part, index) => [
    `Part ${index + 1}`,
    groupDigits(formatDecimal(part, 8)),
    `${groupDigits(formatDecimal(total, 8))} × ${groupDigits(formatDecimal(part, 8))} ÷ ${groupDigits(formatDecimal(partSum, 8))}`,
    groupDigits(formatDecimal(shares[index], 8))
  ]);

  return {
    valid: true,
    label,
    result: shares.map((share) => groupDigits(formatDecimal(share, 8))).join(' and '),
    breakdown: [
      { label: 'Amount to divide', value: groupDigits(formatDecimal(total, 8)) },
      { label: 'Sum of ratio parts', value: groupDigits(formatDecimal(partSum, 8)) },
      { label: 'Value of one part', value: groupDigits(formatDecimal(unit, 8)), highlight: true },
      ...shares.map((share, index) => ({ label: `Share ${index + 1}`, value: groupDigits(formatDecimal(share, 8)), highlight: true }))
    ],
    steps: [
      `Add the ratio parts: ${parts.map((part) => groupDigits(formatDecimal(part, 8))).join(' + ')} = ${groupDigits(formatDecimal(partSum, 8))}.`,
      `Find the value of one part: ${groupDigits(formatDecimal(total, 8))} ÷ ${groupDigits(formatDecimal(partSum, 8))} = ${groupDigits(formatDecimal(unit, 8))}.`,
      ...shares.map((share, index) => `Part ${index + 1}: ${groupDigits(formatDecimal(unit, 8))} × ${groupDigits(formatDecimal(parts[index], 8))} = ${groupDigits(formatDecimal(share, 8))}.`),
      `Check: the shares add up to ${groupDigits(formatDecimal(shares.reduce((sum, share) => add(sum, share), makeRational(0n, 1n)), 8))}.`
    ],
    formula: 'Share = amount × ratio part ÷ (sum of all ratio parts)',
    table: { headers: ['Share', 'Ratio term', 'Calculation', 'Amount'], rows }
  };
}

const SOLVERS: Record<RatioMode, (raw: Record<string, unknown>) => RatioSolution> = {
  simplify: simplifySolution,
  missing: missingSolution,
  equivalent: equivalentSolution,
  compare: compareSolution,
  scale: scaleSolution,
  three: (raw) => multiTermSolution(raw, 3),
  four: (raw) => multiTermSolution(raw, 4),
  percentage: percentageSolution,
  fraction: fractionSolution,
  divide: divideSolution
};

export function solveRatio(mode: RatioMode, raw: Record<string, unknown>): RatioSolution {
  const solver = SOLVERS[mode];
  if (!solver) return invalid('Ratio Calculator', 'Choose a valid calculator mode.');
  try {
    return solver(raw);
  } catch {
    return invalid('Ratio Calculator', 'This calculation is not defined for the entered values. Check for division by zero.');
  }
}

export const RATIO_MODE_LABELS: Record<RatioMode, string> = {
  simplify: 'Simplify Ratio',
  missing: 'Find Missing Value',
  equivalent: 'Equivalent Ratios',
  compare: 'Compare Ratios',
  scale: 'Ratio Scaling',
  three: 'Three-Part Ratio',
  four: 'Four-Part Ratio',
  percentage: 'Ratio to Percentage',
  fraction: 'Ratio to Fraction / Decimal',
  divide: 'Divide Amount in a Ratio'
};
