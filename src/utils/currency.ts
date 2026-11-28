export interface Currency {
  code: string;
  symbol: string;
  name: string;
  country: string;
  countryCode: string;
  locale: string;
  decimals: number;
  isPopular: boolean;
}

export const CURRENCIES: Currency[] = [
  { code: 'INR', symbol: '₹', name: 'Indian Rupee', country: 'India', countryCode: 'IN', locale: 'en-IN', decimals: 2, isPopular: true },
  { code: 'USD', symbol: '$', name: 'US Dollar', country: 'United States', countryCode: 'US', locale: 'en-US', decimals: 2, isPopular: true },
  { code: 'EUR', symbol: '€', name: 'Euro', country: 'Europe (Eurozone)', countryCode: 'EU', locale: 'de-DE', decimals: 2, isPopular: true },
  { code: 'GBP', symbol: '£', name: 'British Pound', country: 'United Kingdom', countryCode: 'GB', locale: 'en-GB', decimals: 2, isPopular: true },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', country: 'Canada', countryCode: 'CA', locale: 'en-CA', decimals: 2, isPopular: true },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', country: 'Australia', countryCode: 'AU', locale: 'en-AU', decimals: 2, isPopular: true },
  { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham', country: 'United Arab Emirates', countryCode: 'AE', locale: 'ar-AE', decimals: 2, isPopular: true },
  { code: 'SAR', symbol: '﷼', name: 'Saudi Riyal', country: 'Saudi Arabia', countryCode: 'SA', locale: 'ar-SA', decimals: 2, isPopular: true },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen', country: 'Japan', countryCode: 'JP', locale: 'ja-JP', decimals: 0, isPopular: true },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', country: 'Singapore', countryCode: 'SG', locale: 'en-SG', decimals: 2, isPopular: true },
  { code: 'CHF', symbol: 'CHF', name: 'Swiss Franc', country: 'Switzerland', countryCode: 'CH', locale: 'de-CH', decimals: 2, isPopular: false },
  { code: 'CNY', symbol: '¥', name: 'Chinese Yuan', country: 'China', countryCode: 'CN', locale: 'zh-CN', decimals: 2, isPopular: false },
  { code: 'HKD', symbol: 'HK$', name: 'Hong Kong Dollar', country: 'Hong Kong', countryCode: 'HK', locale: 'zh-HK', decimals: 2, isPopular: false },
  { code: 'NZD', symbol: 'NZ$', name: 'New Zealand Dollar', country: 'New Zealand', countryCode: 'NZ', locale: 'en-NZ', decimals: 2, isPopular: false },
  { code: 'SEK', symbol: 'kr', name: 'Swedish Krona', country: 'Sweden', countryCode: 'SE', locale: 'sv-SE', decimals: 2, isPopular: false },
  { code: 'NOK', symbol: 'kr', name: 'Norwegian Krone', country: 'Norway', countryCode: 'NO', locale: 'nb-NO', decimals: 2, isPopular: false },
  { code: 'DKK', symbol: 'kr', name: 'Danish Krone', country: 'Denmark', countryCode: 'DK', locale: 'da-DK', decimals: 2, isPopular: false },
  { code: 'ZAR', symbol: 'R', name: 'South African Rand', country: 'South Africa', countryCode: 'ZA', locale: 'en-ZA', decimals: 2, isPopular: false },
  { code: 'BRL', symbol: 'R$', name: 'Brazilian Real', country: 'Brazil', countryCode: 'BR', locale: 'pt-BR', decimals: 2, isPopular: false },
  { code: 'MXN', symbol: 'MX$', name: 'Mexican Peso', country: 'Mexico', countryCode: 'MX', locale: 'es-MX', decimals: 2, isPopular: false },
  { code: 'KRW', symbol: '₩', name: 'South Korean Won', country: 'South Korea', countryCode: 'KR', locale: 'ko-KR', decimals: 0, isPopular: false },
  { code: 'TRY', symbol: '₺', name: 'Turkish Lira', country: 'Turkey', countryCode: 'TR', locale: 'tr-TR', decimals: 2, isPopular: false },
  { code: 'PLN', symbol: 'zł', name: 'Polish Zloty', country: 'Poland', countryCode: 'PL', locale: 'pl-PL', decimals: 2, isPopular: false },
  { code: 'THB', symbol: '฿', name: 'Thai Baht', country: 'Thailand', countryCode: 'TH', locale: 'th-TH', decimals: 2, isPopular: false },
  { code: 'MYR', symbol: 'RM', name: 'Malaysian Ringgit', country: 'Malaysia', countryCode: 'MY', locale: 'ms-MY', decimals: 2, isPopular: false },
  { code: 'IDR', symbol: 'Rp', name: 'Indonesian Rupiah', country: 'Indonesia', countryCode: 'ID', locale: 'id-ID', decimals: 0, isPopular: false },
  { code: 'PHP', symbol: '₱', name: 'Philippine Peso', country: 'Philippines', countryCode: 'PH', locale: 'en-PH', decimals: 2, isPopular: false },
  { code: 'VND', symbol: '₫', name: 'Vietnamese Dong', country: 'Vietnam', countryCode: 'VN', locale: 'vi-VN', decimals: 0, isPopular: false },
  { code: 'ILS', symbol: '₪', name: 'Israeli New Shekel', country: 'Israel', countryCode: 'IL', locale: 'he-IL', decimals: 2, isPopular: false },
];

export const POPULAR_CURRENCIES = CURRENCIES.filter(c => c.isPopular);
export const OTHER_CURRENCIES = CURRENCIES.filter(c => !c.isPopular);

export function getCurrencyByCode(code: string): Currency | undefined {
  return CURRENCIES.find(c => c.code === code);
}

export function getCurrencyByCountryCode(countryCode: string): Currency | undefined {
  return CURRENCIES.find(c => c.countryCode === countryCode);
}

export function detectUserCurrency(): Currency {
  try {
    const lang = navigator.language || navigator.languages?.[0] || 'en-US';
    const region = new Intl.Locale(lang).region;
    if (region) {
      const currency = getCurrencyByCountryCode(region);
      if (currency) return currency;
    }
    const fallback = CURRENCIES.find(c => c.locale.startsWith(lang.split('-')[0]));
    if (fallback) return fallback;
  } catch {}
  return CURRENCIES.find(c => c.code === 'INR')!;
}

/**
 * Arabic locales default to Arabic-Indic digits (٠١٢…) and separators (٬ ٫),
 * which are not editable in a numeric input and are stripped by ASCII parsing.
 * Formatting therefore pins the Latin numbering system while keeping the
 * locale's grouping rules.
 */
function displayLocale(locale: string): string {
  return locale.startsWith('ar') ? `${locale}-u-nu-latn` : locale;
}

/** Converts Arabic-Indic digits and separators to their ASCII equivalents. */
function toAsciiDigits(input: string): string {
  return input
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[\u06f0-\u06f9]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[\u066b\u060b]/g, '.')
    .replace(/[\u066c\u060c]/g, ',');
}

export function formatCurrency(
  value: number,
  currencyCode: string,
  options: { notation?: 'standard' | 'compact'; maximumFractionDigits?: number } = {}
): string {
  const currency = getCurrencyByCode(currencyCode) || CURRENCIES[0];
  const locale = displayLocale(currency.locale);
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currencyCode,
      notation: options.notation || 'standard',
      maximumFractionDigits: options.maximumFractionDigits ?? currency.decimals,
      minimumFractionDigits: options.notation === 'compact' ? 0 : currency.decimals,
    }).format(value);
  } catch {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currencyCode,
      notation: options.notation || 'standard',
      maximumFractionDigits: options.maximumFractionDigits ?? currency.decimals,
    }).format(value);
  }
}

export function formatNumber(
  value: number,
  currencyCode: string,
  options: { notation?: 'standard' | 'compact'; maximumFractionDigits?: number } = {}
): string {
  const currency = getCurrencyByCode(currencyCode) || CURRENCIES[0];
  const locale = displayLocale(currency.locale);
  try {
    return new Intl.NumberFormat(locale, {
      notation: options.notation || 'standard',
      maximumFractionDigits: options.maximumFractionDigits ?? currency.decimals,
      minimumFractionDigits: options.notation === 'compact' ? 0 : currency.decimals,
    }).format(value);
  } catch {
    return new Intl.NumberFormat('en-US', {
      notation: options.notation || 'standard',
      maximumFractionDigits: options.maximumFractionDigits ?? currency.decimals,
    }).format(value);
  }
}

/**
 * Formats a number for display inside a text input: locale-aware digit grouping
 * (Indian 1,00,000 vs international 100,000) with up to `maximumFractionDigits`
 * decimals and no forced trailing zeros.
 */
export function formatInputNumber(
  value: number,
  currencyCode: string,
  maximumFractionDigits = 2
): string {
  if (!Number.isFinite(value)) return '';
  const currency = getCurrencyByCode(currencyCode) || CURRENCIES[0];
  const locale = displayLocale(currency.locale);
  try {
    return new Intl.NumberFormat(locale, {
      maximumFractionDigits,
      minimumFractionDigits: 0,
    }).format(value);
  } catch {
    return new Intl.NumberFormat('en-US', {
      maximumFractionDigits,
      minimumFractionDigits: 0,
    }).format(value);
  }
}

export function parseNumberInput(value: string, currencyCode: string): number {
  const cleaned = toAsciiDigits(value).replace(/[^\d.,\-]/g, '');
  const currency = getCurrencyByCode(currencyCode) || CURRENCIES[0];
  const locale = displayLocale(currency.locale);
  try {
    const formatter = new Intl.NumberFormat(locale);
    const parts = formatter.formatToParts(123456.78);
    const decimalSeparator = parts.find(p => p.type === 'decimal')?.value || '.';
    const groupSeparator = parts.find(p => p.type === 'group')?.value || ',';
    let normalized = cleaned;
    if (decimalSeparator !== '.') {
      normalized = normalized.replace(new RegExp(`\\${decimalSeparator}`, 'g'), '.');
    }
    normalized = normalized.replace(new RegExp(`\\${groupSeparator}`, 'g'), '');
    return parseFloat(normalized) || 0;
  } catch {
    return parseFloat(cleaned.replace(/,/g, '')) || 0;
  }
}

// ============================================================================
// Live currency-amount input formatting (grouping on keystroke)
// ----------------------------------------------------------------------------
// Monetary inputs are rendered as text so they can display locale-aware
// grouping (e.g. 1,00,000 for INR vs 100,000 for USD) while the user types.
// Calculations always run on the numeric value produced by parseAmountInput;
// the grouped string is for display only.
// ============================================================================

export interface LocaleSeparators {
  group: string;
  decimal: string;
}

/** Group/decimal separators for a currency's locale (falls back to en-US). */
export function getLocaleSeparators(currencyCode: string): LocaleSeparators {
  const currency = getCurrencyByCode(currencyCode) || CURRENCIES[0];
  try {
    const parts = new Intl.NumberFormat(currency.locale).formatToParts(123456.7);
    const group = parts.find((p) => p.type === 'group')?.value || ',';
    const decimal = parts.find((p) => p.type === 'decimal')?.value || '.';
    return { group, decimal };
  } catch {
    return { group: ',', decimal: '.' };
  }
}

/** True when the currency uses the Indian digit-grouping system (lakh/crore). */
export function isIndianGrouping(currencyCode: string): boolean {
  return (getCurrencyByCode(currencyCode)?.locale || 'en-IN') === 'en-IN';
}

/** Group a run of digits using the Indian 3-then-2 grouping (1,23,45,678). */
function groupIndianDigits(digits: string): string {
  if (digits.length <= 3) return digits;
  const last3 = digits.slice(-3);
  let rest = digits.slice(0, -3);
  let head = '';
  while (rest.length > 2) {
    head = rest.slice(-2) + (head ? `,${head}` : '');
    rest = rest.slice(0, -2);
  }
  if (rest.length) head = rest + (head ? `,${head}` : '');
  return `${head},${last3}`;
}

/** Group a run of digits using the international 3-digit grouping (1,234,567). */
function groupWesternDigits(digits: string): string {
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/**
 * Parse a user-typed amount (which may contain grouping separators, a currency
 * symbol, spaces or a locale decimal separator) into a plain number. Never
 * throws; returns 0 for empty/invalid input.
 */
export function parseAmountInput(raw: string, currencyCode: string): number {
  const { group, decimal } = getLocaleSeparators(currencyCode);
  let s = String(raw ?? '');
  if (group) s = s.split(group).join('');
  s = s.replace(/[^\d.,-]/g, '');
  if (decimal !== '.') s = s.split(decimal).join('.');
  const firstDot = s.indexOf('.');
  if (firstDot !== -1) {
    s = s.slice(0, firstDot + 1) + s.slice(firstDot + 1).replace(/\./g, '');
  }
  const n = parseFloat(s);
  return Number.isNaN(n) ? 0 : n;
}

/**
 * Format a raw typed string for display with the currency's grouping, keeping
 * the decimal portion (and a trailing decimal separator) intact so typing is
 * never interrupted. The integer part is grouped; the fractional part is left
 * exactly as typed.
 */
export function formatAmountInput(raw: string, currencyCode: string): string {
  const { group, decimal } = getLocaleSeparators(currencyCode);
  let s = String(raw ?? '');
  if (group) s = s.split(group).join('');
  s = s.replace(/[^\d.,-]/g, '');

  let sign = '';
  if (s.startsWith('-')) {
    sign = '-';
    s = s.slice(1);
  }

  if (decimal !== '.') s = s.split(decimal).join('.');

  const firstDot = s.indexOf('.');
  let intPart = firstDot === -1 ? s : s.slice(0, firstDot);
  let fracPart = firstDot === -1 ? '' : s.slice(firstDot + 1);
  fracPart = fracPart.replace(/\./g, '');

  intPart = intPart.replace(/\D/g, '').replace(/^0+(?=\d)/, '');

  const groupedRaw = isIndianGrouping(currencyCode)
    ? groupIndianDigits(intPart)
    : groupWesternDigits(intPart);
  // The helpers group with commas; swap in the locale's real group separator.
  const groupedInt = group !== ',' ? groupedRaw.split(',').join(group) : groupedRaw;

  let out = sign + groupedInt;
  if (firstDot !== -1) out += decimal + fracPart;
  return out;
}