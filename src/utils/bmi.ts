/**
 * BMI classification metadata shared by the calculation utilities and the
 * client-side health status indicator.
 *
 * Boundaries follow standard WHO adult BMI categories:
 * - Underweight: below 18.5
 * - Normal weight: 18.5 – 24.9
 * - Overweight: 25 – 29.9
 * - Obesity: 30 or above
 *
 * Colors are matched to the Calci4U design system and chosen so that
 * `textColor` meets WCAG 2.2 AA contrast on `bgColor`.
 */

export type BmiCategoryId = 'underweight' | 'normal' | 'overweight' | 'obesity';

export interface BmiCategory {
  id: BmiCategoryId;
  /** Display name shown on the status badge. */
  label: string;
  /** Short descriptor shown above the guidance text. */
  tagline: string;
  /** Human-readable BMI range. */
  rangeLabel: string;
  /** Inclusive lower bound of the category. */
  min: number;
  /** Exclusive upper bound of the category. `null` means unbounded. */
  max: number | null;
  /** Accent color used on the scale bar and marker dot. */
  color: string;
  /** Accessible text color (AA contrast) on tinted surfaces. */
  textColor: string;
  /** Soft background tint for badges and panels. */
  bgColor: string;
  /** Translucent border tint matching the accent color. */
  borderColor: string;
  /** Short guidance shown below the scale. */
  advice: string;
}

/** Visible numeric range of the horizontal BMI scale. */
export const BMI_SCALE_MIN = 12;
export const BMI_SCALE_MAX = 40;

export const BMI_CATEGORIES: BmiCategory[] = [
  {
    id: 'underweight',
    label: 'Underweight',
    tagline: 'Below Healthy Range',
    rangeLabel: '< 18.5',
    min: 0,
    max: 18.5,
    color: '#0078d4',
    textColor: '#0067b8',
    bgColor: '#eff6fc',
    borderColor: '#0078d440',
    advice: 'Your BMI is below the healthy range. A nutrient-rich diet and regular strength-building activity can help you reach a healthier weight.'
  },
  {
    id: 'normal',
    label: 'Normal Weight',
    tagline: 'Healthy Range',
    rangeLabel: '18.5 – 24.9',
    min: 18.5,
    max: 25,
    color: '#107c41',
    textColor: '#107c41',
    bgColor: '#dff6dd',
    borderColor: '#107c4140',
    advice: 'Your BMI is within the healthy range. Maintain it with balanced nutrition, regular physical activity, and adequate sleep.'
  },
  {
    id: 'overweight',
    label: 'Overweight',
    tagline: 'Above Healthy Range',
    rangeLabel: '25 – 29.9',
    min: 25,
    max: 30,
    color: '#d97706',
    textColor: '#b45309',
    bgColor: '#fffbeb',
    borderColor: '#d9770640',
    advice: 'Your BMI is above the healthy range. Small, sustainable changes to daily activity and eating habits can move you toward the 18.5–24.9 range.'
  },
  {
    id: 'obesity',
    label: 'Obesity',
    tagline: 'High BMI',
    rangeLabel: '30 and above',
    min: 30,
    max: null,
    color: '#a80000',
    textColor: '#a80000',
    bgColor: '#fde7e9',
    borderColor: '#a8000040',
    advice: 'Your BMI indicates obesity, which is associated with higher health risks. Consider speaking with a qualified healthcare professional for personalised guidance.'
  }
];

/**
 * Classifies the displayed BMI value (rounded to one decimal place) into its
 * WHO adult category, so the badge always matches the number shown to the
 * user and the legend ranges (18.5 / 25 / 30 boundaries).
 */
export function classifyBmi(bmi: number): BmiCategory {
  const rounded = Math.round(bmi * 10) / 10;
  for (const category of BMI_CATEGORIES) {
    if (rounded >= category.min && (category.max === null || rounded < category.max)) {
      return category;
    }
  }
  return BMI_CATEGORIES[BMI_CATEGORIES.length - 1];
}
