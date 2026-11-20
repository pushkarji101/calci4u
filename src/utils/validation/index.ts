/**
 * Validation utilities for calculator forms
 */

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

export function validatePositiveNumber(value: unknown, fieldName: string): ValidationResult {
  const num = Number(value);
  if (isNaN(num)) {
    return { isValid: false, error: `${fieldName} must be a valid number.` };
  }
  if (num <= 0) {
    return { isValid: false, error: `${fieldName} must be greater than 0.` };
  }
  return { isValid: true };
}

export function validateRange(value: number, min: number, max: number, fieldName: string): ValidationResult {
  if (value < min || value > max) {
    return { isValid: false, error: `${fieldName} must be between ${min} and ${max}.` };
  }
  return { isValid: true };
}

