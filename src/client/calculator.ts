import { executeCalculator } from '../utils/calculations';
import { classifyBmi, BMI_SCALE_MIN, BMI_SCALE_MAX } from '../utils/bmi';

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

  function calculate(): void {
    const formData = new FormData(form);
    const values: Record<string, any> = {};
    formData.forEach((val, key) => {
      values[key] = val;
    });

    const res = executeCalculator(slug, values);

    outputElem.textContent = res.primaryResult;
    labelElem.textContent = res.primaryLabel;

    breakdownList.innerHTML = res.breakdown
      .map(
        (b) => `
        <div class="flex justify-between items-center py-1.5 border-b border-b-0 last:border-b-0 text-xs" style="border-color:var(--c4u-border-muted,#f1f5f9)">
          <span class="text-xs" style="color:var(--c4u-text-muted,#616161)">${b.label}:</span>
          <span class="font-bold ${b.highlight ? 'text-[#0078d4] text-sm' : 'text-[#0e1726]'} font-mono" style="color:${b.highlight ? '#0078d4' : 'var(--c4u-text-dark,#0e1726)'}">${b.value}</span>
        </div>
      `
      )
      .join('');

    stepsList.innerHTML =
      res.steps.length > 0 ? res.steps.map((s) => `<li>${s}</li>`).join('') : '<li>Enter your values to see the step-by-step formula execution.</li>';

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

  form.addEventListener('input', calculate);
  form.addEventListener('change', calculate);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    calculate();
  });

  resetBtn?.addEventListener('click', () => {
    form.reset();
    setTimeout(calculate, 20);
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

  calculate();
}
