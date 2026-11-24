import { computeWeightedGrade, computeFinalGradePlan, letterGradeForScore, type GradeComponentInput } from '../utils/calculations';

type GradeRow = {
  el: HTMLElement;
  name: HTMLInputElement;
  score: HTMLInputElement;
  weight: HTMLInputElement;
  letter: HTMLOutputElement;
};

function fmt(n: number, max = 2): string {
  if (!Number.isFinite(n)) return '0';
  const rounded = Number(n.toFixed(max));
  return String(rounded);
}

export function initGradeCalculator(): void {
  const form = document.querySelector('[data-grade-form]') as HTMLElement | null;
  const result = document.querySelector('[data-grade-result]') as HTMLElement | null;
  if (!form || !result) return;

  const rowsContainer = form.querySelector('#grade-components') as HTMLElement;
  const template = document.querySelector('#grade-row-template') as HTMLTemplateElement;
  const addBtn = form.querySelector('#grade-add-component') as HTMLButtonElement;
  const scaleSel = form.querySelector('#grade-scale') as HTMLSelectElement;
  const targetInput = form.querySelector('#grade-target') as HTMLInputElement;
  const remainingInput = form.querySelector('#grade-remaining') as HTMLInputElement;
  const weightHint = form.querySelector('#grade-weight-hint') as HTMLElement;
  const errorBox = form.querySelector('#grade-error') as HTMLElement;

  const primaryOut = result.querySelector('#grade-primary-output') as HTMLOutputElement;
  const letterBadge = result.querySelector('#grade-letter-badge') as HTMLElement;
  const weightSummary = result.querySelector('#grade-weight-summary') as HTMLElement;
  const contribBody = result.querySelector('#grade-contrib-body') as HTMLElement;
  const totalWeightCell = result.querySelector('#grade-total-weight') as HTMLElement;
  const totalPointsCell = result.querySelector('#grade-total-points') as HTMLElement;
  const stepsList = result.querySelector('#grade-steps') as HTMLOListElement;
  const targetLabel = result.querySelector('#grade-target-label') as HTMLElement;
  const planBox = result.querySelector('#grade-plan-box') as HTMLElement;
  const planMessage = result.querySelector('#grade-plan-message') as HTMLElement;
  const planRequired = result.querySelector('#grade-plan-required') as HTMLElement;
  const planMax = result.querySelector('#grade-plan-max') as HTMLElement;
  const planRemaining = result.querySelector('#grade-plan-remaining') as HTMLElement;
  const copyBtn = result.querySelector('#grade-copy-btn') as HTMLButtonElement;
  const copyText = result.querySelector('#grade-copy-text') as HTMLElement;

  // Track whether the user manually edited the "remaining weight" field.
  let remainingTouched = false;
  const MAX_ROWS = 30;

  function collectRows(): GradeRow[] {
    return Array.from(rowsContainer.querySelectorAll<HTMLElement>('[data-grade-row]')).map((el) => ({
      el,
      name: el.querySelector('[data-g="name"]') as HTMLInputElement,
      score: el.querySelector('[data-g="score"]') as HTMLInputElement,
      weight: el.querySelector('[data-g="weight"]') as HTMLInputElement,
      letter: el.querySelector('[data-g="letter"]') as HTMLOutputElement
    }));
  }

  function readComponents(): GradeComponentInput[] {
    return collectRows().map((r) => ({
      name: r.name.value,
      score: r.score.value.trim() === '' ? NaN : Number(r.score.value),
      weight: r.weight.value.trim() === '' ? NaN : Number(r.weight.value)
    }));
  }

  function validateRow(row: GradeRow): boolean {
    const score = row.score;
    const weight = row.weight;
    let ok = true;
    [score, weight].forEach((input) => {
      const label = input === score ? 'Score' : 'Weight';
      let msg = '';
      if (input.value.trim() === '') msg = `${label} is required.`;
      else if (!input.checkValidity()) {
        if (input.validity.badInput) msg = `Enter a valid number for ${label.toLowerCase()}.`;
        else if (input.validity.rangeUnderflow) msg = `${label} must be at least ${input.min}.`;
        else if (input.validity.rangeOverflow) msg = `${label} must be no more than ${input.max}.`;
        else msg = `Enter a valid ${label.toLowerCase()}.`;
      }
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      input.style.borderColor = msg ? '#d97706' : 'var(--c4u-border,#d1d5db)';
      if (msg) ok = false;
    });
    return ok;
  }

  function letterClass(letter: string): { bg: string; color: string } {
    if (letter === 'F') return { bg: 'rgba(254,226,226,0.9)', color: '#b91c1c' };
    if (letter.startsWith('A')) return { bg: 'rgba(220,252,231,0.9)', color: '#047857' };
    if (letter.startsWith('B')) return { bg: 'rgba(224,242,254,0.9)', color: '#0369a1' };
    if (letter.startsWith('C')) return { bg: 'rgba(254,249,195,0.9)', color: '#a16207' };
    return { bg: 'rgba(255,237,213,0.9)', color: '#c2410c' };
  }

  function paintLetter(el: HTMLElement, letter: string, valid: boolean): void {
    el.textContent = valid ? letter : '—';
    const c = letterClass(letter);
    el.style.backgroundColor = valid ? c.bg : 'var(--c4u-step-bg,#eff6fc)';
    el.style.color = valid ? c.color : 'var(--c4u-text-muted,#9ca3af)';
  }

  function addRow(): void {
    if (collectRows().length >= MAX_ROWS) {
      if (addBtn) {
        addBtn.disabled = true;
        addBtn.setAttribute('aria-disabled', 'true');
      }
      return;
    }
    const node = template.content.firstElementChild?.cloneNode(true) as HTMLElement;
    const id = `grade-row-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    node.querySelectorAll<HTMLInputElement>('input').forEach((inp) => {
      const g = inp.dataset.g;
      if (g) inp.id = `${id}-${g}`;
    });
    rowsContainer.appendChild(node);
    wireRow(node);
    update();
    if (collectRows().length >= MAX_ROWS && addBtn) {
      addBtn.disabled = true;
      addBtn.setAttribute('aria-disabled', 'true');
    }
    node.querySelector<HTMLInputElement>('[data-g="name"]')?.focus();
  }

  function wireRow(el: HTMLElement): void {
    el.querySelectorAll<HTMLInputElement>('input').forEach((inp) => {
      // Editing a weight re-enables auto-sync for the remaining-weight field;
      // editing any other field must not clobber a manual override.
      if (inp.dataset.g === 'weight') {
        inp.addEventListener('input', () => {
          remainingTouched = false;
        });
      }
      inp.addEventListener('input', update);
    });
    const removeBtn = el.querySelector<HTMLButtonElement>('[data-g="remove"]');
    removeBtn?.addEventListener('click', () => {
      const rows = collectRows();
      if (rows.length <= 1) {
        // Keep at least one row; clear it instead of removing.
        rows[0].name.value = '';
        rows[0].score.value = '';
        rows[0].weight.value = '';
      } else {
        el.remove();
      }
      // Re-enable "Add Component" if we dropped below the row cap.
      if (addBtn && collectRows().length < MAX_ROWS) {
        addBtn.disabled = false;
        addBtn.removeAttribute('aria-disabled');
      }
      update();
    });
  }

  function renderSteps(
    rows: GradeRow[],
    w: ReturnType<typeof computeWeightedGrade>
  ): void {
    const items: string[] = [];
    const namedRows = rows.filter((r) => r.name.value.trim() !== '' || r.score.value.trim() !== '' || r.weight.value.trim() !== '');
    if (namedRows.length === 0) {
      items.push('Enter at least one component with a score and weight to see the full step-by-step solution.');
      stepsList.replaceChildren(...items.map((t) => {
        const li = document.createElement('li');
        li.textContent = t;
        return li;
      }));
      return;
    }

    items.push(
      `You entered ${w.components.length} component(s): ${w.components
        .map((c) => `${c.name} — ${fmt(c.score)}% at ${fmt(c.weight)}% weight`)
        .join('; ')}.`
    );
    items.push('Formula: Weighted Grade = Σ(Score × Weight) ÷ Σ Weights.');

    // Individual weighted calculations
    w.components.forEach((c) => {
      items.push(`${c.name}: ${fmt(c.score)} × ${fmt(c.weight)}% = ${fmt(c.weightedPoints)} points.`);
    });

    // Addition of weighted scores
    const addend = w.components.map((c) => fmt(c.weightedPoints)).join(' + ');
    items.push(`Add the weighted points: ${addend} = ${fmt(w.weightedPointsSum)} points.`);

    // Divide by total weight
    if (w.totalWeight === 0) {
      items.push('Enter a non-zero weight for at least one component to compute a grade.');
    } else if (Math.abs(w.totalWeight - 100) > 0.0001) {
      items.push(
        `Divide by the total weight entered: ${fmt(w.weightedPointsSum)} ÷ ${fmt(w.totalWeight)} × 100 = ${fmt(w.weightedGrade)}%.`
      );
    } else {
      items.push(
        `The weights total 100%, so the final grade equals the weighted points: ${fmt(w.weightedPointsSum)} → ${fmt(w.weightedGrade)}%.`
      );
    }

    // Letter-grade interpretation
    items.push(
      `Letter-grade interpretation: ${fmt(w.weightedGrade)}% falls in the ${w.letter} band on the selected scale.`
    );

    // Final plain-language explanation
    if (w.totalWeight < 100) {
      items.push(
        `These components cover ${fmt(w.totalWeight)}% of your course, so this is your current standing — not your final grade. The remaining ${fmt(w.remainingWeight)}% is still to come.`
      );
    } else {
      items.push('Your entered weights add up to 100%, so this weighted average is your complete course grade.');
    }

    stepsList.replaceChildren(
      ...items.map((t) => {
        const li = document.createElement('li');
        li.textContent = t;
        return li;
      })
    );
  }

  function update(): void {
    const rows = collectRows();
    const detailed = scaleSel.value === 'detailed';

    // Validate rows + paint per-row letters
    let rowsValid = true;
    const components = readComponents();
    rows.forEach((row, i) => {
      const ok = validateRow(row);
      if (!ok) rowsValid = false;
      const c = components[i];
      const scoreValid = Number.isFinite(c.score) && c.score >= 0 && c.score <= 100;
      paintLetter(row.letter, scoreValid ? letterGradeForScore(c.score, detailed) : 'F', scoreValid);
    });

    // Weight hint
    const enteredWeight = rows.reduce((s, r) => (Number.isFinite(Number(r.weight.value)) ? s + Number(r.weight.value) : s), 0);
    const remainingAuto = Math.max(0, Number((100 - enteredWeight).toFixed(2)));
    weightHint.textContent = `Total weight entered: ${fmt(enteredWeight)}% · ${remainingAuto > 0 ? `${fmt(remainingAuto)}% remaining` : 'all weight allocated'}`;

    // Auto-sync remaining weight unless manually edited
    if (!remainingTouched && document.activeElement !== remainingInput) {
      remainingInput.value = String(remainingAuto);
    }

    if (!rowsValid) {
      errorBox.textContent = 'Fix the highlighted score or weight values (0–100) to see a valid calculation.';
      errorBox.classList.remove('hidden');
    } else {
      errorBox.classList.add('hidden');
      errorBox.textContent = '';
    }

    const rawTarget = Number(targetInput.value);
    const target = Number.isFinite(rawTarget) ? Math.min(100, Math.max(0, rawTarget)) : 0;
    const rawRemaining = Number(remainingInput.value);
    const remaining = Number.isFinite(rawRemaining) ? Math.min(100, Math.max(0, rawRemaining)) : 0;

    if (!rowsValid) {
      primaryOut.textContent = '—';
      letterBadge.textContent = 'Check your inputs';
      letterBadge.style.background = 'var(--c4u-step-bg,#eff6fc)';
      letterBadge.style.color = 'var(--c4u-text-muted,#616161)';
    }

    // Ignore rows the user has not filled in at all.
    const activeComponents = components.filter(
      (c) => Number.isFinite(c.score) || Number.isFinite(c.weight)
    );

    const w = computeWeightedGrade(
      activeComponents.map((c) => ({
        name: c.name,
        score: Number.isFinite(c.score) ? c.score : 0,
        weight: Number.isFinite(c.weight) ? c.weight : 0
      })),
      detailed
    );

    if (rowsValid && w.totalWeight > 0) {
      primaryOut.textContent = `${fmt(w.weightedGrade)}%`;
      letterBadge.textContent = `Letter Grade: ${w.letter}`;
      letterBadge.style.background = letterClass(w.letter).bg;
      letterBadge.style.color = letterClass(w.letter).color;
    } else if (rowsValid && w.totalWeight === 0) {
      primaryOut.textContent = '0.00%';
      letterBadge.textContent = 'Enter a non-zero weight';
      letterBadge.style.background = 'var(--c4u-step-bg,#eff6fc)';
      letterBadge.style.color = 'var(--c4u-text-muted,#616161)';
    }

    // Contribution table — built from the engine's clamped components so per-row
    // points always agree with the engine's totals.
    const tableComps = w.components.map((c) => ({
      name: c.name,
      score: c.score,
      weight: c.weight,
      weightedPoints: c.weightedPoints
    }));
    contribBody.replaceChildren(
      ...tableComps.map((c) => {
        const tr = document.createElement('tr');
        tr.className = 'border-t';
        tr.style.borderColor = 'var(--c4u-border-muted,#f1f5f9)';
        const cells = [
          { text: c.name, cls: 'py-2 px-3 font-sans font-semibold' },
          { text: fmt(c.score), cls: 'py-2 px-3 text-right' },
          { text: `${fmt(c.weight)}%`, cls: 'py-2 px-3 text-right' },
          { text: fmt(c.weightedPoints), cls: 'py-2 px-3 text-right font-bold text-[#0078d4] dark:text-[#58a6ff]' }
        ];
        cells.forEach((cell) => {
          const td = document.createElement('td');
          td.className = cell.cls;
          td.textContent = cell.text;
          tr.appendChild(td);
        });
        return tr;
      })
    );
    weightSummary.textContent = `Total weight: ${fmt(w.totalWeight)}%`;
    totalWeightCell.textContent = `${fmt(w.totalWeight)}%`;
    totalPointsCell.textContent = fmt(w.weightedPointsSum);

    // Steps
    renderSteps(rows, w);

    // Final grade planning
    targetLabel.textContent = `${fmt(target)}%`;
    const plan = computeFinalGradePlan(w.weightedPointsSum, target, remaining);
    planMessage.textContent = plan.message;
    planMessage.style.color = 'var(--c4u-text-dark,#262626)';
    planBox.style.borderColor = plan.achievable || plan.alreadyReached
      ? 'var(--c4u-info-ex-border,rgba(191,219,254,0.70))'
      : 'rgba(217,119,6,0.55)';
    planBox.style.backgroundColor = plan.achievable || plan.alreadyReached
      ? 'var(--c4u-info-ex-bg,rgba(239,246,255,0.40))'
      : 'rgba(255,251,235,0.7)';
    planRequired.textContent = plan.complete ? 'N/A' : `${fmt(plan.requiredAverage)}%`;
    planMax.textContent = `${fmt(plan.maxAchievable)}%`;
    planRemaining.textContent = `${fmt(plan.remainingWeight)}%`;
  }

  // Wire events
  collectRows().forEach((row) => wireRow(row.el));
  addBtn?.addEventListener('click', addRow);
  scaleSel?.addEventListener('change', update);
  targetInput?.addEventListener('input', update);
  remainingInput?.addEventListener('input', () => {
    remainingTouched = true;
    update();
  });

  copyBtn?.addEventListener('click', async () => {
    const grade = primaryOut.textContent ?? '';
    const letter = letterBadge.textContent ?? '';
    try {
      await navigator.clipboard.writeText(`Weighted grade: ${grade} ${letter} (Calculated with Calci4U)`);
      if (copyText) copyText.textContent = 'Copied to Clipboard!';
    } catch {
      if (copyText) copyText.textContent = 'Result Copied!';
    }
    setTimeout(() => {
      if (copyText) copyText.textContent = 'Copy Result';
    }, 2000);
  });

  update();
}