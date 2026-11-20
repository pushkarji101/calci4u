/**
 * Business & Commercial Calculation Utilities
 */

export interface ProfitMarginResult {
  cost: number;
  revenue: number;
  grossProfit: number;
  marginPercent: number;
  markupPercent: number;
}

export function calculateProfitMargin(cost: number, revenue: number): ProfitMarginResult {
  const grossProfit = revenue - cost;
  const marginPercent = revenue > 0 ? Number(((grossProfit / revenue) * 100).toFixed(2)) : 0;
  const markupPercent = cost > 0 ? Number(((grossProfit / cost) * 100).toFixed(2)) : 0;

  return {
    cost,
    revenue,
    grossProfit: Number(grossProfit.toFixed(2)),
    marginPercent,
    markupPercent
  };
}

/**
 * GST / VAT Calculator (Adding or Removing Tax)
 */
export function calculateTax(
  amount: number,
  ratePercent: number,
  mode: 'add' | 'remove' = 'add'
): {
  baseAmount: number;
  taxAmount: number;
  totalAmount: number;
} {
  if (mode === 'add') {
    const taxAmount = (amount * ratePercent) / 100;
    return {
      baseAmount: amount,
      taxAmount: Number(taxAmount.toFixed(2)),
      totalAmount: Number((amount + taxAmount).toFixed(2))
    };
  } else {
    // Removing tax from total
    const baseAmount = amount / (1 + ratePercent / 100);
    const taxAmount = amount - baseAmount;
    return {
      baseAmount: Number(baseAmount.toFixed(2)),
      taxAmount: Number(taxAmount.toFixed(2)),
      totalAmount: amount
    };
  }
}

/**
 * Return on Investment (ROI)
 */
export function calculateROI(investmentAmount: number, returnedAmount: number): {
  netProfit: number;
  roiPercent: number;
  multiplier: number;
} {
  const netProfit = returnedAmount - investmentAmount;
  const roiPercent = investmentAmount > 0 ? Number(((netProfit / investmentAmount) * 100).toFixed(2)) : 0;
  const multiplier = investmentAmount > 0 ? Number((returnedAmount / investmentAmount).toFixed(2)) : 0;

  return {
    netProfit: Number(netProfit.toFixed(2)),
    roiPercent,
    multiplier
  };
}

/**
 * Break-Even Point
 */
export function calculateBreakEven(
  fixedCosts: number,
  variableCostPerUnit: number,
  salePricePerUnit: number
): {
  unitsToBreakEven: number;
  revenueToBreakEven: number;
  contributionMarginPerUnit: number;
} {
  const contributionMargin = salePricePerUnit - variableCostPerUnit;
  if (contributionMargin <= 0) {
    return { unitsToBreakEven: 0, revenueToBreakEven: 0, contributionMarginPerUnit: 0 };
  }

  const units = Math.ceil(fixedCosts / contributionMargin);
  const revenue = units * salePricePerUnit;

  return {
    unitsToBreakEven: units,
    revenueToBreakEven: Number(revenue.toFixed(2)),
    contributionMarginPerUnit: Number(contributionMargin.toFixed(2))
  };
}

/**
 * Discount Calculator
 */
export function calculateDiscount(originalPrice: number, discountPercent: number): {
  finalPrice: number;
  savings: number;
} {
  const savings = (originalPrice * discountPercent) / 100;
  const finalPrice = Math.max(0, originalPrice - savings);
  return {
    finalPrice: Number(finalPrice.toFixed(2)),
    savings: Number(savings.toFixed(2))
  };
}

// ============================================================================
// Invoice Calculator
// ============================================================================

export interface InvoiceLineItem {
  description: string;
  quantity: number;
  unitPrice: number;
  amount: number;
}

export interface InvoiceResult {
  lineItems: InvoiceLineItem[];
  subtotal: number;
  discountAmount: number;
  taxAmount: number;
  total: number;
}

export function calculateInvoice(
  lineItemsRaw: string,
  taxPercent: number = 0,
  discountPercent: number = 0
): InvoiceResult {
  const items: InvoiceLineItem[] = [];
  let subtotal = 0;

  for (const raw of lineItemsRaw.split(/[,;]/)) {
    const entry = raw.trim();
    if (!entry) continue;
    const parts = entry.split(':');
    if (parts.length !== 3) continue;
    const description = parts[0].trim();
    const quantity = Number(parts[1].trim());
    const unitPrice = Number(parts[2].trim());
    if (!description || !Number.isFinite(quantity) || !Number.isFinite(unitPrice) || quantity < 0 || unitPrice < 0) continue;
    const amount = Number((quantity * unitPrice).toFixed(2));
    items.push({ description, quantity, unitPrice, amount });
    subtotal += amount;
  }

  subtotal = Number(subtotal.toFixed(2));
  const discountAmount = Number((subtotal * Math.max(0, discountPercent)) / 100).toFixed(2);
  const afterDiscount = subtotal - Number(discountAmount);
  const taxAmount = Number((afterDiscount * Math.max(0, taxPercent)) / 100).toFixed(2);
  const total = Number((afterDiscount + Number(taxAmount)).toFixed(2));

  return {
    lineItems: items,
    subtotal,
    discountAmount: Number(discountAmount),
    taxAmount: Number(taxAmount),
    total
  };
}

// ============================================================================
// Payback Period Calculator
// ============================================================================

export interface PaybackResult {
  initialInvestment: number;
  annualCashFlow: number;
  paybackPeriodYears: number;
  paybackPeriodMonths: number;
}

export function calculatePaybackPeriod(
  initialInvestment: number,
  annualCashFlow: number
): PaybackResult {
  const investment = Math.max(0, initialInvestment);
  const cashFlow = Math.max(0, annualCashFlow);
  let paybackYears = 0;
  let paybackMonths = 0;
  if (cashFlow > 0 && investment > 0) {
    paybackYears = investment / cashFlow;
    const years = Math.floor(paybackYears);
    const fraction = paybackYears - years;
    paybackYears = Number(paybackYears.toFixed(2));
    paybackMonths = Math.round(fraction * 12);
  }
  return { initialInvestment: investment, annualCashFlow: cashFlow, paybackPeriodYears: paybackYears, paybackPeriodMonths: paybackMonths };
}

