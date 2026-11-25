// Client-side logic for the Fraction Calculator.
// Supports two input modes chosen by the user: Normal Fraction (num/den) and
// Mixed Fraction (whole num/den). All arithmetic is exact rational arithmetic.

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

export function add(f1: Frac, f2: Frac): Frac { return norm({ n: f1.n * f2.d + f2.n * f1.d, d: f1.d * f2.d }); }
export function sub(f1: Frac, f2: Frac): Frac { return norm({ n: f1.n * f2.d - f2.n * f1.d, d: f1.d * f2.d }); }
export function mul(f1: Frac, f2: Frac): Frac { return norm({ n: f1.n * f2.n, d: f1.d * f2.d }); }
export function div(f1: Frac, f2: Frac): Frac { return norm({ n: f1.n * f2.d, d: f1.d * f2.n }); }

function mixedStr(n: number, d: number): string {
  const dd = Math.abs(d);
  const sign = n < 0 ? -1 : 1;
  const nn = Math.abs(n);
  const whole = Math.floor(nn / dd);
  const rem = nn % dd;
  if (whole > 0 && rem > 0) return `${sign * whole} ${rem}/${dd}`;
  if (whole > 0) return `${sign * whole}`;
  return `${n}/${dd}`;
}

function fracStr(n: number, d: number): string {
  const r = norm({ n, d });
  return `${r.n}/${r.d}`;
}

function decStr(n: number, d: number): string {
  const val = n / d;
  const fixed4 = val.toFixed(4);
  let s = fixed4.replace(/(\.\d*?[1-9])0+$/, '$1').replace(/\.0+$/, '');
  if (Math.abs(val - Number(fixed4)) > 1e-9) s += '…';
  return s || '0';
}

function pctStr(n: number, d: number): string {
  const val = (n / d) * 100;
  const fixed2 = val.toFixed(2);
  let s = fixed2.replace(/(\.\d*?[1-9])0+$/, '$1').replace(/\.0+$/, '');
  if (Math.abs(val - Number(fixed2)) > 1e-9) s += '…';
  return `${s}%`;
}

export function initFractionCalculator(_container: HTMLElement): void {
  const modeNormal = document.getElementById('mode-normal') as HTMLButtonElement;
  const modeMixed = document.getElementById('mode-mixed') as HTMLButtonElement;
  const panelNormal = document.getElementById('panel-normal') as HTMLElement;
  const panelMixed = document.getElementById('panel-mixed') as HTMLElement;

  const f1Whole = document.getElementById('f1-whole') as HTMLInputElement;
  const f1Num = document.getElementById('f1-num') as HTMLInputElement;
  const f1Den = document.getElementById('f1-den') as HTMLInputElement;
  const f2Whole = document.getElementById('f2-whole') as HTMLInputElement;
  const f2Num = document.getElementById('f2-num') as HTMLInputElement;
  const f2Den = document.getElementById('f2-den') as HTMLInputElement;
  const operation = document.getElementById('operation') as HTMLSelectElement;

  const primaryOut = document.getElementById('primary-output') as HTMLElement;
  const mixedOut = document.getElementById('mixed-output') as HTMLElement;
  const decimalOut = document.getElementById('decimal-output') as HTMLElement;
  const percentOut = document.getElementById('percent-output') as HTMLElement;
  const stepsOut = document.getElementById('steps-output') as HTMLElement;

  const copyBtn = document.getElementById('copy-result') as HTMLButtonElement;
  const shareBtn = document.getElementById('share-result') as HTMLButtonElement;
  const printBtn = document.getElementById('print-result') as HTMLButtonElement;
  const resetBtn = document.getElementById('reset-calc') as HTMLButtonElement;
  const errorEl = document.getElementById('calc-error') as HTMLElement;

  const numInputs = [f1Whole, f1Num, f1Den, f2Whole, f2Num, f2Den];
  const allInputs = [...numInputs, operation];

  function setMode(mode: 'normal' | 'mixed'): void {
    const isMixed = mode === 'mixed';
    modeNormal.setAttribute('aria-selected', String(!isMixed));
    modeMixed.setAttribute('aria-selected', String(isMixed));
    modeNormal.style.backgroundColor = isMixed ? 'var(--c4u-bg-muted,#f1f5f9)' : '#0078d4';
    modeNormal.style.color = isMixed ? 'var(--c4u-text,#0e1726)' : '#ffffff';
    modeMixed.style.backgroundColor = isMixed ? '#0078d4' : 'var(--c4u-bg-muted,#f1f5f9)';
    modeMixed.style.color = isMixed ? '#ffffff' : 'var(--c4u-text,#0e1726)';
    f1Whole.hidden = !isMixed;
    f2Whole.hidden = !isMixed;
    panelNormal.hidden = isMixed;
    panelMixed.hidden = !isMixed;
    calc();
  }

  function readTerm(wholeEl: HTMLInputElement, numEl: HTMLInputElement, denEl: HTMLInputElement): { whole: number; num: number; den: number; valid: boolean } {
    const whole = Number(wholeEl.value) || 0;
    const num = Number(numEl.value) || 0;
    const den = Number(denEl.value) || 1;
    return { whole, num, den, valid: den !== 0 };
  }

  function calc(): void {
    errorEl.hidden = true;
    const t1 = readTerm(f1Whole, f1Num, f1Den);
    const t2 = readTerm(f2Whole, f2Num, f2Den);

    if (!t1.valid || !t2.valid) {
      primaryOut.textContent = '—';
      mixedOut.textContent = '—';
      decimalOut.textContent = '—';
      percentOut.textContent = '—';
      stepsOut.textContent = 'Denominator cannot be zero.';
      errorEl.hidden = false;
      return;
    }

    const f1 = improper(t1.whole, t1.num, t1.den);
    const f2 = improper(t2.whole, t2.num, t2.den);
    const mode = modeMixed.getAttribute('aria-selected') === 'true' ? 'mixed' : 'normal';
    const steps: string[] = [];

    if (mode === 'mixed') {
      steps.push(`Convert to improper fractions: ${t1.whole} ${t1.num}/${t1.den} = ${f1.n}/${f1.d};  ${t2.whole} ${t2.num}/${t2.den} = ${f2.n}/${f2.d}.`);
    }

    const opLabel = operation.value;
    let result: Frac;
    let stepLine: string;

    if (opLabel === '+') {
      const l = lcm(f1.d, f2.d);
      const aEq = f1.n * (l / f1.d);
      const bEq = f2.n * (l / f2.d);
      if (l !== f1.d || l !== f2.d) {
        steps.push(`Common denominator: LCM(${f1.d}, ${f2.d}) = ${l}. Convert: ${f1.n}/${f1.d} = ${aEq}/${l} and ${f2.n}/${f2.d} = ${bEq}/${l}.`);
      }
      result = norm({ n: aEq + bEq, d: l });
      stepLine = `Add the numerators: ${aEq} + ${bEq} = ${aEq + bEq}. Result before simplifying: ${aEq + bEq}/${l}.`;
    } else if (opLabel === '−') {
      const l = lcm(f1.d, f2.d);
      const aEq = f1.n * (l / f1.d);
      const bEq = f2.n * (l / f2.d);
      if (l !== f1.d || l !== f2.d) {
        steps.push(`Common denominator: LCM(${f1.d}, ${f2.d}) = ${l}. Convert: ${f1.n}/${f1.d} = ${aEq}/${l} and ${f2.n}/${f2.d} = ${bEq}/${l}.`);
      }
      result = norm({ n: aEq - bEq, d: l });
      stepLine = `Subtract the numerators: ${aEq} − ${bEq} = ${aEq - bEq}. Result before simplifying: ${aEq - bEq}/${l}.`;
    } else if (opLabel === '×') {
      result = mul(f1, f2);
      stepLine = `Multiply numerators and denominators: ${f1.n} × ${f2.n} = ${f1.n * f2.n}, ${f1.d} × ${f2.d} = ${f1.d * f2.d}. Result before simplifying: ${f1.n * f2.n}/${f1.d * f2.d}.`;
    } else {
      if (f2.n === 0) {
        primaryOut.textContent = 'Undefined';
        mixedOut.textContent = '—';
        decimalOut.textContent = '—';
        percentOut.textContent = '—';
        stepsOut.textContent = 'Division by zero is undefined.';
        errorEl.hidden = false;
        return;
      }
      result = div(f1, f2);
      stepLine = `Divide by multiplying by the reciprocal: ${f1.n}/${f1.d} × ${f2.d}/${f2.n} = ${f1.n * f2.d}/${f1.d * f2.n}.`;
    }

    const rawNum = opLabel === '+' ? (f1.n * (lcm(f1.d, f2.d) / f1.d) + f2.n * (lcm(f1.d, f2.d) / f2.d)) : opLabel === '−' ? (f1.n * (lcm(f1.d, f2.d) / f1.d) - f2.n * (lcm(f1.d, f2.d) / f2.d)) : opLabel === '×' ? (f1.n * f2.n) : (f1.n * f2.d);
    const rawDen = opLabel === '+' || opLabel === '−' ? lcm(f1.d, f2.d) : opLabel === '×' ? (f1.d * f2.d) : (f1.d * f2.n);
    const g2 = gcd(rawNum, rawDen);
    if (g2 > 1) steps.push(`Simplify by GCD(${rawNum}, ${rawDen}) = ${g2}: ${rawNum}/${rawDen} = ${result.n}/${result.d}.`);

    steps.push(stepLine);
    steps.push(`Final result: ${result.n}/${result.d} = ${mixedStr(result.n, result.d)} ≈ ${decStr(result.n, result.d)} (${pctStr(result.n, result.d)}).`);

    primaryOut.textContent = fracStr(result.n, result.d);
    mixedOut.textContent = mixedStr(result.n, result.d);
    decimalOut.textContent = decStr(result.n, result.d);
    percentOut.textContent = pctStr(result.n, result.d);
    stepsOut.innerHTML = steps.map((s, i) => `<div class="step" style="margin-bottom:6px;font-size:13px;line-height:1.5;color:var(--c4u-text,#0e1726)"><span class="text-xs font-bold" style="color:#0078d4;margin-right:6px">${i + 1}</span>${s}</div>`).join('');
  }

  function activate(mode: 'normal' | 'mixed'): void { setMode(mode); }
  modeNormal.addEventListener('click', () => activate('normal'));
  modeMixed.addEventListener('click', () => activate('mixed'));

  allInputs.forEach((el) => el.addEventListener('input', calc));
  allInputs.forEach((el) => el.addEventListener('change', calc));

  copyBtn.addEventListener('click', async () => {
    const text = `Result: ${primaryOut.textContent} (${mixedOut.textContent}) ≈ ${decimalOut.textContent} = ${percentOut.textContent}\nExpression: ${f1Num.value}/${f1Den.value} ${operation.value} ${f2Num.value}/${f2Den.value}\nCalculated with Calci4U`;
    try {
      await navigator.clipboard.writeText(text);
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

  printBtn.addEventListener('click', () => { window.print(); });

  resetBtn.addEventListener('click', () => {
    f1Whole.value = '1'; f1Num.value = '1'; f1Den.value = '2';
    f2Whole.value = '1'; f2Num.value = '1'; f2Den.value = '3';
    operation.value = '+';
    calc();
  });

  setMode('normal');
  calc();
}
