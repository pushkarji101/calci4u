import {
  computeCgpa,
  computeCgpaFromValue,
  getCgpaScale,
  type CgpaSemester
} from '../utils/calculations';

type CgpaRow = {
  el: HTMLElement;
  name: HTMLInputElement;
  gpa: HTMLInputElement;
  credits: HTMLInputElement;
};

function fmt(n: number, max = 2): string {
  if (!Number.isFinite(n)) return '0';
  return String(Number(n.toFixed(max)));
}

export function initCgpaCalculator(): void {
  const form = document.querySelector('[data-cgpa-form]') as HTMLElement | null;
  const result = document.querySelector('[data-cgpa-result]') as HTMLElement | null;
  if (!form || !result) return;

  const singleMode = form.dataset.singleMode === 'true';
  const scaleSel = form.querySelector('#cgpa-scale') as HTMLSelectElement;
  const customWrap = form.querySelector('#cgpa-custom-wrap') as HTMLElement;
  const customInput = form.querySelector('#cgpa-custom') as HTMLInputElement;
  const errorBox = form.querySelector('#cgpa-error') as HTMLElement;

  const rowsContainer = form.querySelector('#cgpa-semesters') as HTMLElement | null;
  const template = document.querySelector('#cgpa-row-template') as HTMLTemplateElement | null;
  const addBtn = form.querySelector('#cgpa-add-semester') as HTMLButtonElement | null;
  const singleInput = form.querySelector('#cgpa-single-value') as HTMLInputElement | null;
  const summaryHint = form.querySelector('#cgpa-summary-hint') as HTMLElement | null;

  const primaryOut = result.querySelector('#cgpa-primary-output') as HTMLOutputElement;
  const cgpaBadge = result.querySelector('#cgpa-cgpa-badge') as HTMLElement;
  const statCredits = result.querySelector('#cgpa-stat-credits') as HTMLElement;
  const statQuality = result.querySelector('#cgpa-stat-quality') as HTMLElement;
  const statRange = result.querySelector('#cgpa-stat-range') as HTMLElement;
  const statDivision = result.querySelector('#cgpa-stat-division') as HTMLElement;
  const classLabel = result.querySelector('#cgpa-class-label') as HTMLElement;
  const classSub = result.querySelector('#cgpa-class-sub') as HTMLElement;
  const classBox = result.querySelector('#cgpa-class-box') as HTMLElement;
  const semesterSummary = result.querySelector('#cgpa-semester-summary') as HTMLElement | null;
  const semesterBody = result.querySelector('#cgpa-semester-body') as HTMLElement | null;
  const totalGpa = result.querySelector('#cgpa-total-gpa') as HTMLElement | null;
  const totalCreditsCell = result.querySelector('#cgpa-total-credits') as HTMLElement | null;
  const totalQualityCell = result.querySelector('#cgpa-total-quality') as HTMLElement | null;
  const totalPercentCell = result.querySelector('#cgpa-total-percent') as HTMLElement | null;
  const stepsList = result.querySelector('#cgpa-steps') as HTMLOListElement;
  const copyBtn = result.querySelector('#cgpa-copy-btn') as HTMLButtonElement;
  const copyText = result.querySelector('#cgpa-copy-text') as HTMLElement;

  const MAX_ROWS = 16;

  function collectRows(): CgpaRow[] {
    if (!rowsContainer) return [];
    return Array.from(rowsContainer.querySelectorAll<HTMLElement>('[data-cgpa-row]')).map((el) => ({
      el,
      name: el.querySelector('[data-g="name"]') as HTMLInputElement,
      gpa: el.querySelector('[data-g="gpa"]') as HTMLInputElement,
      credits: el.querySelector('[data-g="credits"]') as HTMLInputElement
    }));
  }

  function readSemesters(): CgpaSemester[] {
    return collectRows().map((r, i) => ({
      id: r.el.querySelector<HTMLInputElement>('[data-g="name"]')?.id ?? `sem-${i}`,
      name: r.name.value,
      gpa: r.gpa.value.trim() === '' ? NaN : Number(r.gpa.value),
      credits: r.credits.value.trim() === '' ? NaN : Number(r.credits.value)
    }));
  }

  function validateRow(row: CgpaRow, max: number): boolean {
    let ok = true;
    [row.gpa, row.credits].forEach((input, idx) => {
      const label = idx === 0 ? 'GPA' : 'Credits';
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
    // Keep the GPA max in sync with the selected scale.
    row.gpa.max = String(max);
    return ok;
  }

  function addRow(): void {
    if (!template || !rowsContainer) return;
    if (collectRows().length >= MAX_ROWS) {
      if (addBtn) {
        addBtn.disabled = true;
        addBtn.setAttribute('aria-disabled', 'true');
      }
      return;
    }
    const node = template.content.firstElementChild?.cloneNode(true) as HTMLElement;
    const id = `cgpa-row-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    node.querySelectorAll<HTMLInputElement>('input').forEach((inp) => {
      const g = inp.dataset.g;
      if (g) inp.id = `${id}-${g}`;
    });
    rowsContainer.appendChild(node);
    wireRow(node);
    update();
    node.querySelector<HTMLInputElement>('[data-g="name"]')?.focus();
  }

  function wireRow(el: HTMLElement): void {
    el.querySelectorAll<HTMLInputElement>('input').forEach((inp) => {
      inp.addEventListener('input', update);
    });
    const removeBtn = el.querySelector<HTMLButtonElement>('[data-g="remove"]');
    removeBtn?.addEventListener('click', () => {
      const rows = collectRows();
      if (rows.length <= 1) {
        rows[0].name.value = '';
        rows[0].gpa.value = '';
        rows[0].credits.value = '';
      } else {
        el.remove();
      }
      update();
    });
  }

  function renderSteps(rows: CgpaRow[], max: number, multiplier: number, usesRatio: boolean): void {
    const items: string[] = [];
    const scale = getCgpaScale(scaleSel.value);

    if (singleMode) {
      const raw = singleInput?.value ?? '';
      const value = Number(raw);
      if (raw.trim() === '' || !Number.isFinite(value) || value < 0 || value > max) {
        items.push('Enter a CGPA between 0 and ' + fmt(max) + ' to see the conversion.');
      } else {
        items.push(`CGPA entered: ${fmt(value)} (on the ${fmt(max)} scale).`);
        if (usesRatio) {
          items.push(`Formula: Percentage = (CGPA ÷ Scale Max) × 100 = (${fmt(value)} ÷ ${fmt(max)}) × 100 = ${fmt((value / max) * 100)}%.`);
        } else {
          items.push(`Formula: Percentage = CGPA × ${fmt(multiplier)} = ${fmt(value)} × ${fmt(multiplier)} = ${fmt(value * multiplier)}%.`);
        }
        items.push(`Percentage is clamped to the 0–100% range and mapped to an academic classification.`);
      }
      stepsList.replaceChildren(...items.map((t) => {
        const li = document.createElement('li');
        li.textContent = t;
        return li;
      }));
      return;
    }

    const touched = rows.filter((r) => r.name.value.trim() !== '' || r.gpa.value.trim() !== '' || r.credits.value.trim() !== '');
    if (touched.length === 0) {
      items.push('Enter at least one semester with a GPA and non-zero credits to see the full solution.');
      stepsList.replaceChildren(...items.map((t) => {
        const li = document.createElement('li');
        li.textContent = t;
        return li;
      }));
      return;
    }

    const semesters = readSemesters();
    const res = computeCgpa(semesters, scaleSel.value, multiplier);

    items.push(`Grading scale: ${scale.label} (maximum ${fmt(max)}).`);

    if (!res.valid) {
      items.push('No semester has both a valid GPA and non-zero credits yet, so no CGPA can be computed.');
      stepsList.replaceChildren(...items.map((t) => {
        const li = document.createElement('li');
        li.textContent = t;
        return li;
      }));
      return;
    }

    items.push('Formula: CGPA = Σ(Semester GPA × Credits) ÷ Σ Credits.');

    res.semesters.forEach((s) => {
      items.push(`${s.name || 'Semester'}: ${fmt(s.gpa)} GPA × ${fmt(s.credits)} credits = ${fmt(s.qualityPoints)} quality points.`);
    });

    const addend = res.semesters.map((s) => fmt(s.qualityPoints)).join(' + ');
    items.push(`Add the quality points: ${addend} = ${fmt(res.weightedGpaSum)}.`);

    const creditSum = res.semesters.map((s) => fmt(s.credits)).join(' + ');
    items.push(`Add the credits: ${creditSum} = ${fmt(res.totalCredits)}.`);

    items.push(`Divide quality points by total credits: ${fmt(res.weightedGpaSum)} ÷ ${fmt(res.totalCredits)} = ${fmt(res.cgpa)} CGPA.`);

    if (usesRatio) {
      items.push(`Percentage equivalent (CGPA ÷ ${fmt(max)} × 100): ${fmt(res.cgpa)} ÷ ${fmt(max)} × 100 = ${fmt(res.percentage)}%.`);
    } else {
      items.push(`Percentage equivalent (CGPA × ${fmt(multiplier)}): ${fmt(res.cgpa)} × ${fmt(multiplier)} = ${fmt(res.percentage)}%.`);
    }

    const skipped = rows.length - res.semesters.length;
    if (skipped > 0) {
      items.push(`${skipped} row(s) were skipped because the GPA was invalid or the credits were zero.`);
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
    const scale = getCgpaScale(scaleSel.value);
    const max = scale.max;
    const customMultiplier = Number(customInput?.value);
    const multiplier = scaleSel.value === 'custom' && Number.isFinite(customMultiplier) && customMultiplier > 0
      ? customMultiplier
      : scale.multiplier;

    // Toggle custom multiplier field
    if (customWrap) {
      if (scaleSel.value === 'custom') customWrap.classList.remove('hidden');
      else customWrap.classList.add('hidden');
    }

    // Sync max on GPA inputs
    collectRows().forEach((r) => {
      r.gpa.max = String(max);
    });
    if (singleInput) singleInput.max = String(max);

    let rowsValid = true;
    if (singleMode) {
      const raw = singleInput?.value ?? '';
      const value = Number(raw);
      if (raw.trim() === '' || !Number.isFinite(value) || value < 0 || value > max) rowsValid = false;
    } else {
      collectRows().forEach((r) => {
        if (!validateRow(r, max)) rowsValid = false;
      });
    }

    // Summary hint
    if (summaryHint && !singleMode) {
      const enteredCredits = collectRows().reduce((s, r) => (Number.isFinite(Number(r.credits.value)) ? s + Number(r.credits.value) : s), 0);
      summaryHint.textContent = `Total credits entered: ${fmt(enteredCredits)}`;
    }

    if (!rowsValid) {
      errorBox.textContent = singleMode
        ? `Enter a CGPA between 0 and ${fmt(max)} to see the conversion.`
        : 'Fix the highlighted GPA or credit values to see a valid calculation.';
      errorBox.classList.remove('hidden');
    } else {
      errorBox.classList.add('hidden');
      errorBox.textContent = '';
    }

    // Compute
    if (singleMode) {
      const value = Number(singleInput?.value ?? '');
      const res = computeCgpaFromValue(rowsValid ? value : 0, scaleSel.value, multiplier);
      paintResult(res.valid ? res : { ...res, valid: false }, false, 0, 0, 0);
    } else {
      const semesters = readSemesters();
      const res = computeCgpa(semesters, scaleSel.value, multiplier);
      paintResult(res, true, res.totalCredits, res.weightedGpaSum, res.semesterCount);
      renderSemesterTable(res);
    }

    renderSteps(
      collectRows(),
      max,
      multiplier,
      scale.usesRatio
    );
  }

  function paintResult(
    res: ReturnType<typeof computeCgpaFromValue>,
    isCumulative: boolean,
    totalCredits: number,
    weightedGpaSum: number,
    semesterCount: number
  ): void {
    if (res.valid) {
      primaryOut.textContent = `${fmt(res.percentage)}%`;
      cgpaBadge.textContent = `CGPA ${fmt(res.cgpa)} / ${fmt(res.scaleMax)}`;
      statCredits.textContent = isCumulative ? fmt(totalCredits) : fmt(res.cgpa);
      statQuality.textContent = isCumulative ? fmt(weightedGpaSum) : `×${fmt(res.multiplier)}`;
      statRange.textContent = isCumulative ? String(semesterCount) : fmt(res.scaleMax);
      statDivision.textContent = res.division;
      classLabel.textContent = res.classification;
      classLabel.style.color = res.bandColor;
      classSub.textContent = `${res.division} · ${fmt(res.percentage)}%`;
      classBox.style.borderColor = 'var(--c4u-info-ex-border,rgba(191,219,254,0.70))';
      classBox.style.backgroundColor = 'var(--c4u-info-ex-bg,rgba(239,246,255,0.40))';
    } else {
      primaryOut.textContent = '—';
      cgpaBadge.textContent = 'Enter valid data';
      statCredits.textContent = '0';
      statQuality.textContent = '0';
      statRange.textContent = isCumulative ? '0' : fmt(res.scaleMax);
      statDivision.textContent = '—';
      classLabel.textContent = '—';
      classLabel.style.color = 'var(--c4u-text-muted,#616161)';
      classSub.textContent = 'Enter valid values to see your classification.';
      classBox.style.borderColor = 'var(--c4u-border-muted,#f1f5f9)';
      classBox.style.backgroundColor = 'var(--c4u-bg-muted,#f8fafc)';
    }
  }

  function renderSemesterTable(
    res: ReturnType<typeof computeCgpa>
  ): void {
    if (!semesterBody) return;
    semesterBody.replaceChildren(
      ...res.semesters.map((s) => {
        const tr = document.createElement('tr');
        tr.className = 'border-t';
        tr.style.borderColor = 'var(--c4u-border-muted,#f1f5f9)';
        const cells = [
          { text: s.name || '—', cls: 'py-2 px-3 font-sans font-semibold' },
          { text: fmt(s.gpa), cls: 'py-2 px-3 text-right' },
          { text: fmt(s.credits), cls: 'py-2 px-3 text-right' },
          { text: fmt(s.qualityPoints), cls: 'py-2 px-3 text-right' },
          { text: `${fmt(s.percentage)}%`, cls: 'py-2 px-3 text-right font-bold text-[#0078d4] dark:text-[#58a6ff]' }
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
    if (semesterSummary) semesterSummary.textContent = `${res.semesters.length} graded`;
    if (totalGpa) totalGpa.textContent = fmt(res.cgpa);
    if (totalCreditsCell) totalCreditsCell.textContent = fmt(res.totalCredits);
    if (totalQualityCell) totalQualityCell.textContent = fmt(res.weightedGpaSum);
    if (totalPercentCell) totalPercentCell.textContent = `${fmt(res.percentage)}%`;
  }

  // Wire events
  if (singleMode) {
    singleInput?.addEventListener('input', update);
  } else {
    collectRows().forEach((row) => wireRow(row.el));
    addBtn?.addEventListener('click', addRow);
  }
  scaleSel?.addEventListener('change', update);
  customInput?.addEventListener('input', update);

  copyBtn?.addEventListener('click', async () => {
    const pct = primaryOut.textContent ?? '';
    const cgpa = cgpaBadge.textContent ?? '';
    try {
      await navigator.clipboard.writeText(`CGPA: ${cgpa} → ${pct} (Calculated with Calci4U)`);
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