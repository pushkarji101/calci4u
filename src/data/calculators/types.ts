/**
 * Shared data model for the Calci4u calculator catalogue.
 *
 * Every calculator is described by a single declarative entry. The value is
 * rendered by the reusable calculator template and its results are produced by
 * a matching function in `src/scripts/calculations/`.
 */

export interface FieldOption {
  label: string;
  value: string;
}

export type FieldType = 'number' | 'select' | 'date' | 'time' | 'text';

export interface CalculatorField {
  /** Unique field name. Must match the key read by the calculation function. */
  name: string;
  /** Visible label. */
  label: string;
  type: FieldType;
  defaultValue: string | number;
  min?: number;
  max?: number;
  step?: number;
  /** Unit hint rendered next to the label, e.g. "kg", "%", "₹". */
  unit?: string;
  options?: FieldOption[];
  helpText?: string;
  placeholder?: string;
  required?: boolean;
  /**
   * Optional list of mode values this field belongs to. Fields are only
   * rendered when the current value of the `modeField` is included here.
   */
  modes?: string[];
}

export type ResultFormat =
  | 'number'
  | 'currency'
  | 'percent'
  | 'text'
  | 'duration'
  | 'date';

export type ResultTone = 'default' | 'success' | 'warning' | 'danger' | 'info';

export interface ResultDef {
  /** Key returned by the calculation function. */
  key: string;
  label: string;
  format?: ResultFormat;
  decimals?: number;
  /** Currency symbol, defaults to ₹. */
  symbol?: string;
  /** Exactly one result per calculator should be primary. */
  primary?: boolean;
  note?: string;
  tone?: ResultTone;
  /** Restrict this result to specific modes. */
  modes?: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Calculator {
  id: string;
  slug: string;
  title: string;
  /** 140–155 character meta description. */
  shortDescription: string;
  fullDescription: string;
  /** Primary category (used for breadcrumbs). */
  categoryId: string;
  /** All categories this tool belongs to (used for category hubs). */
  categoryIds: string[];
  categoryName: string;
  inputs: CalculatorField[];
  /** Name of the select field that drives mode switching, if any. */
  modeField?: string;
  results: ResultDef[];
  formula: string;
  formulaExplanation: string;
  /** Ordered step-by-step explanation. */
  steps: string[];
  example: string;
  /** Important information / limitations. */
  notes: string[];
  faqs: FAQItem[];
  /** Slugs of related calculators. */
  related: string[];
  /** Extra search keywords. */
  keywords: string[];
  popular?: boolean;
  recentlyAdded?: boolean;
  featured?: boolean;
  /** Set to "scientific" for the custom scientific calculator experience. */
  custom?: 'scientific';
}
