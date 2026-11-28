import { executeCalculator } from '../utils/calculations';
import { classifyBmi, BMI_SCALE_MIN, BMI_SCALE_MAX } from '../utils/bmi';
import { CURRENCIES, detectUserCurrency, formatAmountInput, parseAmountInput } from '../utils/currency';

type FormField = HTMLInputElement | HTMLSelectElement;

/** Returns an accurate, human-readable message for a field, or '' when valid. */
export function getFieldValidationMessage(field: FormField, label: string): string {
  if (field.checkValidity()) {
    // Native validation accepts whitespace in text fields; Calci4U does not.
    if (field.type === 'text' && field.value.trim() === '') return `${label} is required.`;
    return '';
  }

  const validity = field.validity;
  if (validity.valueMissing) return `${label} is required.`;
  if (validity.badInput) return `Enter a valid number for ${label.toLowerCase()}.`;
  if (validity.typeMismatch) {
    const kind = field.type === 'date' ? 'date' : field.type === 'time' ? 'time' : 'value';
    return `Enter a valid ${kind} for ${label.toLowerCase()}.`;
  }
  const min = 'min' in field ? field.min : '';
  const max = 'max' in field ? field.max : '';
  const step = 'step' in field ? field.step : '';
  if (validity.rangeUnderflow) return `${label} must be at least ${min}.`;
  if (validity.rangeOverflow) return `${label} must be no more than ${max}.`;
  if (validity.stepMismatch) return `${label} must be in steps of ${step} from ${min}.`;
  return `Enter a valid value for ${label.toLowerCase()}.`;
}

const CURRENCY_KEY = 'c4u-currency';

export function initCalculator(container: HTMLElement): void {
  const slug = container.dataset.slug ?? '';
  const calcId = container.dataset.calcId ?? '';
  const isBmi = slug === 'bmi-calculator';

  const form = document.getElementById(`form-${calcId}`)! as HTMLFormElement;
  const resetBtn = document.getElementById('calc-reset-btn');
  const copyBtn = document.getElementById('copy-result-btn') as HTMLButtonElement | null;
  const copyBtnText = document.getElementById('copy-btn-text');
  const outputElem = document.getElementById('primary-output')!;
  const labelElem = document.getElementById('primary-metric-label')!;
  const breakdownList = document.getElementById('breakdown-list')!;
  const stepsList = document.getElementById('calculation-steps-list')!;
  const primaryMetricBlock = document.getElementById('primary-result-block')!;

  const bmiStatusBadge = document.getElementById('bmi-status-badge')!;
  const bmiStatusDot = document.getElementById('bmi-status-dot')!;
  const bmiCategoryText = document.getElementById('bmi-category-text')!;
  const bmiMarker = document.getElementById('bmi-marker')!;
  const bmiMarkerChip = document.getElementById('bmi-marker-chip')!;
  const bmiScaleEl = document.getElementById('bmi-scale')!;
  const bmiAdviceBox = document.getElementById('bmi-advice-box')!;
  const bmiAdviceTag = document.getElementById('bmi-advice-tag')!;
  const bmiAdviceText = document.getElementById('bmi-advice-text')!;

  const fields = Array.from(form.querySelectorAll<FormField>('input, select'));
  const fieldLabels = new Map<FormField, string>();
  fields.forEach((field) => {
    const label = form.querySelector<HTMLLabelElement>(`label[for="${field.id}"]`);
    fieldLabels.set(field, label?.textContent?.trim() || field.name);
  });

  /* ---------------- Shared currency system (all finance calculators) -------- */

  const currencySelect = form.querySelector<HTMLSelectElement>('[name="currency"]');
  const unitElements = form.querySelectorAll<HTMLElement>('.currency-unit');
  const currencyInputs = Array.from(
    form.querySelectorAll<HTMLInputElement>('[data-currency-input="true"]')
  );

  // The currency the amount fields are currently grouped in. Kept in sync with
  // the selector so a change can re-group existing values without misreading
  // the old locale's separators.
  let activeCurrency = currencySelect?.value || 'INR';

  const currentCurrency = (): string => currencySelect?.value || activeCurrency;

  const isCurrencyInput = (field: FormField): field is HTMLInputElement =>
    field instanceof HTMLInputElement && field.dataset.currencyInput === 'true';

  function updateCurrencyUnits(): void {
    if (!currencySelect) return;
    const selectedOption = currencySelect.options[currencySelect.selectedIndex];
    const symbolMatch = selectedOption?.text.match(/\(([^)]+)\)/);
    const symbol = symbolMatch?.[1] || '₹';
    unitElements.forEach((el) => {
      el.textContent = symbol;
    });
  }

  /** Re-render every amount field with the active currency's grouping. */
  function formatAllCurrencyInputs(): void {
    const code = currentCurrency();
    currencyInputs.forEach((input) => {
      const value = parseAmountInput(input.value, code);
      input.value = formatAmountInput(String(value), code);
    });
  }

  /**
   * Live-group the value being typed while keeping the caret after the same
   * number of digits, so inserting separators never jumps the cursor.
   */
  function formatCurrencyInputLive(input: HTMLInputElement): void {
    const code = currentCurrency();
    const raw = input.value;
    const caret = input.selectionStart ?? raw.length;
    const digitsBefore = raw.slice(0, caret).replace(/\D/g, '').length;

    const formatted = formatAmountInput(raw, code);
    if (formatted !== raw) input.value = formatted;

    let pos = 0;
    let seen = 0;
    while (pos < formatted.length && seen < digitsBefore) {
      if (/\d/.test(formatted.charAt(pos))) seen++;
      pos++;
    }
    try {
      input.setSelectionRange(pos, pos);
    } catch {}
  }

  /**
   * Currency fields are text inputs, so native min/max validation does not
   * apply. Returns null when the field is not a currency input so the generic
   * validator can handle it.
   */
  function getCurrencyFieldMessage(field: FormField): string | null {
    if (!isCurrencyInput(field)) return null;

    const label = fieldLabels.get(field) ?? field.name;
    const raw = field.value.trim();
    if (raw === '') return `${label} is required.`;
    if (!/\d/.test(raw)) return `Enter a valid amount for ${label.toLowerCase()}.`;

    const value = parseAmountInput(raw, currentCurrency());
    const min = field.dataset.min ? Number(field.dataset.min) : NaN;
    const max = field.dataset.max ? Number(field.dataset.max) : NaN;
    if (Number.isFinite(min) && value < min) return `${label} must be at least ${min}.`;
    if (Number.isFinite(max) && value > max) return `${label} must be no more than ${max}.`;

    return '';
  }

  const fieldMessage = (field: FormField): string =>
    getCurrencyFieldMessage(field) ??
    getFieldValidationMessage(field, fieldLabels.get(field) ?? field.name);

  currencyInputs.forEach((input) => {
    input.addEventListener('input', () => formatCurrencyInputLive(input));
  });

  function renderBmiIndicator(bmi: number | null, valid: boolean): void {
    if (!valid) {
      bmiStatusBadge.style.backgroundColor = '#f1f5f9';
      bmiStatusBadge.style.borderColor = '#cbd5e1';
      bmiStatusDot.style.backgroundColor = '#94a3b8';
      bmiCategoryText.style.color = '#616161';
      bmiCategoryText.textContent = 'Invalid Input';

      bmiMarker.style.opacity = '0';
      bmiMarker.style.left = '40%';
      bmiMarkerChip.textContent = '--';
      bmiMarkerChip.style.backgroundColor = '#94a3b8';
      const neutralCaret = bmiMarker.querySelector('[data-caret]') as HTMLElement | null;
      if (neutralCaret) neutralCaret.style.borderTopColor = '#94a3b8';

      bmiAdviceBox.style.backgroundColor = '#f8fafc';
      bmiAdviceBox.style.borderColor = '#e2e8f0';
      bmiAdviceBox.style.color = '#616161';
      bmiAdviceTag.textContent = 'Screening Result';
      bmiAdviceText.textContent = 'Enter your weight (kg) and height (cm) to view your BMI health status.';

      bmiScaleEl.setAttribute(
        'aria-label',
        `BMI scale from ${BMI_SCALE_MIN} to ${BMI_SCALE_MAX}. Enter valid values to see your position.`
      );

      primaryMetricBlock.style.background = '';
      primaryMetricBlock.style.borderColor = '';
      outputElem.style.color = '';
      return;
    }

    const clamped = Math.min(Math.max(bmi!, BMI_SCALE_MIN), BMI_SCALE_MAX);
    const category = classifyBmi(bmi!);
    const position = Math.min(97, Math.max(3, ((clamped - BMI_SCALE_MIN) / (BMI_SCALE_MAX - BMI_SCALE_MIN)) * 100));

    bmiStatusBadge.style.backgroundColor = category.bgColor;
    bmiStatusBadge.style.borderColor = category.borderColor;
    bmiStatusDot.style.backgroundColor = category.color;
    bmiCategoryText.style.color = category.textColor;
    bmiCategoryText.textContent = category.label;

    bmiMarker.style.opacity = '1';
    bmiMarker.style.left = `${position}%`;
    bmiMarkerChip.textContent = String(bmi);
    bmiMarkerChip.style.backgroundColor = category.textColor;
    const caret = bmiMarker.querySelector('[data-caret]') as HTMLElement | null;
    if (caret) caret.style.borderTopColor = category.textColor;

    bmiAdviceBox.style.backgroundColor = category.bgColor;
    bmiAdviceBox.style.borderColor = category.borderColor;
    bmiAdviceBox.style.color = category.textColor;
    bmiAdviceTag.textContent = category.tagline;
    bmiAdviceText.textContent = category.advice;

    bmiScaleEl.setAttribute(
      'aria-label',
      `BMI scale from ${BMI_SCALE_MIN} to ${BMI_SCALE_MAX}. Your BMI is ${bmi}, classified as ${category.label}.`
    );

    primaryMetricBlock.style.background = `linear-gradient(135deg, ${category.bgColor} 0%, rgba(255, 255, 255, 0.75) 100%)`;
    primaryMetricBlock.style.borderColor = category.borderColor;
    outputElem.style.color = category.textColor;
  }

  function setFieldError(field: FormField, message: string): void {
    const error = document.getElementById(`error-${field.name}`);
    if (error) {
      error.textContent = message;
      error.classList.toggle('hidden', !message);
    }
    field.setAttribute('aria-invalid', message ? 'true' : 'false');
    field.style.borderColor = message ? '#d97706' : 'var(--c4u-border,#d1d5db)';
  }

  function validateForm(): boolean {
    let valid = true;
    fields.forEach((field) => {
      const message = fieldMessage(field);
      setFieldError(field, message);
      if (message) valid = false;
    });
    return valid;
  }

  function showInvalidState(): void {
    outputElem.textContent = '—';
    labelElem.textContent = 'Check the highlighted inputs';
    const note = document.createElement('li');
    note.textContent = 'Fix the highlighted input values to see a calculation.';
    stepsList.replaceChildren(note);
    breakdownList.replaceChildren();
    if (isBmi) renderBmiIndicator(null, false);
  }

  function calculate(): void {
    const formData = new FormData(form);
    const values: Record<string, any> = {};
    formData.forEach((val, key) => {
      values[key] = val;
    });

    // Grouped text inputs must be converted back to numbers before calculating.
    const code = currentCurrency();
    currencyInputs.forEach((input) => {
      values[input.name] = parseAmountInput(input.value, code);
    });

    const res = executeCalculator(slug, values);

    outputElem.textContent = res.primaryResult;
    labelElem.textContent = res.primaryLabel;

    breakdownList.replaceChildren(
      ...res.breakdown.map((b) => {
        const row = document.createElement('div');
        row.className = 'flex justify-between items-center py-1.5 border-b border-b-0 last:border-b-0 text-xs';
        row.style.borderColor = 'var(--c4u-border-muted,#f1f5f9)';

        const name = document.createElement('span');
        name.className = 'text-xs';
        name.style.color = 'var(--c4u-text-muted,#616161)';
        name.textContent = `${b.label}:`;

        const value = document.createElement('span');
        value.className = `font-bold ${b.highlight ? 'text-[#0078d4] text-sm' : 'text-[#0e1726]'} font-mono`;
        value.style.color = b.highlight ? '#0078d4' : 'var(--c4u-text-dark,#0e1726)';
        value.textContent = b.value;

        row.append(name, value);
        return row;
      })
    );

    if (res.steps.length > 0) {
      stepsList.replaceChildren(
        ...res.steps.map((s) => {
          const item = document.createElement('li');
          item.textContent = s;
          return item;
        })
      );
    } else {
      const note = document.createElement('li');
      note.textContent = 'Enter your values to see the step-by-step formula execution.';
      stepsList.replaceChildren(note);
    }

    if (isBmi) {
      const w = Number(values.weight) || 0;
      const h = Number(values.height) || 0;
      if (w > 0 && h > 0) {
        const hm = h / 100;
        const bmi = Number((w / (hm * hm)).toFixed(1));
        renderBmiIndicator(bmi, true);
      } else {
        renderBmiIndicator(null, false);
      }
    }
  }

  function update(): void {
    if (!validateForm()) {
      showInvalidState();
      return;
    }
    calculate();
  }

  form.addEventListener('input', update);
  form.addEventListener('change', update);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm()) {
      showInvalidState();
      fields.find((field) => fieldMessage(field) !== '')?.focus();
      return;
    }
    calculate();
  });

  resetBtn?.addEventListener('click', () => {
    form.reset();
    setTimeout(() => {
      formatAllCurrencyInputs();
      update();
    }, 20);
  });

  copyBtn?.addEventListener('click', async () => {
    const val = outputElem.textContent ?? '';
    const label = labelElem.textContent ?? '';
    try {
      await navigator.clipboard.writeText(`${label}: ${val} (Calculated with Calci4U)`);
      if (copyBtnText) copyBtnText.textContent = 'Copied to Clipboard!';
      setTimeout(() => {
        if (copyBtnText) copyBtnText.textContent = 'Copy Result';
      }, 2000);
    } catch {
      if (copyBtnText) copyBtnText.textContent = 'Result Copied!';
    }
  });

  // Currency persistence + locale suggestion (all finance calculators). A saved
  // choice always wins, and an explicit user selection is never overridden.
  if (currencySelect) {
    const isValidCode = (code: string | null): code is string =>
      !!code && CURRENCIES.some((c) => c.code === code);

    let preferred: string | null = null;
    try {
      preferred = localStorage.getItem(CURRENCY_KEY);
    } catch {}

    if (!isValidCode(preferred)) {
      preferred = detectUserCurrency().code;
    }

    if (isValidCode(preferred) && preferred !== currencySelect.value) {
      currencySelect.value = preferred;
    }

    activeCurrency = currencySelect.value;

    currencySelect.addEventListener('change', () => {
      const nextCode = currencySelect.value;
      // Re-group existing amounts from the previous locale into the new one.
      currencyInputs.forEach((input) => {
        const value = parseAmountInput(input.value, activeCurrency);
        input.value = formatAmountInput(String(value), nextCode);
      });
      activeCurrency = nextCode;
      try {
        localStorage.setItem(CURRENCY_KEY, nextCode);
      } catch {}
      updateCurrencyUnits();
    });

    updateCurrencyUnits();
  }

  formatAllCurrencyInputs();
  update();
}