/**
 * Mathematics Calculation Utilities
 */

export function calculatePercentageOf(percentage: number, total: number): number {
  return Number(((percentage / 100) * total).toFixed(4));
}

export function calculateWhatPercentageIs(value: number, total: number): number {
  if (total === 0) return 0;
  return Number(((value / total) * 100).toFixed(2));
}

export function calculatePercentageChange(originalValue: number, newValue: number): {
  percentageChange: number;
  type: 'increase' | 'decrease' | 'no change';
  difference: number;
} {
  if (originalValue === 0) {
    return { percentageChange: 0, type: 'no change', difference: 0 };
  }
  const diff = newValue - originalValue;
  const change = Number(((diff / Math.abs(originalValue)) * 100).toFixed(2));
  const type = change > 0 ? 'increase' : change < 0 ? 'decrease' : 'no change';

  return {
    percentageChange: Math.abs(change),
    type,
    difference: Number(diff.toFixed(2))
  };
}

/**
 * Calculates mean, median, min, max, count, and sum from numbers
 */
export function calculateAverage(numbers: number[]): {
  mean: number;
  median: number;
  count: number;
  sum: number;
  min: number;
  max: number;
} {
  if (!numbers || numbers.length === 0) {
    return { mean: 0, median: 0, count: 0, sum: 0, min: 0, max: 0 };
  }

  const valid = numbers.filter(n => !isNaN(n));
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

/**
 * Greatest Common Divisor for ratio/fraction simplification
 */
export function gcd(a: number, b: number): number {
  a = Math.abs(Math.round(a));
  b = Math.abs(Math.round(b));
  while (b) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a;
}

export function simplifyRatio(a: number, b: number): { simplified: string; factorA: number; factorB: number; divisor: number; decimal: number } {
  if (b === 0) return { simplified: `${a} : 0`, factorA: a, factorB: 0, divisor: 0, decimal: 0 };
  const divisor = gcd(a, b);
  return {
    simplified: `${a / divisor} : ${b / divisor}`,
    factorA: a / divisor,
    factorB: b / divisor,
    divisor,
    decimal: Number((a / b).toFixed(6))
  };
}

export function calculateSquareRoot(n: number): { root: number; square: number } {
  return {
    root: n >= 0 ? Number(Math.sqrt(n).toFixed(6)) : 0,
    square: Number((n * n).toFixed(2))
  };
}

/**
 * Percentage Increase / Decrease between two values
 */
export function calculatePercentageIncrease(originalValue: number, newValue: number): {
  percentageChange: number;
  type: 'increase' | 'decrease' | 'no change';
  difference: number;
  valid: boolean;
} {
  if (originalValue === 0) {
    return { percentageChange: 0, type: 'no change', difference: 0, valid: false };
  }
  const difference = newValue - originalValue;
  const change = (difference / Math.abs(originalValue)) * 100;
  const type = change > 0 ? 'increase' : change < 0 ? 'decrease' : 'no change';
  return {
    percentageChange: Math.abs(change),
    type,
    difference: Number(difference.toFixed(4)),
    valid: true
  };
}

/**
 * Fraction arithmetic: add, subtract, multiply, divide two fractions a/b and c/d.
 * Result reduced to lowest terms via GCD.
 */
export function calculateFraction(numA: number, denA: number, numB: number, denB: number, operation: 'add' | 'subtract' | 'multiply' | 'divide'): {
  valid: boolean;
  numerator: number;
  denominator: number;
  whole: number;
  remainder: number;
  decimal: number;
  mixed: string;
} {
  if (denA === 0 || denB === 0) return { valid: false, numerator: 0, denominator: 1, whole: 0, remainder: 0, decimal: 0, mixed: 'Undefined' };
  if (operation === 'divide' && numB === 0) return { valid: false, numerator: 0, denominator: 1, whole: 0, remainder: 0, decimal: 0, mixed: 'Undefined' };

  let num: number;
  let den: number;
  switch (operation) {
    case 'add':
      num = numA * denB + numB * denA;
      den = denA * denB;
      break;
    case 'subtract':
      num = numA * denB - numB * denA;
      den = denA * denB;
      break;
    case 'multiply':
      num = numA * numB;
      den = denA * denB;
      break;
    case 'divide':
      num = numA * denB;
      den = denA * numB;
      break;
    default:
      num = numA * denB + numB * denA;
      den = denA * denB;
  }

  // Normalise sign so denominator is positive
  if (den < 0) { num = -num; den = -den; }

  const divisor = gcd(num, den);
  const simplifiedNum = num / divisor;
  const simplifiedDen = den / divisor;

  const absNum = Math.abs(simplifiedNum);
  const whole = Math.floor(absNum / simplifiedDen);
  const remainder = absNum % simplifiedDen;
  const sign = simplifiedNum < 0 ? -1 : 1;
  const decimal = Number((simplifiedNum / simplifiedDen).toFixed(6));

  let mixed: string;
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

export function evaluateExpression(expr: string, mode: 'DEG' | 'RAD' = 'DEG'): number {
  let angleMode = mode;
  const funcs = ['sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'log', 'ln', 'exp', 'sqrt', 'cbrt', 'abs'];
  const constants: Record<string, number> = { π: Math.PI, e: Math.E, pi: Math.PI };

  type Token = { type: string; value: any };
  const tokens: Token[] = [];
  let i = 0;

  while (i < expr.length) {
    const ch = expr[i];
    if (/\s/.test(ch)) { i++; continue; }
    if (/[0-9.]/.test(ch)) {
      let num = '';
      while (i < expr.length && /[0-9.]/.test(expr[i])) { num += expr[i]; i++; }
      tokens.push({ type: 'NUMBER', value: parseFloat(num) });
      continue;
    }
    if (/[a-zA-Z]/.test(ch)) {
      let word = '';
      while (i < expr.length && /[a-zA-Z]/.test(expr[i])) { word += expr[i]; i++; }
      if (funcs.includes(word)) tokens.push({ type: 'FUNCTION', value: word });
      else if (word in constants) tokens.push({ type: 'CONSTANT', value: constants[word] });
      else throw new Error(`Unknown identifier: ${word}`);
      continue;
    }
    if (ch === '(') { tokens.push({ type: 'LPAREN', value: ch }); i++; continue; }
    if (ch === ')') { tokens.push({ type: 'RPAREN', value: ch }); i++; continue; }
    if (ch === ',') { tokens.push({ type: 'COMMA', value: ch }); i++; continue; }
    if ('+-*/^%!'.includes(ch)) { tokens.push({ type: 'OPERATOR', value: ch }); i++; continue; }
    throw new Error(`Unexpected character: ${ch}`);
  }
  tokens.push({ type: 'EOF', value: null });

  let pos = 0;
  const peek = (): Token => tokens[pos];
  const advance = (): Token => tokens[pos++];
  const expect = (type: string): Token => {
    const tok = peek();
    if (tok.type !== type) throw new Error(`Expected ${type}, got ${tok.type}`);
    return advance();
  };

  const applyFunc = (name: string, args: number[]): number => {
    const rad = (angleMode === 'DEG') ? Math.PI / 180 : 1;
    switch (name) {
      case 'sin': return Math.sin(args[0] * rad);
      case 'cos': return Math.cos(args[0] * rad);
      case 'tan': return Math.tan(args[0] * rad);
      case 'asin': {
        if (args[0] < -1 || args[0] > 1) throw new Error('asin domain error');
        return Math.asin(args[0]) / rad;
      }
      case 'acos': {
        if (args[0] < -1 || args[0] > 1) throw new Error('acos domain error');
        return Math.acos(args[0]) / rad;
      }
      case 'atan': return Math.atan(args[0]) / rad;
      case 'log': {
        if (args[0] <= 0) throw new Error('log domain error');
        return Math.log10(args[0]);
      }
      case 'ln': {
        if (args[0] <= 0) throw new Error('ln domain error');
        return Math.log(args[0]);
      }
      case 'exp': return Math.exp(args[0]);
      case 'sqrt': {
        if (args[0] < 0) throw new Error('sqrt domain error');
        return Math.sqrt(args[0]);
      }
      case 'cbrt': return Math.cbrt(args[0]);
      case 'abs': return Math.abs(args[0]);
      default: throw new Error(`Unknown function: ${name}`);
    }
  };

  const factorial = (n: number): number => {
    let result = 1;
    for (let k = 2; k <= n; k++) result *= k;
    return result;
  };

  function parse(): number {
    const val = additive();
    if (peek().type !== 'EOF') throw new Error('Unexpected token after expression');
    return val;
  }

  function additive(): number {
    let left = multiplicative();
    while (peek().type === 'OPERATOR' && (peek().value === '+' || peek().value === '-')) {
      const op = advance().value;
      const right = multiplicative();
      left = op === '+' ? left + right : left - right;
    }
    return left;
  }

  function multiplicative(): number {
    let left = unary();
    while (peek().type === 'OPERATOR' && (peek().value === '*' || peek().value === '/' || peek().value === '%')) {
      const op = advance().value;
      const right = unary();
      if (op === '*') left = left * right;
      else if (op === '/') { if (right === 0) throw new Error('Division by zero'); left = left / right; }
      else left = left % right;
    }
    return left;
  }

  function unary(): number {
    const tok = peek();
    if (tok.type === 'OPERATOR' && (tok.value === '+' || tok.value === '-')) {
      advance();
      const val = unary();
      return tok.value === '-' ? -val : val;
    }
    return power();
  }

  function power(): number {
    const base = postfix();
    if (peek().type === 'OPERATOR' && peek().value === '^') {
      advance();
      const exp = unary();
      return Math.pow(base, exp);
    }
    return base;
  }

  function postfix(): number {
    let val = primary();
    while (peek().type === 'OPERATOR' && peek().value === '!') {
      advance();
      if (!Number.isInteger(val) || val < 0) throw new Error('Factorial undefined');
      val = factorial(val);
    }
    return val;
  }

  function primary(): number {
    let val: number;
    const tok = peek();
    if (tok.type === 'NUMBER') { advance(); val = tok.value; }
    else if (tok.type === 'CONSTANT') { advance(); val = tok.value; }
    else if (tok.type === 'FUNCTION') {
      const name = advance().value;
      expect('LPAREN');
      const args: number[] = [];
      if (peek().type !== 'RPAREN') {
        args.push(additive());
        while (peek().type === 'COMMA') { advance(); args.push(additive()); }
      }
      expect('RPAREN');
      val = applyFunc(name, args);
    }
    else if (tok.type === 'LPAREN') {
      advance();
      val = additive();
      expect('RPAREN');
    }
    else throw new Error(`Unexpected token: ${tok.type}`);

    const next = peek();
    if (next.type === 'NUMBER' || next.type === 'CONSTANT' || next.type === 'FUNCTION' || next.type === 'LPAREN') {
      val = val * primary();
    }
    return val;
  }

  return parse();
}

export function calculateProbability(mode: string, params: Record<string, any>): { primaryResult: string; primaryLabel: string; breakdown: { label: string; value: string; highlight?: boolean }[]; steps: string[] } {
  const pA = Number(params.pA) || 0;
  const pB = Number(params.pB) || 0;
  const pAandB = Number(params.pAandB) || 0;
  const n = Number(params.n) || 0;
  const r = Number(params.r) || 0;
  const p = Number(params.p) || 0;

  const nCr = (nn: number, rr: number): number => {
    if (rr < 0 || rr > nn) return 0;
    let result = 1;
    for (let i = 0; i < rr; i++) result = result * (nn - i) / (i + 1);
    return result;
  };

  switch (mode) {
    case 'single': {
      if (pA < 0 || pA > 1) throw new Error('P(A) must be between 0 and 1');
      return {
        primaryLabel: 'P(A)',
        primaryResult: `${(pA * 100).toFixed(4)}% (${pA})`,
        breakdown: [{ label: 'Probability of A', value: pA.toFixed(4), highlight: true }],
        steps: [`P(A) = ${pA}`]
      };
    }
    case 'combined': {
      const union = pA + pB - pAandB;
      return {
        primaryLabel: 'P(A ∪ B)',
        primaryResult: `${(union * 100).toFixed(4)}% (${union.toFixed(4)})`,
        breakdown: [
          { label: 'P(A)', value: pA.toFixed(4) },
          { label: 'P(B)', value: pB.toFixed(4) },
          { label: 'P(A ∩ B)', value: pAandB.toFixed(4), highlight: true }
        ],
        steps: [`P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = ${pA} + ${pB} − ${pAandB} = ${union.toFixed(4)}`]
      };
    }
    case 'conditional': {
      if (pA <= 0) throw new Error('P(A) must be greater than 0 for conditional probability');
      const cond = pAandB / pA;
      return {
        primaryLabel: 'P(B \| A)',
        primaryResult: `${(cond * 100).toFixed(4)}% (${cond.toFixed(4)})`,
        breakdown: [
          { label: 'P(A ∩ B)', value: pAandB.toFixed(4) },
          { label: 'P(A)', value: pA.toFixed(4), highlight: true }
        ],
        steps: [`P(B \| A) = P(A ∩ B) / P(A) = ${pAandB} / ${pA} = ${cond.toFixed(4)}`]
      };
    }
    case 'combinations': {
      if (n < 0 || r < 0 || r > n) throw new Error('Invalid n or r');
      const comb = nCr(n, r);
      return {
        primaryLabel: 'nCr (Combinations)',
        primaryResult: `${Math.round(comb)}`,
        breakdown: [
          { label: 'n (total items)', value: String(n) },
          { label: 'r (chosen)', value: String(r), highlight: true }
        ],
        steps: [`nCr = n! / (r! × (n−r)!) = ${Math.round(comb)}`]
      };
    }
    case 'permutations': {
      if (n < 0 || r < 0 || r > n) throw new Error('Invalid n or r');
      let result = 1;
      for (let i = 0; i < r; i++) result = result * (n - i);
      return {
        primaryLabel: 'nPr (Permutations)',
        primaryResult: `${Math.round(result)}`,
        breakdown: [
          { label: 'n (total items)', value: String(n) },
          { label: 'r (chosen)', value: String(r), highlight: true }
        ],
        steps: [`nPr = n! / (n−r)! = ${Math.round(result)}`]
      };
    }
    case 'binomial': {
      if (p < 0 || p > 1 || n < 0 || r < 0 || r > n) throw new Error('Invalid binomial parameters');
      const comb = nCr(n, r);
      const prob = comb * Math.pow(p, r) * Math.pow(1 - p, n - r);
      return {
        primaryLabel: 'P(X = k)',
        primaryResult: `${(prob * 100).toFixed(4)}% (${prob.toFixed(6)})`,
        breakdown: [
          { label: 'n (trials)', value: String(n) },
          { label: 'k (successes)', value: String(r), highlight: true },
          { label: 'p (success probability)', value: p.toFixed(4) }
        ],
        steps: [`P(X=k) = C(n,k) × pᵏ × (1−p)^(n−k) = ${prob.toFixed(6)}`]
      };
    }
    default:
      throw new Error('Invalid probability mode');
  }
}

export function calculateGCDMulti(numbers: number[]): number {
  let result = numbers[0];
  for (let i = 1; i < numbers.length; i++) result = gcd(result, numbers[i]);
  return result;
}

export function calculateLCMMulti(numbers: number[]): number {
  let result = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    result = Math.abs(result * numbers[i]) / gcd(result, numbers[i]);
  }
  return result;
}

export function calculateStatistics(numbers: number[], datasetType: 'sample' | 'population'): { mean: number; median: number; mode: number[]; range: number; variance: number; stdDev: number; min: number; max: number; count: number; sum: number; q1: number; q3: number } {
  const valid = numbers.filter(n => !isNaN(n));
  if (valid.length === 0) throw new Error('No valid numbers');

  const count = valid.length;
  const sum = valid.reduce((a, b) => a + b, 0);
  const mean = Number((sum / count).toFixed(4));
  const sorted = [...valid].sort((a, b) => a - b);
  const min = sorted[0];
  const max = sorted[count - 1];
  const range = Number((max - min).toFixed(4));

  const mid = Math.floor(count / 2);
  const median = count % 2 !== 0 ? sorted[mid] : Number(((sorted[mid - 1] + sorted[mid]) / 2).toFixed(4));

  const freq: Record<number, number> = {};
  valid.forEach(n => { freq[n] = (freq[n] || 0) + 1; });
  const maxFreq = Math.max(...Object.values(freq));
  const mode = maxFreq <= 1 ? [] : Object.entries(freq)
    .filter(([, v]) => v === maxFreq)
    .map(([k]) => Number(k));

  const meanDevSq = valid.reduce((acc, n) => acc + Math.pow(n - mean, 2), 0);
  const divisor = datasetType === 'sample' ? count - 1 : count;
  const variance = Number((meanDevSq / divisor).toFixed(4));
  const stdDev = Number(Math.sqrt(variance).toFixed(4));

  const q1Idx = Math.max(0, Math.ceil(count * 0.25) - 1);
  const q3Idx = Math.min(count - 1, Math.ceil(count * 0.75) - 1);
  const q1 = sorted[q1Idx];
  const q3 = sorted[q3Idx];

  return { mean, median, mode, range, variance, stdDev, min, max, count, sum, q1, q3 };
}

export function calculateQuadratic(a: number, b: number, c: number): { discriminant: number; roots: string[]; vertex: { h: number; k: number }; axisOfSymmetry: number; nature: string } {
  if (a === 0) throw new Error('Not a quadratic equation (a cannot be 0)');
  const discriminant = Number((b * b - 4 * a * c).toFixed(6));
  const axis = Number((-b / (2 * a)).toFixed(6));
  const h = axis;
  const k = Number((a * h * h + b * h + c).toFixed(6));

  let roots: string[];
  let nature: string;

  if (discriminant > 0) {
    const sqrtD = Math.sqrt(discriminant);
    const r1 = Number(((-b + sqrtD) / (2 * a)).toFixed(6));
    const r2 = Number(((-b - sqrtD) / (2 * a)).toFixed(6));
    roots = [String(r1), String(r2)];
    nature = 'Two real distinct roots';
  } else if (discriminant === 0) {
    const r = Number((-b / (2 * a)).toFixed(6));
    roots = [String(r)];
    nature = 'One real repeated root';
  } else {
    const realPart = Number((-b / (2 * a)).toFixed(6));
    const imagPart = Number((Math.sqrt(-discriminant) / (2 * a)).toFixed(6));
    roots = [`${realPart} + ${imagPart}i`, `${realPart} − ${imagPart}i`];
    nature = 'Two complex conjugate roots';
  }

  return { discriminant, roots, vertex: { h, k }, axisOfSymmetry: axis, nature };
}

// ============================================================================
// Area Calculator
// ============================================================================

export type AreaShape = 'circle' | 'rectangle' | 'triangle' | 'square';

export interface AreaResult {
  shape: AreaShape;
  area: number;
  perimeter: number;
  unitLabel: string;
}

export function calculateArea(
  shape: AreaShape,
  dimensionA: number,
  dimensionB: number = 0
): AreaResult {
  const a = Math.max(0, dimensionA);
  const b = Math.max(0, dimensionB);
  let area = 0;
  let perimeter = 0;
  let unitLabel = 'square units';

  switch (shape) {
    case 'circle': {
      const r = a;
      area = Math.PI * r * r;
      perimeter = 2 * Math.PI * r;
      unitLabel = 'square units';
      break;
    }
    case 'rectangle': {
      area = a * b;
      perimeter = 2 * (a + b);
      unitLabel = 'square units';
      break;
    }
    case 'triangle': {
      area = 0.5 * a * b;
      perimeter = a + b + Math.sqrt(a * a + b * b);
      unitLabel = 'square units';
      break;
    }
    case 'square': {
      area = a * a;
      perimeter = 4 * a;
      unitLabel = 'square units';
      break;
    }
  }

  return {
    shape,
    area: Number(area.toFixed(4)),
    perimeter: Number(perimeter.toFixed(4)),
    unitLabel
  };
}

/**
 * Percentage Decrease between two values.
 * ((Original − New) / Original) × 100
 */
export function calculatePercentageDecrease(originalValue: number, newValue: number): {
  valid: boolean;
  percentageDecrease: number;
  difference: number;
  type: 'decrease' | 'increase' | 'no change';
} {
  if (originalValue === 0) {
    return { valid: false, percentageDecrease: 0, difference: 0, type: 'no change' };
  }
  const difference = originalValue - newValue;
  const change = (difference / Math.abs(originalValue)) * 100;
  const type = change > 0 ? 'decrease' : change < 0 ? 'increase' : 'no change';
  return {
    valid: true,
    percentageDecrease: Number(change.toFixed(4)),
    difference: Number(difference.toFixed(4)),
    type
  };
}

/**
 * Signed Percent Change between two values.
 * ((New − Original) / |Original|) × 100
 */
export function calculatePercentChange(originalValue: number, newValue: number): {
  valid: boolean;
  percentageChange: number;
  difference: number;
  type: 'increase' | 'decrease' | 'no change';
} {
  if (originalValue === 0) {
    return { valid: false, percentageChange: 0, difference: 0, type: 'no change' };
  }
  const difference = newValue - originalValue;
  const change = (difference / Math.abs(originalValue)) * 100;
  const type = change > 0 ? 'increase' : change < 0 ? 'decrease' : 'no change';
  return {
    valid: true,
    percentageChange: Number(change.toFixed(4)),
    difference: Number(difference.toFixed(4)),
    type
  };
}

/**
 * Percentage Difference between two values.
 * (|A − B| / ((|A| + |B|) / 2)) × 100
 */
export function calculatePercentDifference(valueA: number, valueB: number): {
  valid: boolean;
  percentageDifference: number;
  difference: number;
  average: number;
} {
  const difference = Math.abs(valueA - valueB);
  const average = (Math.abs(valueA) + Math.abs(valueB)) / 2;
  if (average === 0) {
    return { valid: false, percentageDifference: 0, difference: 0, average: 0 };
  }
  return {
    valid: true,
    percentageDifference: Number(((difference / average) * 100).toFixed(4)),
    difference: Number(difference.toFixed(4)),
    average: Number(average.toFixed(4))
  };
}

export type ReversePercentageMode =
  | 'original-increase'
  | 'original-decrease'
  | 'original-discount'
  | 'whole-from-part';

/**
 * Reverse percentage problems: recover an original value from a known
 * percentage change, or recover a whole from a known part and percentage.
 */
export function calculateReversePercentage(
  mode: ReversePercentageMode,
  knownValue: number,
  percentage: number
): {
  valid: boolean;
  result: number;
  error?: string;
} {
  if (mode === 'original-increase') {
    const divisor = 1 + percentage / 100;
    if (divisor <= 0) return { valid: false, result: 0, error: 'Increase percentage must be greater than −100%.' };
    return { valid: true, result: Number((knownValue / divisor).toFixed(4)) };
  }

  if (mode === 'original-decrease' || mode === 'original-discount') {
    const divisor = 1 - percentage / 100;
    if (divisor <= 0) return { valid: false, result: 0, error: 'Discount/decrease percentage must be less than 100%.' };
    return { valid: true, result: Number((knownValue / divisor).toFixed(4)) };
  }

  // whole-from-part
  if (percentage === 0) {
    return { valid: false, result: 0, error: 'Percentage cannot be zero when finding a whole from a part.' };
  }
  return { valid: true, result: Number(((knownValue * 100) / percentage).toFixed(4)) };
}

/**
 * Percentage of a number: (Percentage / 100) × Number
 */
export function calculatePercentageOfNumber(percentage: number, numberValue: number): number {
  return Number(((percentage / 100) * numberValue).toFixed(4));
}

/**
 * Exponent / Power Calculator
 */
export interface ExponentResult {
  base: number;
  exponent: number;
  result: number;
}

export function calculateExponent(base: number, exponent: number): ExponentResult {
  const result = Math.pow(base, exponent);
  return {
    base,
    exponent,
    result: Number.isFinite(result) ? Number(result.toFixed(6)) : result
  };
}

