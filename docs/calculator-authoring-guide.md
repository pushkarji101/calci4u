# Calci4u calculator authoring guide

This guide defines the exact contract for adding a calculator. Every calculator
has **two files**:

1. A declarative data entry — `src/data/calculators/<category>.ts`
2. A client-side calculation module — `src/scripts/calculations/<category>.js`

The data entry drives the page copy, inputs, result labels and SEO. The
calculation module drives the actual maths. Both are required: never ship a
calculator without a working calculation function.

---

## 1. Data file contract

File: `src/data/calculators/<category>.ts`

```ts
import type { Calculator } from './types';

export const <category>Calculators: Calculator[] = [
  {
    id: 'emi-calculator',
    slug: 'emi-calculator',
    title: 'EMI Calculator',
    shortDescription: '...',      // 140-155 chars, meta description
    fullDescription: '...',       // 2-3 sentences
    categoryId: 'finance',
    categoryIds: ['finance'],
    categoryName: 'Finance & Money',
    inputs: [ /* CalculatorField[] */ ],
    results: [ /* ResultDef[] */ ],
    formula: 'EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)',
    formulaExplanation: '...',
    steps: ['...', '...', '...'],
    example: '...',
    notes: ['...'],
    faqs: [{ question: '...', answer: '...' }],
    related: ['loan-calculator', 'mortgage-calculator'],
    keywords: ['emi', 'equated monthly instalment', 'loan repayment'],
    popular: true,
  },
];
```

### Field contract

```ts
export interface CalculatorField {
  name: string;              // must match what the calculation reads
  label: string;
  type: 'number' | 'select' | 'date' | 'time' | 'text';
  defaultValue: string | number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;             // e.g. 'kg', '%', '₹', 'years'
  options?: { label: string; value: string }[];
  helpText?: string;
  placeholder?: string;
  required?: boolean;
  modes?: string[];          // optional: only show in these mode values
}
```

### Result contract

```ts
export interface ResultDef {
  key: string;               // must match a key returned by calculate()
  label: string;
  format?: 'number' | 'currency' | 'percent' | 'text' | 'duration' | 'date';
  decimals?: number;         // default 2
  symbol?: string;           // default '₹'
  primary?: boolean;         // EXACTLY ONE result must be primary
  note?: string;
  tone?: 'default' | 'success' | 'warning' | 'danger' | 'info';
  modes?: string[];
}
```

Rules:

- Exactly one result has `primary: true`.
- `format` defaults to `number`.
- `currency` results: the engine writes `symbol + Indian-grouped number`.
- `percent` results: the engine appends `%`.
- `text` / `duration` / `date`: return a preformatted string from `calculate()`.
- Every `key` in `results` must be returned by `calculate()`.

### Multi-mode calculators

If a tool supports several operations, add a `select` field named in
`modeField` and give each field/result a `modes` array. Example: a percentage
calculator with modes `of`, `whatPercent`, `change`. The engine shows only the
fields/results valid for the selected mode.

---

## 2. Calculation file contract

File: `src/scripts/calculations/<category>.js`

```js
import { toNum, round } from '../lib/numbers.js';

export const <category>Calculations = {
  'emi-calculator': {
    // Optional cross-field validation. Return { fieldName: message }.
    validate(values) {
      const errors = {};
      if (toNum(values.loanAmount) <= 0) errors.loanAmount = 'Loan amount must be greater than 0.';
      return errors;
    },

    // Required. Return { resultKey: value } matching the ResultDef keys.
    calculate(values) {
      const principal = toNum(values.loanAmount);
      const annualRate = toNum(values.expectedReturnRate);
      const months = toNum(values.tenureYears) * 12;
      const r = annualRate / 12 / 100;
      const emi = r > 0
        ? principal * r * (1 + r) ** months / ((1 + r) ** months - 1)
        : principal / months;
      return {
        emi: round(emi, 2),
        totalInterest: round(emi * months - principal, 2),
        totalPayment: round(emi * months, 2),
      };
    },

    // Optional. Render rich extras (tables, charts) into [data-result-extra].
    renderExtra(result, values, root) {
      root.innerHTML = '<p>...</p>';
    },
  },
};
```

Rules:

- Always parse input strings with `toNum()` (never raw `Number()` on a possibly
  empty field without a fallback).
- Guard divide-by-zero and negative roots/logarithms.
- Round monetary values to 2 decimals and counts/units sensibly.
- Do not use `eval()` or `new Function()`.
- `validate` is for cross-field rules only; per-field min/max/required is handled
  by the engine.
- Keep functions pure and deterministic.

---

## 3. Worked example

### `src/data/calculators/everyday.ts` (excerpt)

```ts
{
  id: 'tip-calculator',
  slug: 'tip-calculator',
  title: 'Tip Calculator',
  shortDescription: 'Work out tip and total bill per person instantly.',
  fullDescription: 'Split a restaurant bill with an optional tip and see exactly how much each person pays.',
  categoryId: 'everyday',
  categoryIds: ['everyday'],
  categoryName: 'Everyday Life',
  inputs: [
    { name: 'billAmount', label: 'Bill Amount', type: 'number', defaultValue: 500, min: 0, step: 0.01, unit: '₹' },
    { name: 'tipPercent', label: 'Tip Percentage', type: 'number', defaultValue: 10, min: 0, max: 100, step: 1, unit: '%' },
    { name: 'people', label: 'Number of People', type: 'number', defaultValue: 2, min: 1, max: 50, step: 1 },
  ],
  results: [
    { key: 'tipAmount', label: 'Tip Amount', format: 'currency', primary: true },
    { key: 'totalBill', label: 'Total Bill', format: 'currency' },
    { key: 'perPerson', label: 'Per Person', format: 'currency' },
  ],
  formula: 'Tip = Bill × (Tip % / 100); Total = Bill + Tip; Per person = Total / People',
  formulaExplanation: 'Multiply the bill by the tip percentage, add it to the bill, then divide by the number of people.',
  steps: [
    'Convert the tip percentage to a decimal (Tip % ÷ 100).',
    'Multiply the bill amount by that decimal to get the tip.',
    'Add the tip to the bill to get the total.',
    'Divide the total by the number of people.',
  ],
  example: 'A ₹500 bill with a 10% tip split between 2 people: tip = ₹50, total = ₹550, ₹275 per person.',
  notes: ['The tip is calculated on the pre-tax bill unless tax is already included in the amount.'],
  faqs: [
    { question: 'Is tip calculated before or after tax?', answer: 'Calci4u calculates tip on the amount you enter. Enter the pre-tax bill to tip on pre-tax, or the tax-inclusive bill to tip on the total.' },
    { question: 'How much should I tip?', answer: 'In India, 5-10% is common at sit-down restaurants; rounding up is appreciated for good service.' },
  ],
  related: ['split-bill-calculator', 'discount-calculator', 'fuel-cost-calculator'],
  keywords: ['tip calculator', 'gratuity', 'restaurant bill', 'split tip'],
  popular: true,
}
```

### `src/scripts/calculations/everyday.js` (excerpt)

```js
import { toNum, round } from '../lib/numbers.js';

export const everydayCalculations = {
  'tip-calculator': {
    validate(values) {
      const errors = {};
      if (toNum(values.people) < 1) errors.people = 'There must be at least one person.';
      return errors;
    },
    calculate(values) {
      const bill = toNum(values.billAmount);
      const tipPercent = toNum(values.tipPercent);
      const people = Math.max(1, toNum(values.people, 1));
      const tip = (bill * tipPercent) / 100;
      const total = bill + tip;
      return {
        tipAmount: round(tip, 2),
        totalBill: round(total, 2),
        perPerson: round(total / people, 2),
      };
    },
  },
};
```

---

## 4. Content quality checklist

For every calculator:

- `shortDescription`: unique, 140-155 characters, includes the tool name and outcome.
- `fullDescription`: 2-3 sentences, explains what it does and who it helps.
- `formula`: real formula with Unicode operators, no placeholders.
- `formulaExplanation`: explains each variable.
- `steps`: 3-5 short, concrete steps.
- `example`: one concrete numeric walkthrough.
- `notes`: 1-3 honest limitations (e.g. "indicative only", "assumes fixed rate").
- `faqs`: 2-3 genuinely useful questions with specific answers.
- `related`: 3-4 slugs from the master list below (must exist).
- `keywords`: 4-6 terms a user would actually search.
- Mark `popular: true` only for genuinely high-demand tools (max ~30% of a category).
- Mark `recentlyAdded: true` only for tools you are adding as new (optional).

Do not invent results, do not use placeholder text, and do not copy content from
other calculator websites.

---

## 5. Master slug list (for `related` links)

**finance:** emi-calculator, loan-calculator, mortgage-calculator,
compound-interest-calculator, simple-interest-calculator, salary-calculator,
tax-calculator, investment-calculator, savings-calculator,
percentage-profit-calculator

**date:** age-calculator, date-difference-calculator, date-calculator,
days-between-dates-calculator, time-duration-calculator, birthday-calculator,
working-days-calculator

**health:** bmi-calculator, bmr-calculator, calorie-calculator,
ideal-weight-calculator, body-fat-calculator, water-intake-calculator,
pregnancy-calculator

**math:** percentage-calculator, scientific-calculator, fraction-calculator,
average-calculator, ratio-calculator, square-root-calculator,
probability-calculator, algebra-calculator

**business:** profit-margin-calculator, vat-calculator, gst-calculator,
roi-calculator, break-even-calculator, markup-calculator, discount-calculator

**education:** cgpa-calculator, gpa-calculator, percentage-to-cgpa-calculator,
marks-percentage-calculator, grade-calculator, exam-score-calculator

**conversion:** length-converter, weight-converter, temperature-converter,
currency-converter, speed-converter, area-converter, volume-converter,
data-storage-converter

**everyday:** age-difference-calculator, tip-calculator, discount-calculator,
fuel-cost-calculator, electricity-bill-calculator, time-calculator,
split-bill-calculator
