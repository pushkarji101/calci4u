import {
  computeGpa,
  getGpaScale,
  type GpaCourseInput
} from '../utils/calculations';

type GpaRow = {
  el: HTMLElement;
  name: HTMLInputElement;
  grade: HTMLSelectElement;
  credits: HTMLInputElement;
};

function fmt(n: number, max = 2): string {
  if (!Number.isFinite(n)) return '0';
  return String(Number(n.toFixed(max)));
}

export function initGpaCalculator(): void {
  const form = document.querySelector('[data-gpa-form]') as HTMLElement | null;
  const result = document.querySelector('[data-gpa-result]') as HTMLElement | null;
  if (!form || !result) return;

  const rowsContainer = form.querySelector('#gpa-courses') as HTMLElement;
  const template = document.querySelector('#gpa-row-template') as HTMLTemplateElement;
  const addBtn = form.querySelector('#gpa-add-course') as HTMLButtonElement;
  const scaleSel = form.querySelector('#gpa-scale') as HTMLSelectElement;
  const targetInput = form.querySelector('#gpa-target') as HTMLInputElement;
  const futureInput = form.querySelector('#gpa-future') as HTMLInputElement;
  const summaryHint = form.querySelector('#gpa-summary-hint') as HTMLElement;
  const errorBox = form.querySelector('#gpa-error') as HTMLElement;

  const primaryOut = result.querySelector('#gpa-primary-output') as HTMLOutputElement;
  const percentBadge = result.querySelector('#gpa-percent-badge') as HTMLElement;
  const statCredits = result.querySelector('#gpa-stat-credits') as HTMLElement;
  const statQuality = result.querySelector('#gpa-stat-quality') as HTMLElement;
  const statRange = result.querySelector('#gpa-stat-range') as HTMLElement;
  const statFailed = result.querySelector('#gpa-stat-failed') as HTMLElement;
  const tableSummary = result.querySelector('#gpa-table-summary') as HTMLElement;
  const courseBody = result.querySelector('#gpa-course-body') as HTMLElement;
  const totalCreditsCell = result.querySelector('#gpa-total-credits') as HTMLElement;
  const totalQualityCell = result.querySelector('#gpa-total-quality') as HTMLElement;
  const stepsList = result.querySelector('#gpa-steps') as HTMLOListElement;
  const targetLabel = result.querySelector('#gpa-target-label') as HTMLElement;
  const futureLabel = result.querySelector('#gpa-future-label') as HTMLElement;
  const planBox = result.querySelector('#gpa-plan-box') as HTMLElement;
  const planMessage = result.querySelector('#gpa-plan-message') as HTMLElement;
  const planRequired = result.querySelector('#gpa-plan-required') as HTMLElement;
  const planMax = result.querySelector('#gpa-plan-max') as HTMLElement;
  const planLetter = result.querySelector('#gpa-plan-letter') as HTMLElement;
  const copyBtn = result.querySelector('#gpa-copy-btn') as HTMLButtonElement;
  const copyText = result.querySelector('#gpa-copy-text') as HTMLElement;

  const MAX_ROWS = 40;

  function collectRows(): GpaRow[] {
    return Array.from(rowsContainer.querySelectorAll<HTMLElement>('[data-gpa-row]')).map((el) => ({
      el,
      name: el.querySelector('[data-g="name"]') as HTMLInputElement,
      grade: el.querySelector('[data-g="grade"]') as HTMLSelectElement,
      credits: el.querySelector('[data-g="credits"]') as HTMLInputElement
    }));
  }

  function readCourses(): GpaCourseInput[] {
    return collectRows().map((r, i) => ({
      id: r.el.querySelector<HTMLInputElement>('[data-g="name"]')?.id ?? `row-${i}`,
      name: r.name.value,
      grade: r.grade.value,
      credits: r.credits.value.trim() === '' ? NaN : Number(r.credits.value)
    }));
  }

  function rebuildGradeOptions(selected?: string): void {
    const scale = getGpaScale(scaleSel.value);
    const grades = Object.keys(scale.grades);
    const rows = collectRows();
    rows.forEach((row) => {
      const current = selected ?? row.grade.value;
      row.grade.replaceChildren(
        ...grades.map((g) => {
          const opt = document.createElement('option');
          opt.value = g;
          opt.textContent = g;
          if (g === current) opt.selected = true;
          return opt;
        })
      );
      if (!row.grade.value) row.grade.value = grades[0] ?? '';
    });
  }

  function validateRow(row: GpaRow): boolean {
    const input = row.credits;
    let msg = '';
    if (input.value.trim() === '') msg = 'Credits are required.';
    else if (!input.checkValidity()) {
      if (input.validity.badInput) msg = 'Enter a valid number for credits.';
      else if (input.validity.rangeUnderflow) msg = `Credits must be at least ${input.min}.`;
      else if (input.validity.rangeOverflow) msg = `Credits must be no more than ${input.max}.`;
      else msg = 'Enter a valid credit value.';
    }
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    input.style.borderColor = msg ? '#d97706' : 'var(--c4u-border,#d1d5db)';
    return !msg;
  }

  function letterColor(letter: string): { bg: string; color: string } {
    if (letter === 'F') return { bg: 'rgba(254,226,226,0.9)', color: '#b91c1c' };
    if (letter.startsWith('A')) return { bg: 'rgba(220,252,231,0.9)', color: '#047857' };
    if (letter.startsWith('B')) return { bg: 'rgba(224,242,254,0.9)', color: '#0369a1' };
    if (letter.startsWith('C')) return { bg: 'rgba(254,249,195,0.9)', color: '#a16207' };
    return { bg: 'rgba(255,237,213,0.9)', color: '#c2410c' };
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
    const id = `gpa-row-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    node.querySelectorAll<HTMLInputElement | HTMLSelectElement>('input, select').forEach((inp) => {
      const g = (inp as HTMLElement).dataset.g;
      if (g) inp.id = `${id}-${g}`;
    });
    rowsContainer.appendChild(node);
    wireRow(node);
    rebuildGradeOptions();
    update();
    node.querySelector<HTMLInputElement>('[data-g="name"]')?.focus();
  }

  function wireRow(el: HTMLElement): void {
    el.querySelectorAll<HTMLInputElement | HTMLSelectElement>('input, select').forEach((inp) => {
      inp.addEventListener('input', update);
      inp.addEventListener('change', update);
    });
    const removeBtn = el.querySelector<HTMLButtonElement>('[data-g="remove"]');
    removeBtn?.addEventListener('click', () => {
      const rows = collectRows();
      if (rows.length <= 1) {
        rows[0].name.value = '';
        rows[0].credits.value = '';
      } else {
        el.remove();
      }
      update();
    });
  }

  function renderSteps(rows: GpaRow[]): void {
    const items: string[] = [];
    const touched = rows.filter((r) => r.name.value.trim() !== '' || r.credits.value.trim() !== '');
    if (touched.length === 0) {
      items.push('Enter at least one course with a grade and non-zero credits to see the full step-by-step solution.');
      stepsList.replaceChildren(...items.map((t) => {
        const li = document.createElement('li');
        li.textContent = t;
        return li;
      }));
      return;
    }

    const courses = readCourses();
    const gpaRes = computeGpa(courses, scaleSel.value);
    const valid = gpaRes.courses.filter((c) => c.valid);

    items.push(`Grading scale: ${gpaRes.scaleLabel} (maximum ${fmt(gpaRes.scaleMax)}).`);
    items.push(`You entered ${rows.length} course row(s); ${valid.length} have a recognised grade and non-zero credits.`);

    if (valid.length === 0) {
      items.push('No course has both a valid grade and non-zero credits yet, so no GPA can be computed.');
      stepsList.replaceChildren(...items.map((t) => {
        const li = document.createElement('li');
        li.textContent = t;
        return li;
      }));
      return;
    }

    items.push('Formula: GPA = Σ(Grade Points × Credits) ÷ Σ Credits.');

    valid.forEach((c) => {
      items.push(`${c.name || 'Course'}: ${c.grade} = ${fmt(c.gradePoints)} points × ${fmt(c.credits)} credits = ${fmt(c.qualityPoints)} quality points.`);
    });

    const addend = valid.map((c) => fmt(c.qualityPoints)).join(' + ');
    items.push(`Add the quality points: ${addend} = ${fmt(gpaRes.qualityPoints)}.`);

    const creditSum = valid.map((c) => fmt(c.credits)).join(' + ');
    items.push(`Add the credits: ${creditSum} = ${fmt(gpaRes.totalCredits)}.`);

    items.push(`Divide quality points by total credits: ${fmt(gpaRes.qualityPoints)} ÷ ${fmt(gpaRes.totalCredits)} = ${fmt(gpaRes.gpa)} GPA.`);

    items.push(`Percentage equivalent (GPA ÷ ${fmt(gpaRes.scaleMax)} × 100): ${fmt(gpaRes.gpa)} ÷ ${fmt(gpaRes.scaleMax)} × 100 = ${fmt(gpaRes.percentageEquivalent)}%.`);

    if (gpaRes.failedCredits > 0) {
      items.push(`Note: ${fmt(gpaRes.failedCredits)} credit(s) were earned with a failing grade (0 points) — included in the GPA denominator.`);
    }

    const skipped = rows.length - valid.length;
    if (skipped > 0) {
      items.push(`${skipped} row(s) were skipped because the grade was not on the selected scale or the credits were zero.`);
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
    const scale = getGpaScale(scaleSel.value);

    // Validate rows
    let rowsValid = true;
    rows.forEach((row) => {
      if (!validateRow(row)) rowsValid = false;
    });

    // Summary hint
    const enteredCredits = rows.reduce((s, r) => (Number.isFinite(Number(r.credits.value)) ? s + Number(r.credits.value) : s), 0);
    summaryHint.textContent = `Total credits entered: ${fmt(enteredCredits)}`;

    if (!rowsValid) {
      errorBox.textContent = 'Fix the highlighted credit values (0–60) to see a valid calculation.';
      errorBox.classList.remove('hidden');
    } else {
      errorBox.classList.add('hidden');
      errorBox.textContent = '';
    }

    const courses = readCourses();
    const rawTarget = Number(targetInput.value);
    const target = Number.isFinite(rawTarget) ? Math.min(scale.max, Math.max(0, rawTarget)) : 0;
    const rawFuture = Number(futureInput.value);
    const future = Number.isFinite(rawFuture) ? Math.max(0, rawFuture) : 0;

    const gpaRes = computeGpa(courses, scaleSel.value, targetInput.value.trim() === '' ? undefined : target, future);

    // Primary
    if (rowsValid && gpaRes.valid) {
      primaryOut.innerHTML = `${fmt(gpaRes.gpa)}<span id="gpa-scale-max" class="text-lg sm:text-xl font-semibold" style="color:var(--c4u-text-muted,#616161)"> / ${fmt(gpaRes.scaleMax)}</span>`;
      percentBadge.textContent = `${fmt(gpaRes.percentageEquivalent)}% equivalent`;
      percentBadge.style.background = letterColor(letterFromGpa(gpaRes.gpa, gpaRes.scaleMax)).bg;
      percentBadge.style.color = letterColor(letterFromGpa(gpaRes.gpa, gpaRes.scaleMax)).color;
    } else {
      primaryOut.textContent = '—';
      const span = document.createElement('span');
      span.id = 'gpa-scale-max';
      span.className = 'text-lg sm:text-xl font-semibold';
      span.style.color = 'var(--c4u-text-muted,#616161)';
      span.textContent = ` / ${fmt(scale.max)}`;
      primaryOut.appendChild(span);
      percentBadge.textContent = rowsValid ? 'Enter valid courses' : 'Check your inputs';
      percentBadge.style.background = 'var(--c4u-step-bg,#eff6fc)';
      percentBadge.style.color = 'var(--c4u-text-muted,#616161)';
    }

    // Stats
    statCredits.textContent = fmt(gpaRes.totalCredits);
    statQuality.textContent = fmt(gpaRes.qualityPoints);
    statRange.textContent = `${gpaRes.highestGrade} / ${gpaRes.lowestGrade}`;
    statFailed.textContent = fmt(gpaRes.failedCredits);

    // Table body — rebuild from engine output so points always agree.
    const tableRows = gpaRes.courses;
    courseBody.replaceChildren(
      ...tableRows.map((c) => {
        const tr = document.createElement('tr');
        tr.className = 'border-t';
        tr.style.borderColor = 'var(--c4u-border-muted,#f1f5f9)';
        const cells = [
          { text: c.name || '—', cls: 'py-2 px-3 font-sans font-semibold' },
          { text: c.valid ? c.grade : '—', cls: 'py-2 px-3' },
          { text: c.valid ? fmt(c.credits) : '—', cls: 'py-2 px-3 text-right' },
          { text: c.valid ? fmt(c.gradePoints) : '—', cls: 'py-2 px-3 text-right' },
          { text: c.valid ? fmt(c.qualityPoints) : '—', cls: 'py-2 px-3 text-right font-bold text-[#0078d4] dark:text-[#58a6ff]' }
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
    const gradedCount = gpaRes.courses.filter((c) => c.valid).length;
    tableSummary.textContent = `${gradedCount} graded`;
    totalCreditsCell.textContent = fmt(gpaRes.totalCredits);
    totalQualityCell.textContent = fmt(gpaRes.qualityPoints);

    // Steps
    renderSteps(rows);

    // Target planning
    targetLabel.textContent = targetInput.value.trim() === '' ? '—' : fmt(target);
    futureLabel.textContent = fmt(future);
    if (gpaRes.target) {
      const t = gpaRes.target;
      planMessage.textContent = t.message;
      const good = t.achievable || t.alreadyReached;
      planBox.style.borderColor = good ? 'var(--c4u-info-ex-border,rgba(191,219,254,0.70))' : 'rgba(217,119,6,0.55)';
      planBox.style.backgroundColor = good ? 'var(--c4u-info-ex-bg,rgba(239,246,255,0.40))' : 'rgba(255,251,235,0.7)';
      planRequired.textContent = t.requiredAvgPoints > 0 ? fmt(t.requiredAvgPoints) : '—';
      planMax.textContent = fmt(t.maxAchievable);
      planLetter.textContent = t.requiredLetter ?? '—';
    } else {
      planMessage.textContent = 'Enter a target GPA to see what you need on remaining work.';
      planRequired.textContent = '—';
      planMax.textContent = '—';
      planLetter.textContent = '—';
    }
  }

  function letterFromGpa(gpa: number, max: number): string {
    const ratio = max > 0 ? gpa / max : 0;
    if (ratio >= 0.9) return 'A';
    if (ratio >= 0.8) return 'B';
    if (ratio >= 0.7) return 'C';
    if (ratio >= 0.6) return 'D';
    return 'F';
  }

  // Wire events
  collectRows().forEach((row) => wireRow(row.el));
  addBtn?.addEventListener('click', addRow);
  scaleSel?.addEventListener('change', () => {
    rebuildGradeOptions();
    update();
  });
  targetInput?.addEventListener('input', update);
  futureInput?.addEventListener('input', update);

  copyBtn?.addEventListener('click', async () => {
    const gpa = primaryOut.textContent ?? '';
    const pct = percentBadge.textContent ?? '';
    try {
      await navigator.clipboard.writeText(`GPA: ${gpa} (${pct}) — Calculated with Calci4U`);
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