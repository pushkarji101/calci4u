// Client-side logic for the Fraction Calculator.
// Supports an unlimited number of fraction terms, mixed numbers (whole to the
// left of the fraction), operator precedence (× ÷ before + −), and exact
// rational arithmetic with step-by-step working.

function gcd(a: number, b: number): number {
  a = Math.abs(Math.round(a));
  b = Math.abs(Math.round(b));
  while (b) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a || 1;
}

function lcm(a: number, b: number): number {
  return Math.abs(a * b) / gcd(a, b);
}

interface Frac { n: number; d: number; }

function norm(f: Frac): Frac {
  if (f.d < 0) { f.n = -f.n; f.d = -f.d; }
  const g = gcd(f.n, f.d);
  return { n: f.n / g, d: f.d / g };
}

function improper(whole: number, num: number, den: number): Frac {
  const sign = whole < 0 || num < 0 ? -1 : 1;
  const n = Math.abs(whole) * den + Math.abs(num);
  return norm({ n: sign * n, d: den });
}

function mul(f1: Frac, f2: Frac): Frac { return norm({ n: f1.n * f2.n, d: f1.d * f2.d }); }
function div(f1: Frac, f2: Frac): Frac { return norm({ n: f1.n * f2.d, d: f1.d * f2.n }); }

function fracLabel(f: Frac): string {
  return `${f.n}/${f.d}`;
}

function termLabel(whole: number, num: number, den: number): string {
  const w = whole !== 0 ? `${whole} ` : '';
  const n = Math.abs(num);
  const d = Math.abs(den);
  const sign = num < 0 || den < 0 ? '-' : '';
  return `${w}${sign}${n}/${d}`;
}

// Read terms from the DOM
function readTerms(): { terms: Array<{ whole: number; num: number; den: number; valid: boolean }>; ops: string[]; valid: boolean } {
  const termsContainer = document.querySelector<HTMLElement>('[data-terms]')!;
  const termEls = Array.from(termsContainer.querySelectorAll<HTMLElement>('[data-term]')).sort((a, b) => {
    const ia = Number(a.getAttribute('data-term-index'));
    const ib = Number(b.getAttribute('data-term-index'));
    return ia - ib;
  });

  const terms: Array<{ whole: number; num: number; den: number; valid: boolean }> = [];
  const ops: string[] = [];
  let allValid = true;

  termEls.forEach((el, i) => {
    const wholeEl = el.querySelector<HTMLInputElement>('[data-part="whole"]');
    const numEl = el.querySelector<HTMLInputElement>('[data-part="num"]');
    const denEl = el.querySelector<HTMLInputElement>('[data-part="den"]');
    const opEl = el.querySelector<HTMLSelectElement>('[data-part="operator"]');

    const whole = wholeEl ? Number(wholeEl.value) || 0 : 0;
    const num = numEl ? Number(numEl.value) || 0 : 0;
    const den = denEl ? Number(denEl.value) || 1 : 1;
    const valid = den !== 0;
    if (!valid) allValid = false;
    terms.push({ whole, num, den, valid });

    // Only read operator if this is not the last term (no trailing operator)
    if (opEl && i < termEls.length - 1) {
      ops.push(opEl.value);
    }
  });

  return { terms, ops, valid: allValid };
}

// Calculate the result from terms and operators
function calculateResult(terms: Array<{ whole: number; num: number; den: number; valid: boolean }>, ops: string[]): { primaryResult: string; mixedResult: string; decimalResult: string; percentResult: string; steps: string[]; valid: boolean } {
  if (!terms || terms.length === 0) {
    return { primaryResult: '—', mixedResult: '—', decimalResult: '—', percentResult: '—', steps: ['No fractions entered.'], valid: false };
  }

  // Check for zero denominators
  for (const t of terms) {
    if (t.den === 0) {
      return { primaryResult: '—', mixedResult: '—', decimalResult: '—', percentResult: '—', steps: ['Denominator cannot be zero.'], valid: false };
    }
  }

  const steps: string[] = [];

  // Original expression
  const exprParts: string[] = [];
  terms.forEach((t, i) => {
    exprParts.push(termLabel(t.whole, t.num, t.den));
    if (ops[i]) exprParts.push(` ${ops[i]} `);
  });
  steps.push(`Original expression: ${exprParts.join('')}`);

  // Convert to improper fractions
  const fracs = terms.map((t, i) => improper(t.whole, t.num, t.den));
  const hasMixed = terms.some((t) => t.whole !== 0);
  if (hasMixed) {
    const conv = terms.map((t, i) => `${termLabel(t.whole, t.num, t.den)} = ${fracLabel(fracs[i])}`).join('; ');
    steps.push(`Convert to improper fractions: ${conv}.`);
  }

  // Build working list: perform × and ÷ first (higher precedence, left to right)
  let values: Frac[] = [...fracs];
  let operators: string[] = [...ops];

  while (operators.length > 0) {
    // Find first × or ÷
    const mulDivIdx = operators.findIndex((op) => op === '×' || op === '÷');
    if (mulDivIdx === -1) break;

    const op = operators[mulDivIdx];
    const f1 = values[mulDivIdx];
    const f2 = values[mulDivIdx + 1];

    let result: Frac;
    let stepLine: string;

    if (op === '×') {
      if (f2.n === 0) {
        return { primaryResult: '0', mixedResult: '0', decimalResult: '0', percentResult: '0%', steps: [...steps, 'Multiplication by zero results in zero.'], valid: true };
      }
      result = mul(f1, f2);
      stepLine = `Multiply: ${fracLabel(f1)} × ${fracLabel(f2)} = ${fracLabel(result)}.`;
    } else {
      // ÷
      if (f2.n === 0) {
        return { primaryResult: 'Undefined', mixedResult: '—', decimalResult: '—', percentResult: '—', steps: [...steps, 'Division by zero is undefined.'], valid: false };
      }
      result = div(f1, f2);
      stepLine = `Divide by multiplying by the reciprocal: ${fracLabel(f1)} ÷ ${fracLabel(f2)} = ${fracLabel(f1)} × ${f2.d}/${f2.n} = ${f1.n * f2.d}/${f1.d * f2.n} → ${fracLabel(result)}.`;
    }

    steps.push(stepLine);

    // Replace f1 and f2 with result, remove the operator
    values.splice(mulDivIdx, 2, result);
    operators.splice(mulDivIdx, 1);
  }

  // Second pass: + and − (left to right)
  while (operators.length > 0) {
    const op = operators[0];
    const f1 = values[0];
    const f2 = values[1];

    let result: Frac = f1;
    let stepLine: string = '';

    if (op === '+' || op === '−') {
      const l = lcm(f1.d, f2.d);
      const aEq = f1.n * (l / f1.d);
      const bEq = f2.n * (l / f2.d);
      if (l !== f1.d || l !== f2.d) {
        steps.push(`Common denominator: LCM(${f1.d}, ${f2.d}) = ${l}. Convert: ${fracLabel(f1)} = ${aEq}/${l} and ${fracLabel(f2)} = ${bEq}/${l}.`);
      }

      if (op === '+') {
        result = norm({ n: aEq + bEq, d: l });
        stepLine = `Add the numerators: ${aEq} + ${bEq} = ${aEq + bEq}. Result before simplifying: ${aEq + bEq}/${l}.`;
      } else {
        result = norm({ n: aEq - bEq, d: l });
        stepLine = `Subtract the numerators: ${aEq} − ${bEq} = ${aEq - bEq}. Result before simplifying: ${aEq - bEq}/${l}.`;
      }

      steps.push(stepLine);
    }

    values.splice(0, 2, result);
    operators.splice(0, 1);
  }

  const final = values[0];

  // Final answer - convert to mixed number format
  const dd2 = Math.abs(final.d);
  const sign2 = final.n < 0 ? -1 : 1;
  const nn2 = Math.abs(final.n);
  const whole2 = Math.floor(nn2 / dd2);
  const rem2 = nn2 % dd2;
  const mixedResult = whole2 > 0 && rem2 > 0 ? `${sign2 * whole2} ${rem2}/${dd2}` : whole2 > 0 ? `${sign2 * whole2}` : `${final.n}/${final.d}`;

  const normed = norm({ n: final.n, d: final.d });
  const fracResult = `${normed.n}/${normed.d}`;
  const decVal = normed.n / normed.d;
  const decFixed4 = decVal.toFixed(4);
  let decResult = decFixed4.replace(/(\.\d*?[1-9])0+$/, '$1').replace(/\.0+$/, '');
  if (Math.abs(decVal - Number(decFixed4)) > 1e-9) decResult += '…';
  decResult = decResult || '0';
  const pctVal = (normed.n / normed.d) * 100;
  const pctFixed2 = pctVal.toFixed(2);
  let pctResult = pctFixed2.replace(/(\.\d*?[1-9])0+$/, '$1').replace(/\.0+$/, '');
  if (Math.abs(pctVal - Number(pctFixed2)) > 1e-9) pctResult += '…';
  pctResult = `${pctResult}%`;

  steps.push(`Final result: ${fracResult} = ${mixedResult} ≈ ${decResult} (${pctResult}).`);

  return { primaryResult: fracResult, mixedResult, decimalResult: decResult, percentResult: pctResult, steps, valid: true };
}

// Render a single term HTML string
function buildTermHtml(index: number, whole: string, num: string, den: string, op: string, removable: boolean): string {
  return `
  <div data-term data-term-index="${index}" class="c4u-fraction-term flex items-center gap-3 sm:gap-4 min-w-[150px]">
    ${removable ? `<button type="button" data-action="remove-term" class="c4u-fc-btn-remove" aria-label="Remove this term" title="Remove" style="width:26px;height:26px;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--c4u-border,#d1d5db);background:var(--c4u-bg-card,#ffffff);color:var(--c4u-text,#0e1726);font-weight:700;border-radius:6px;cursor:pointer;flex-shrink:0">×</button>` : ''}
    <input type="number" data-part="whole" value="${whole}" step="1" min="-1000000" max="1000000" class="c4u-fc-whole w-16 h-10 text-center border rounded-[8px]" style="background-color:var(--c4u-input-bg,rgba(249,250,251,0.70));border-color:var(--c4u-border,#d1d5db);color:var(--c4u-text,#0e1726);font-weight:700" aria-label="Whole number" />
    <div class="c4u-frac-stack relative flex flex-col items-center">
      <input type="number" data-part="num" value="${num}" step="1" min="-1000000" max="1000000" class="c4u-fc-input w-16 h-10 text-center border-b-0 rounded-t-[8px] pb-1" style="background-color:var(--c4u-input-bg,rgba(249,250,251,0.70));border-color:var(--c4u-border,#d1d5db);color:var(--c4u-text,#0e1726);font-weight:700;border-bottom:none" aria-label="Numerator" />
      <div class="c4u-frac-bar w-16 mx-0" style="border-top:2px solid var(--c4u-text-muted,#616161);"></div>
      <input type="number" data-part="den" value="${den}" step="1" min="-1000000" max="1000000" class="c4u-fc-input w-16 h-10 text-center border-t-0 rounded-b-[8px] pt-1" style="background-color:var(--c4u-input-bg,rgba(249,250,251,0.70));border-color:var(--c4u-border,#d1d5db);color:var(--c4u-text,#0e1726);font-weight:700" aria-label="Denominator" />
    </div>
    <select data-part="operator" class="w-16 h-10 text-center border rounded-[8x] cursor-pointer font-bold" style="background-color:var(--c4u-input-bg,rgba(249,250,251,0.70));border-color:var(--c4u-border,#d1d5db);color:var(--c4u-text,#0e1726)">
      <option value="+" ${op === '+' ? 'selected' : ''}>+</option>
      <option value="−" ${op === '−' ? 'selected' : ''}>−</option>
      <option value="×" ${op === '×' ? 'selected' : ''}>×</option>
      <option value="÷" ${op === '÷' ? 'selected' : ''}>÷</option>
    </select>
  </div>
  `;
}

// Initialize the fraction calculator
export function initFractionCalculator(container: HTMLElement): void {
  const termsContainer = container.querySelector<HTMLElement>('[data-terms]') as HTMLElement;
  const addBtn = container.querySelector<HTMLElement>('[data-action="add-fraction"]') as HTMLButtonElement;
  const resetBtn = document.getElementById('reset-calc') as HTMLButtonElement;
  const errorEl = document.getElementById('calc-error') as HTMLElement;
  const primaryOut = document.getElementById('primary-output') as HTMLElement;
  const mixedOut = document.getElementById('mixed-output') as HTMLElement;
  const decimalOut = document.getElementById('decimal-output') as HTMLElement;
  const percentOut = document.getElementById('percent-output') as HTMLElement;
  const stepsOut = document.getElementById('steps-output') as HTMLElement;
  const copyBtn = document.getElementById('copy-result') as HTMLButtonElement;
  const shareBtn = document.getElementById('share-result') as HTMLButtonElement;

  if (!termsContainer || !addBtn || !errorEl || !primaryOut || !mixedOut || !decimalOut || !percentOut || !stepsOut || !copyBtn || !shareBtn || !resetBtn) return;

  // Mode state: 'normal' or 'mixed'
  let mode: 'normal' | 'mixed' = 'normal';
  let termIdCounter = 2;

  // Initialize with two terms and no trailing operator
  function initTerms(): void {
    termsContainer.innerHTML = ''
      + buildTermHtml(0, '0', '1', '2', '+', true)
      + buildTermHtml(1, '0', '1', '3', '', true); // No operator on last term
    termIdCounter = 2;
    setupListeners();
    calculateAndUpdate();
  }

  // Switch between normal and mixed mode
  function setMode(newMode: 'normal' | 'mixed'): void {
    mode = newMode;

    // Update whole inputs based on mode
    const wholeInputs = termsContainer.querySelectorAll<HTMLInputElement>('[data-part="whole"]');
    wholeInputs.forEach((input) => {
      if (mode === 'mixed') {
        input.style.display = 'inline';
        input.setAttribute('aria-label', 'Whole number');
      } else {
        input.style.display = 'none';
        input.value = '0';
        input.setAttribute('aria-label', 'Numerator');
      }
    });

    // Re-run calculation to update results
    calculateAndUpdate();
  }

  function calculateAndUpdate(): void {
    const { terms, ops, valid } = readTerms();

    if (!valid) {
      primaryOut!.textContent = '—';
      mixedOut!.textContent = '—';
      decimalOut!.textContent = '—';
      percentOut!.textContent = '—';
      stepsOut!.textContent = 'Denominator cannot be zero.';
      errorEl!.hidden = false;
      return;
    }

    const result = calculateResult(terms, ops);

    primaryOut!.textContent = result.primaryResult;
    mixedOut!.textContent = result.mixedResult;
    decimalOut!.textContent = result.decimalResult;
    percentOut!.textContent = result.percentResult;
    stepsOut!.innerHTML = result.steps.map((s, i) => `<div class="step" style="margin-bottom:6px;font-size:13px;line-height:1.5;color:var(--c4u-text,#0e1726)"><span class="text-xs font-bold" style="color:#0078d4;margin-right:6px">${i + 1}</span>${s}</div>`).join('');
    errorEl!.hidden = !result.valid;
  }

  function addTerm(): void {
    const index = termIdCounter++;
    termsContainer.insertAdjacentHTML('beforeend', buildTermHtml(index, '0', '1', '2', '+', true));
    setupListeners();
    calculateAndUpdate();
  }

  function removeTerm(el: HTMLElement): void {
    const termEls = termsContainer.querySelectorAll<HTMLElement>('[data-term]');
    if (termEls.length <= 2) return; // Keep at least 2 terms
    el.remove();
    // Re-index remaining terms
    const remaining = termsContainer.querySelectorAll<HTMLElement>('[data-term]');
    remaining.forEach((t, i) => {
      t.setAttribute('data-term-index', String(i));
    });
    // Remove operator from new last term (no trailing operator)
    const newLast = remaining[remaining.length - 1];
    const opSelect = newLast.querySelector<HTMLSelectElement>('[data-part="operator"]');
    if (opSelect) {
      opSelect.selectedIndex = 0; // Reset to first option (+)
    }
    calculateAndUpdate();
  }

  function setupListeners(): void {
    // Input listeners on all current inputs
    const inputs = termsContainer.querySelectorAll<HTMLInputElement | HTMLSelectElement>('input, select');
    inputs.forEach((el) => {
      el.addEventListener('input', calculateAndUpdate);
      el.addEventListener('change', calculateAndUpdate);
    });

    // Remove button listeners
    termsContainer.querySelectorAll<HTMLElement>('[data-action="remove-term"]').forEach((btn) => {
      // Only attach once
      if ((btn as any)._fcListened) return;
      (btn as any)._fcListened = true;
      btn.addEventListener('click', () => {
        const termEl = btn.closest<HTMLElement>('[data-term]');
        if (termEl) removeTerm(termEl);
      });
    });

    // Add button
    if (!(addBtn as any)._fcListened) {
      (addBtn as any)._fcListened = true;
      addBtn.addEventListener('click', addTerm);
    }

    // Reset
    if (!(resetBtn as any)._fcListened) {
      (resetBtn as any)._fcListened = true;
      resetBtn.addEventListener('click', () => {
        initTerms();
      });
    }
  }

  // Mode selection handlers
  const modeTabs = container?.querySelectorAll<HTMLElement>('.mode-tab') || [];

  if (modeTabs.length > 0) {
    modeTabs.forEach((tab: HTMLElement) => {
      tab.addEventListener('click', () => {
        const newMode = tab.dataset.mode as 'normal' | 'mixed';

        // Update visual state - remove active from all, add to clicked
        modeTabs.forEach((t) => {
          t.style.backgroundColor = 'var(--c4u-bg-muted,#f1f5f9)';
          t.style.color = 'var(--c4u-text,#0e1726)';
          t.style.borderColor = 'var(--c4u-border,#d1d5db)';
          t.setAttribute('aria-pressed', 'false');
        });
        tab.style.backgroundColor = 'var(--c4u-bg-card,#ffffff)';
        tab.style.color = '#ffffff';
        tab.style.borderColor = 'var(--c4u-border,#d1d5db)';
        tab.setAttribute('aria-pressed', 'true');

        // Switch mode and update inputs
        setMode(newMode);
      });
    });
  }

  // Initialize
  initTerms();

  copyBtn.addEventListener('click', async () => {
    const terms = termsContainer.querySelectorAll<HTMLElement>('[data-term]');
    const expression = Array.from(terms).map((t) => {
      const whole = t.querySelector<HTMLInputElement>('[data-part="whole"]')?.value || '0';
      const num = t.querySelector<HTMLInputElement>('[data-part="num"]')?.value || '0';
      const den = t.querySelector<HTMLInputElement>('[data-part="den"]')?.value || '1';
      const op = t.querySelector<HTMLSelectElement>('[data-part="operator"]')?.value || '+';
      return `${whole} ${num}/${den} ${op}`;
    }).join(' ');
    try {
      await navigator.clipboard.writeText(`Result: ${primaryOut.textContent} (${mixedOut.textContent}) ≈ ${decimalOut.textContent} = ${percentOut.textContent}\nExpression: ${expression}\nCalculated with Calci4U`);
      const orig = copyBtn.textContent;
      copyBtn.textContent = 'Copied!';
      setTimeout(() => { copyBtn.textContent = orig; }, 2000);
    } catch {
      copyBtn.textContent = 'Copy failed';
      setTimeout(() => { copyBtn.textContent = 'Copy Result'; }, 2000);
    }
  });

  shareBtn.addEventListener('click', async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Fraction Calculator', text: `${primaryOut.textContent} = ${mixedOut.textContent} (${decimalOut.textContent})` });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        const orig = shareBtn.textContent;
        shareBtn.textContent = 'Link Copied!';
        setTimeout(() => { shareBtn.textContent = orig; }, 2000);
      }
    } catch {}
  });
}