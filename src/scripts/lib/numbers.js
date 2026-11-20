/**
 * Small numeric helpers shared by every client-side calculation function.
 * Kept dependency-free so the calculator bundle stays tiny.
 */

export function toNum(value, fallback = 0) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : fallback;
  if (value === null || value === undefined || String(value).trim() === '') return fallback;
  const parsed = Number(String(value).replace(/,/g, ''));
  return Number.isFinite(parsed) ? parsed : fallback;
}

export function round(value, decimals = 2) {
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function sum(values) {
  return values.reduce((total, value) => total + value, 0);
}

export function mean(values) {
  return values.length ? sum(values) / values.length : 0;
}

/** Group digits using the Indian numbering system (1,00,000). */
const indianNumber = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 });
const indianInteger = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });

export function formatNumber(value, decimals = 2) {
  const formatter = decimals === 0 ? indianInteger : indianNumber;
  return formatter.format(value);
}

export function formatCurrency(value, symbol = '₹', decimals = 2) {
  return `${symbol}${formatNumber(value, decimals)}`;
}

export function formatPercent(value, decimals = 2) {
  return `${formatNumber(value, decimals)}%`;
}

export function formatDateValue(value) {
  if (!(value instanceof Date) || Number.isNaN(value.getTime())) return '';
  return new Intl.DateTimeFormat('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(value);
}

export function parseDate(value) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function daysBetween(start, end) {
  const msPerDay = 24 * 60 * 60 * 1000;
  const a = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  const b = new Date(end.getFullYear(), end.getMonth(), end.getDate());
  return Math.round((b - a) / msPerDay);
}

export function addDays(date, amount) {
  const result = new Date(date);
  result.setDate(result.getDate() + amount);
  return result;
}

export function addMonths(date, amount) {
  const result = new Date(date);
  result.setMonth(result.getMonth() + amount);
  return result;
}

export function addYears(date, amount) {
  const result = new Date(date);
  result.setFullYear(result.getFullYear() + amount);
  return result;
}

export function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function daysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}
