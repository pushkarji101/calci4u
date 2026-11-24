import { convertUnit, formatNumber } from '../utils/unit-converter/converter';
import { getUnitCategory, getUnit, type ConversionUnit } from '../data/units/units';

export interface UnitConverterState {
  categoryKey: string;
  fromKey: string;
  toKey: string;
  value: number;
  precision: number;
}

export function initUnitConverter(container: HTMLElement): void {
  const categoryKey = container.dataset.category ?? '';
  const initialFromKey = container.dataset.from ?? '';
  const initialToKey = container.dataset.to ?? '';
  const initialPrecision = Number(container.dataset.precision ?? '6');

  const category = getUnitCategory(categoryKey);
  if (!category) return;
  const units = category.units;

  const form = container.querySelector('form') as HTMLFormElement | null;
  const valueInput = container.querySelector('[name="value"]') as HTMLInputElement | null;
  const precisionSelect = container.querySelector('[name="precision"]') as HTMLSelectElement | null;
  const fromSelect = container.querySelector('[name="fromUnit"]') as HTMLSelectElement | null;
  const toSelect = container.querySelector('[name="toUnit"]') as HTMLSelectElement | null;
  const swapBtn = container.querySelector('#swap-btn') as HTMLButtonElement | null;
  const swapIcon = container.querySelector('.c4u-swap-icon') as HTMLElement | null;
  const resetBtn = container.querySelector('[data-reset-btn]') as HTMLButtonElement | null;
  const validationMsg = container.querySelector('#validation-msg') as HTMLElement | null;

  const outputElem = container.querySelector('#primary-output') as HTMLElement | null;
  const labelElem = container.querySelector('#primary-metric-label') as HTMLElement | null;
  const originalTag = container.querySelector('#original-value-tag') as HTMLElement | null;
  const destinationSymbol = container.querySelector('#destination-symbol-display') as HTMLElement | null;
  const breakdownList = container.querySelector('#breakdown-list') as HTMLElement | null;
  const stepsList = container.querySelector('#calculation-steps-list') as HTMLElement | null;
  const copyBtn = container.querySelector('[data-copy-btn]') as HTMLButtonElement | null;

  const formulaDisplay = document.querySelector('#formula-display') as HTMLElement | null;
  const quickValueBtns = container.querySelectorAll<HTMLButtonElement>('[data-quick-value]');

  if (!form || !valueInput || !fromSelect || !toSelect || !outputElem) return;

  const defaultValue = Number(valueInput.dataset.defaultValue ?? valueInput.value ?? '0');

  function createOption(value: string, label: string, selected: boolean): HTMLOptionElement {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = label;
    option.selected = selected;
    return option;
  }

  // Ensure options are populated if empty
  if (fromSelect.options.length === 0 || toSelect.options.length === 0) {
    fromSelect.replaceChildren(
      ...units.map((u) => createOption(u.key, `${u.label} (${u.symbol})`, u.key === initialFromKey))
    );
    toSelect.replaceChildren(
      ...units.map((u) => createOption(u.key, `${u.label} (${u.symbol})`, u.key === initialToKey))
    );
  }
  if (precisionSelect && precisionSelect.options.length === 0) {
    precisionSelect.replaceChildren(
      ...[0, 1, 2, 3, 4, 6, 8].map((p) =>
        createOption(String(p), p === 0 ? 'Whole number' : `${p} decimal place${p !== 1 ? 's' : ''}`, p === initialPrecision)
      )
    );
    precisionSelect.value = String(initialPrecision);
  }

  function getState(): UnitConverterState {
    const rawVal = valueInput!.value.trim();
    const parsed = rawVal === '' ? 0 : Number(rawVal);
    const activeCategoryKey = container.dataset.category ?? categoryKey;
    return {
      categoryKey: activeCategoryKey,
      fromKey: fromSelect!.value,
      toKey: toSelect!.value,
      value: Number.isFinite(parsed) ? parsed : 0,
      precision: precisionSelect ? Number(precisionSelect.value) : initialPrecision
    };
  }

  function updateQuickButtonStyles(currentVal: number): void {
    quickValueBtns.forEach((btn) => {
      const qVal = Number(btn.dataset.quickValue);
      if (qVal === currentVal) {
        btn.classList.add('border-[#0078d4]', 'bg-[#eff6fc]', 'text-[#0078d4]', 'dark:bg-[#132030]', 'dark:text-[#58a6ff]', 'dark:border-[#58a6ff]');
        btn.removeAttribute('style');
      } else {
        btn.classList.remove('border-[#0078d4]', 'bg-[#eff6fc]', 'text-[#0078d4]', 'dark:bg-[#132030]', 'dark:text-[#58a6ff]', 'dark:border-[#58a6ff]');
        btn.setAttribute('style', 'background-color:var(--c4u-bg-muted,#f1f5f9);border-color:var(--c4u-border,#e2e8f0);color:var(--c4u-text,#0e1726)');
      }
    });
  }

  function render(fromUnit: ConversionUnit, toUnit: ConversionUnit, state: UnitConverterState): void {
    const res = convertUnit(state.value, fromUnit, toUnit);
    const p = state.precision;

    // Validation warning for negative values in non-temperature categories
    if (validationMsg) {
      if (state.value < 0 && state.categoryKey !== 'temperature') {
        validationMsg.textContent = 'Area cannot be negative';
        validationMsg.classList.remove('hidden');
      } else {
        validationMsg.classList.add('hidden');
      }
    }

    // Main converted number (respects precision)
    outputElem!.textContent = formatNumber(res.result, p);

    // Destination unit label & symbol
    if (labelElem) {
      labelElem.textContent = `${res.toUnit}`;
    }
    if (destinationSymbol) {
      destinationSymbol.textContent = res.toSymbol;
    }

    // Original value tag
    if (originalTag) {
      originalTag.textContent = `${formatNumber(res.fromValue, p)} ${res.fromSymbol}`;
    }

    // Summary breakdown (converted value respects precision)
    if (breakdownList) {
      breakdownList.replaceChildren(
        ...res.breakdown.map((b) => {
          const parts = String(b.value).split(/(\s+)/);
          const leadNum = Number(parts[0]);
          const formatted = Number.isFinite(leadNum) && b.label === 'Converted Value'
            ? formatNumber(leadNum, p) + parts.slice(1).join('')
            : b.value;

          const row = document.createElement('div');
          row.className = 'flex justify-between items-center py-1 border-b last:border-b-0 text-xs';
          row.style.borderColor = 'var(--c4u-border,#e2e8f0)';

          const name = document.createElement('span');
          name.style.color = 'var(--c4u-text-muted,#616161)';
          name.textContent = `${b.label}:`;

          const value = document.createElement('span');
          value.className = b.highlight
            ? 'font-bold text-[#0078d4] dark:text-[#58a6ff] font-mono text-sm'
            : 'font-bold font-mono';
          if (!b.highlight) value.style.color = 'var(--c4u-text-dark,#0e1726)';
          value.textContent = formatted;

          row.append(name, value);
          return row;
        })
      );
    }

    // Step-by-step list
    if (stepsList) {
      stepsList.replaceChildren(
        ...res.steps.map((s) => {
          const item = document.createElement('li');
          item.className = 'leading-relaxed';
          item.textContent = s;
          return item;
        })
      );
    }

    // Dynamic Formula container (e.g. on [category] / [conversion] pages)
    if (formulaDisplay) {
      formulaDisplay.textContent = res.formula;
    }

    // Update Copy Button payload
    if (copyBtn) {
      const copyPayload = `${formatNumber(res.fromValue, p)} ${res.fromSymbol} = ${formatNumber(res.result, p)} ${res.toSymbol}`;
      copyBtn.setAttribute('data-copy-text', copyPayload);
    }

    updateQuickButtonStyles(state.value);
  }

  function calculate(): void {
    const state = getState();
    const currentCategory = getUnitCategory(state.categoryKey) ?? category;
    if (!currentCategory || !currentCategory.units.length) return;
    const fromUnit = getUnit(state.categoryKey, state.fromKey) ?? currentCategory.units[0];
    const toUnit = getUnit(state.categoryKey, state.toKey) ?? currentCategory.units[1] ?? currentCategory.units[0];
    if (!fromUnit || !toUnit) return;
    render(fromUnit, toUnit, state);
  }

  // Quick value buttons click handlers
  quickValueBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const qVal = btn.dataset.quickValue ?? '1';
      valueInput!.value = qVal;
      calculate();
    });
  });

  // Precision selector
  if (precisionSelect) {
    precisionSelect.addEventListener('change', calculate);
  }

  // Input & Select events
  form.addEventListener('input', calculate);
  valueInput.addEventListener('input', calculate);
  fromSelect.addEventListener('change', calculate);
  toSelect.addEventListener('change', calculate);

  // Swap button
  if (swapBtn) {
    let rotation = 0;
    swapBtn.addEventListener('click', () => {
      const currentFrom = fromSelect.value;
      fromSelect.value = toSelect.value;
      toSelect.value = currentFrom;

      rotation += 180;
      if (swapIcon) {
        swapIcon.style.transform = `rotate(${rotation}deg)`;
      }

      calculate();
    });
  }

  // Reset button
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      valueInput!.value = String(defaultValue);
      if (precisionSelect) precisionSelect.value = String(initialPrecision);
      calculate();
    });
  }

  // Guard against duplicate listener attachment when re-initialised
  if (container.dataset.ucInit === 'true') {
    calculate();
    return;
  }
  container.dataset.ucInit = 'true';

  // Initial calculation
  calculate();
}
