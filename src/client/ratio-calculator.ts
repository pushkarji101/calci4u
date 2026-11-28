import {
  solveRatio,
  type RatioMode,
  type RatioSolution
} from '../utils/calculations/ratio';

type Control = HTMLInputElement | HTMLSelectElement;

const TAB_MODES: Record<string, RatioMode> = {
  simplify: 'simplify',
  missing: 'missing',
  equivalent: 'equivalent',
  compare: 'compare',
  advanced: 'scale'
};

const ADVANCED_MODES: RatioMode[] = ['scale', 'three', 'four', 'percentage', 'fraction', 'divide'];
const FIELD_NAMES = ['a', 'b', 'c', 'd'];

function byId<T extends HTMLElement>(id: string): T | null {
  return document.getElementById(id) as T | null;
}

export function initRatioCalculator(): void {
  const root = document.body;
  if (root.dataset.ratioReady === 'true') return;
  root.dataset.ratioReady = 'true';

  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-ratio-tab]'));
  const panels = Array.from(document.querySelectorAll<HTMLElement>('[data-ratio-panel]'));
  const advancedPanels = Array.from(document.querySelectorAll<HTMLElement>('[data-advanced-panel]'));
  const advancedSelect = document.querySelector<HTMLSelectElement>('[data-advanced-select]');
  const unknownSelect = document.querySelector<HTMLSelectElement>('[data-unknown-select]');
  const output = byId<HTMLOutputElement>('ratio-output');
  const resultLabel = byId<HTMLElement>('ratio-result-label');
  const errorBox = byId<HTMLElement>('ratio-error');
  const breakdownList = byId<HTMLElement>('ratio-breakdown');
  const stepsList = byId<HTMLOListElement>('ratio-steps');
  const formulaBox = byId<HTMLElement>('ratio-formula');
  const tableWrap = byId<HTMLElement>('ratio-table-wrap');
  const tableHead = byId<HTMLTableRowElement>('ratio-table-head');
  const tableBody = byId<HTMLTableSectionElement>('ratio-table-body');
  const status = byId<HTMLElement>('ratio-status');
  const copyLabel = byId<HTMLElement>('ratio-copy-label');

  if (!output || !resultLabel || !errorBox || !breakdownList || !stepsList || !formulaBox || !tableWrap || !tableHead || !tableBody) return;

  let activeTab = 'simplify';
  let advancedMode: RatioMode = 'scale';

  function currentMode(): RatioMode {
    return activeTab === 'advanced' ? advancedMode : TAB_MODES[activeTab] ?? 'simplify';
  }

  function activeControls(): HTMLElement | null {
    if (activeTab === 'advanced') {
      return document.querySelector<HTMLElement>(`[data-advanced-panel="${advancedMode}"]`);
    }
    return document.querySelector<HTMLElement>(`#ratio-panel-${activeTab} form`);
  }

  function syncUrl(): void {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('mode', activeTab);
      if (activeTab === 'advanced') url.searchParams.set('advanced', advancedMode);
      else url.searchParams.delete('advanced');
      window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
    } catch {
      /* History updates are optional. */
    }
  }

  function setUnknown(letter: string): void {
    if (!unknownSelect) return;
    const selected = ['A', 'B', 'C', 'D'].includes(letter) ? letter : 'D';
    unknownSelect.value = selected;

    FIELD_NAMES.forEach((name) => {
      const input = document.querySelector<HTMLInputElement>(`#ratio-panel-missing input[data-field="${name}"]`);
      if (!input) return;
      const shouldDisable = name === selected.toLowerCase();
      if (shouldDisable) {
        if (input.dataset.savedValue === undefined) input.dataset.savedValue = input.value;
        input.value = '';
      } else if (input.dataset.savedValue !== undefined) {
        input.value = input.dataset.savedValue;
        delete input.dataset.savedValue;
      }
      input.disabled = shouldDisable;
    });
  }

  function syncDivideExtras(): void {
    const select = document.querySelector<HTMLSelectElement>('#ratio-adv-divide-n');
    const count = Number(select?.value ?? 2);
    document.querySelectorAll<HTMLElement>('[data-divide-extra]').forEach((wrapper) => {
      const name = wrapper.dataset.divideExtra ?? '';
      const index = FIELD_NAMES.indexOf(name) + 1;
      wrapper.hidden = index === 0 || index > count;
    });
  }

  function clearErrors(scope: HTMLElement | null): void {
    if (!scope) return;
    scope.querySelectorAll<Control>('[data-field], select').forEach((control) => {
      control.setAttribute('aria-invalid', 'false');
      const field = control.closest('.ratio-field');
      const message = field?.querySelector<HTMLElement>('.ratio-error');
      if (message) {
        message.textContent = '';
        message.hidden = true;
      }
    });
  }

  function markErrors(solution: RatioSolution): void {
    const scope = activeControls();
    if (!scope || !solution.invalidFields?.length) return;
    solution.invalidFields.forEach((name) => {
      const control = scope.querySelector<Control>(`[data-field="${name}"], select[name="${name}"]`);
      if (!control) return;
      control.setAttribute('aria-invalid', 'true');
      const field = control.closest('.ratio-field');
      const message = field?.querySelector<HTMLElement>('.ratio-error');
      if (message) {
        message.textContent = solution.error ?? 'Check this value and try again.';
        message.hidden = false;
      }
    });
  }

  function render(solution: RatioSolution): void {
    errorBox!.textContent = solution.error ?? '';
    errorBox!.hidden = solution.valid;
    resultLabel!.textContent = solution.label;
    output!.textContent = solution.result;
    formulaBox!.textContent = solution.formula || 'Choose valid inputs to see the formula.';

    breakdownList!.replaceChildren(
      ...solution.breakdown.map((item) => {
        const row = document.createElement('div');
        row.className = 'ratio-breakdown-row';
        const label = document.createElement('span');
        label.className = 'ratio-breakdown-label';
        label.textContent = `${item.label}:`;
        const value = document.createElement('span');
        value.className = item.highlight ? 'ratio-breakdown-value is-highlight' : 'ratio-breakdown-value';
        value.textContent = item.value;
        row.append(label, value);
        return row;
      })
    );

    if (solution.table) {
      tableHead!.replaceChildren(...solution.table.headers.map((header) => {
        const cell = document.createElement('th');
        cell.scope = 'col';
        cell.textContent = header;
        return cell;
      }));
      tableBody!.replaceChildren(...solution.table.rows.map((row) => {
        const tr = document.createElement('tr');
        row.forEach((cellText) => {
          const cell = document.createElement('td');
          cell.textContent = cellText;
          tr.append(cell);
        });
        return tr;
      }));
      tableWrap!.hidden = false;
    } else {
      tableWrap!.hidden = true;
      tableHead!.replaceChildren();
      tableBody!.replaceChildren();
    }

    const steps = solution.steps.length
      ? solution.steps
      : ['Enter valid values to see the step-by-step working.'];
    stepsList!.replaceChildren(...steps.map((step) => {
      const item = document.createElement('li');
      item.textContent = step;
      return item;
    }));

    if (status?.textContent) status.textContent = '';
  }

  function calculate(): void {
    const scope = activeControls();
    if (!scope) return;
    clearErrors(scope);

    const values: Record<string, string> = {};
    scope.querySelectorAll<Control>('[data-field], select').forEach((control) => {
      if (control instanceof HTMLInputElement && control.disabled) return;
      const name = control.dataset.field || control.name;
      if (name) values[name] = control.value;
    });

    const solution = solveRatio(currentMode(), values);
    if (!solution.valid) markErrors(solution);
    render(solution);
  }

  function setTab(id: string, updateUrl = true): void {
    if (!TAB_MODES[id]) return;
    activeTab = id;
    tabs.forEach((tab) => {
      const selected = tab.dataset.ratioTab === id;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      tab.tabIndex = selected ? 0 : -1;
    });
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.ratioPanel !== id;
    });
    if (id === 'advanced') setAdvancedMode(advancedMode, false);
    if (updateUrl) syncUrl();
    calculate();
  }

  function setAdvancedMode(mode: RatioMode, updateUrl = true): void {
    if (!ADVANCED_MODES.includes(mode)) mode = 'scale';
    advancedMode = mode;
    if (advancedSelect) advancedSelect.value = mode;
    advancedPanels.forEach((panel) => {
      panel.hidden = panel.dataset.advancedPanel !== mode;
    });
    if (mode === 'divide') syncDivideExtras();
    if (updateUrl && activeTab === 'advanced') syncUrl();
    calculate();
  }

  function resetActive(): void {
    const scope = activeControls();
    if (!scope) return;
    scope.querySelectorAll<Control>('[data-field], select').forEach((control) => {
      const defaultValue = control.dataset.default;
      if (defaultValue === undefined) return;
      control.value = defaultValue;
      control.removeAttribute('disabled');
      control.removeAttribute('data-saved-value');
    });
    if (activeTab === 'advanced') {
      advancedMode = 'scale';
      if (advancedSelect) advancedSelect.value = 'scale';
      advancedPanels.forEach((panel) => { panel.hidden = panel.dataset.advancedPanel !== 'scale'; });
      syncDivideExtras();
    }
    if (currentMode() === 'missing') setUnknown('D');
    clearErrors(scope);
    if (status) status.textContent = '';
    calculate();
  }

  function applyExample(button: HTMLButtonElement): void {
    const scope = button.closest('form') ?? button.closest('[data-advanced-panel]');
    if (!scope) return;
    let example: Record<string, string>;
    try {
      example = JSON.parse(button.dataset.example ?? '{}') as Record<string, string>;
    } catch {
      return;
    }
    Object.entries(example).forEach(([name, value]) => {
      const control = scope.querySelector<Control>(`[data-field="${name}"], select[name="${name}"]`);
      if (control) {
        control.value = String(value);
        control.removeAttribute('disabled');
        control.removeAttribute('data-saved-value');
      }
    });
    if (currentMode() === 'missing') setUnknown(String(example.unknown ?? 'D'));
    if (currentMode() === 'divide') syncDivideExtras();
    clearErrors(scope);
    calculate();
    if (status) status.textContent = 'Example loaded. Edit any value to try your own.';
  }

  async function copyResult(): Promise<void> {
    if (!output || !resultLabel || !formulaBox || !stepsList) return;
    const lines = [
      `${resultLabel.textContent}: ${output.textContent}`,
      `Formula: ${formulaBox.textContent}`,
      'Steps:',
      ...Array.from(stepsList.querySelectorAll('li'), (item) => `- ${item.textContent ?? ''}`),
      'Calculated with Calci4U'
    ];
    const text = lines.join('\n');
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        copied = true;
      } else {
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.append(area);
        area.select();
        const legacyCopy = (document as unknown as { execCommand: (commandId: string) => boolean }).execCommand.bind(document);
        copied = legacyCopy('copy');
        area.remove();
      }
    } catch {
      copied = false;
    }
    if (copyLabel) copyLabel.textContent = copied ? 'Copied to clipboard' : 'Select the result to copy';
    if (status) status.textContent = copied ? 'Result, formula and steps copied.' : 'Copy is unavailable in this browser. Select the result text instead.';
    window.setTimeout(() => {
      if (copyLabel) copyLabel.textContent = 'Copy result';
      if (status) status.textContent = '';
    }, 2600);
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => setTab(tab.dataset.ratioTab ?? 'simplify'));
    tab.addEventListener('keydown', (event) => {
      const index = tabs.indexOf(tab);
      let next = index;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();
      tabs[next].focus();
      setTab(tabs[next].dataset.ratioTab ?? 'simplify');
    });
  });

  advancedSelect?.addEventListener('change', () => {
    setAdvancedMode((advancedSelect.value as RatioMode) ?? 'scale');
  });

  unknownSelect?.addEventListener('change', () => {
    setUnknown(unknownSelect.value);
    calculate();
  });

  document.querySelector<HTMLSelectElement>('#ratio-adv-divide-n')?.addEventListener('change', () => {
    syncDivideExtras();
    calculate();
  });

  document.querySelectorAll<HTMLFormElement>('[data-ratio-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      calculate();
      const firstInvalid = form.querySelector<Control>('[aria-invalid="true"]');
      firstInvalid?.focus();
    });
  });

  root.addEventListener('input', (event) => {
    const target = event.target as Control | null;
    if (target && activeControls()?.contains(target)) calculate();
  });

  root.addEventListener('click', (event) => {
    const button = (event.target as HTMLElement | null)?.closest<HTMLButtonElement>('[data-action]');
    if (!button) return;
    const action = button.dataset.action;
    if (action === 'reset') resetActive();
    else if (action === 'example') applyExample(button);
    else if (action === 'calculate') calculate();
    else if (action === 'copy') void copyResult();
  });

  // Deep links such as ?mode=advanced&advanced=divide are shareable.
  const params = new URLSearchParams(window.location.search);
  const requestedTab = params.get('mode');
  const requestedAdvanced = params.get('advanced') as RatioMode | null;
  if (requestedAdvanced && ADVANCED_MODES.includes(requestedAdvanced)) advancedMode = requestedAdvanced;
  if (requestedTab && TAB_MODES[requestedTab]) setTab(requestedTab, false);
  else {
    setUnknown('D');
    syncDivideExtras();
    calculate();
  }
}
