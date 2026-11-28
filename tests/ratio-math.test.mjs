import assert from 'node:assert/strict';
import test from 'node:test';

import {
  add,
  compare,
  formatDecimal,
  gcdBig,
  groupDigits,
  makeRational,
  parseRational,
  solveRatio
} from '../src/utils/calculations/ratio.ts';

function solution(mode, values) {
  const result = solveRatio(mode, values);
  assert.equal(result.valid, true, `${mode}: ${result.error ?? 'unexpected invalid result'}`);
  return result;
}

test('exact rational parsing accepts integers, decimals and scientific notation', () => {
  assert.deepEqual(parseRational('24'), { n: 24n, d: 1n });
  assert.deepEqual(parseRational('0.5'), { n: 1n, d: 2n });
  assert.deepEqual(parseRational('−2'), { n: -2n, d: 1n });
  assert.deepEqual(parseRational('1,250'), { n: 1250n, d: 1n });
  assert.deepEqual(parseRational('1.5e2'), { n: 150n, d: 1n });
  assert.deepEqual(parseRational('2e-2'), { n: 1n, d: 50n });
  assert.equal(parseRational(''), null);
  assert.equal(parseRational('abc'), null);
  assert.equal(parseRational('1/3'), null);
  assert.equal(parseRational('1e19'), null);
  assert.equal(parseRational('123456789012345678901234567'), null);
});

test('decimal arithmetic stays exact and formats without floating-point drift', () => {
  const sum = add(parseRational('0.1'), parseRational('0.2'));
  assert.equal(compare(sum, parseRational('0.3')), 0);
  assert.equal(formatDecimal(sum), '0.3');
  assert.equal(formatDecimal(makeRational(2n, 3n)), '0.66666667…');
  assert.equal(groupDigits('1234567.89…'), '1,234,567.89…');
});

test('simplify mode reduces integers, decimals, zeros and negatives', () => {
  assert.equal(solution('simplify', { a: 24, b: 36 }).result, '2 : 3');
  assert.equal(solution('simplify', { a: 100, b: 250 }).result, '2 : 5');
  assert.equal(solution('simplify', { a: '0.5', b: '1.5' }).result, '1 : 3');
  assert.equal(solution('simplify', { a: -2, b: 4 }).result, '-1 : 2');
  assert.equal(solution('simplify', { a: 0, b: 5 }).result, '0 : 1');
  assert.equal(solution('simplify', { a: 5, b: 0 }).result, '1 : 0');
  assert.match(solution('simplify', { a: 5, b: 0 }).breakdown.find((item) => item.label.startsWith('Decimal'))?.value ?? '', /undefined/);
});

test('simplify mode handles large numbers and rejects unusable input', () => {
  const large = solution('simplify', {
    a: '100000000000000000000',
    b: '200000000000000000000'
  });
  assert.equal(large.result, '1 : 2');

  assert.deepEqual(solveRatio('simplify', { a: '', b: 4 }).invalidFields, ['a']);
  assert.deepEqual(solveRatio('simplify', {}).invalidFields, ['a', 'b']);
  assert.equal(solveRatio('simplify', { a: 0, b: 0 }).valid, false);
});

test('missing-value mode solves every unknown letter with a proportion', () => {
  assert.equal(solution('missing', { a: 3, b: 4, c: 600, unknown: 'D' }).result, 'D = 800');
  assert.equal(solution('missing', { a: 3, b: 4, d: 8, unknown: 'C' }).result, 'C = 6');
  assert.equal(solution('missing', { a: 3, d: 8, c: 6, unknown: 'B' }).result, 'B = 4');
  assert.equal(solution('missing', { b: 4, c: 6, d: 8, unknown: 'A' }).result, 'A = 3');

  assert.equal(solveRatio('missing', { a: 0, b: 4, c: 600, unknown: 'D' }).valid, false);
  assert.equal(solveRatio('missing', { a: 3, b: 0, c: 6, unknown: 'C' }).valid, false);
  assert.equal(solveRatio('missing', { a: 3, b: 4, c: 6, d: 0, unknown: 'A' }).valid, false);
  assert.equal(solveRatio('missing', { a: 3, b: 4, c: 6, unknown: 'X' }).valid, false);
});

test('equivalent mode generates a table and rejects a zero multiplier', () => {
  const result = solution('equivalent', { a: 2, b: 3, factor: 4 });
  assert.equal(result.result, '8 : 12');
  assert.equal(result.table?.headers.length, 4);
  assert.ok(result.table?.rows.some((row) => row[0] === '4'));

  const fractional = solution('equivalent', { a: 2, b: 3, factor: '0.5' });
  assert.equal(fractional.result, '2 : 3');
  assert.equal(solveRatio('equivalent', { a: 2, b: 3, factor: 0 }).valid, false);
});

test('compare mode uses exact cross multiplication', () => {
  const equal = solution('compare', { a: 4, b: 6, c: 10, d: 15 });
  assert.equal(equal.result, '4 : 6 = 10 : 15');
  assert.match(equal.steps.join(' '), /equivalent/);

  assert.equal(solution('compare', { a: 5, b: 6, c: 10, d: 11 }).result, '5 : 6 < 10 : 11');
  assert.equal(solution('compare', { a: 7, b: 2, c: 3, d: 1 }).result, '7 : 2 > 3 : 1');
  assert.equal(solveRatio('compare', { a: 4, b: 0, c: 10, d: 15 }).valid, false);
  assert.equal(solveRatio('compare', { a: 4, b: 6, c: 10, d: 0 }).valid, false);
});

test('scale mode multiplies and divides both terms by the same factor', () => {
  assert.equal(solution('scale', { a: 2, b: 3, factor: 4, operation: 'multiply' }).result, '8 : 12');
  assert.equal(solution('scale', { a: 8, b: 12, factor: 4, operation: 'divide' }).result, '2 : 3');
  assert.equal(solution('scale', { a: '0.5', b: '1.5', factor: 2 }).result, '1 : 3');
  assert.equal(solveRatio('scale', { a: 2, b: 3, factor: 0 }).valid, false);
});

test('three-part and four-part ratios simplify all terms by one GCD', () => {
  assert.equal(solution('three', { a: 12, b: 18, c: 30 }).result, '2 : 3 : 5');
  assert.equal(solution('four', { a: 10, b: 20, c: 30, d: 40 }).result, '1 : 2 : 3 : 4');
  assert.equal(solution('three', { a: '0.5', b: 1, c: '1.5' }).result, '1 : 2 : 3');
  assert.equal(solveRatio('three', { a: 0, b: 0, c: 0 }).valid, false);
  assert.equal(solveRatio('four', { a: 1, b: 2, c: 3 }).valid, false);
});

test('percentage mode converts shares of a whole', () => {
  const result = solution('percentage', { a: 2, b: 3 });
  assert.equal(result.result, '40% : 60%');
  assert.equal(result.table?.rows.length, 2);
  assert.equal(solution('percentage', { a: 0, b: 5 }).result, '0% : 100%');
  assert.equal(solveRatio('percentage', { a: -2, b: 3 }).valid, false);
  assert.equal(solveRatio('percentage', { a: 0, b: 0 }).valid, false);
});

test('fraction mode reduces a ratio and reports its decimal value', () => {
  const result = solution('fraction', { a: 16, b: 24 });
  assert.equal(result.result, '2/3');
  assert.match(result.breakdown.find((item) => item.label === 'Decimal value')?.value ?? '', /0\.66666667/);
  assert.equal(solution('fraction', { a: '0.1', b: '0.2' }).result, '1/2');
  assert.equal(solveRatio('fraction', { a: 1, b: 0 }).valid, false);
});

test('divide mode shares an amount exactly between two, three or four parts', () => {
  assert.equal(solution('divide', { total: 10000, n: 2, a: 3, b: 2 }).result, '6,000 and 4,000');
  assert.equal(solution('divide', { total: 100, n: 3, a: 1, b: 1, c: 2 }).result, '25 and 25 and 50');
  assert.equal(solution('divide', { total: 100, n: 4, a: 1, b: 1, c: 1, d: 1 }).result, '25 and 25 and 25 and 25');
  assert.equal(solveRatio('divide', { total: -100, n: 2, a: 3, b: 2 }).valid, false);
  assert.equal(solveRatio('divide', { total: 100, n: 2, a: -1, b: 2 }).valid, false);
  assert.equal(solveRatio('divide', { total: 100, n: 2, a: 0, b: 0 }).valid, false);
});

test('every mode returns helpful errors for invalid or undefined calculations', () => {
  assert.equal(solveRatio('nonsense', {}).valid, false);
  assert.equal(solveRatio('simplify', { a: 'abc', b: 4 }).valid, false);
  assert.equal(solveRatio('simplify', { a: 5, b: 0 }).valid, true);
  assert.equal(gcdBig(-24n, 36n), 12n);
});
