// Client-side logic for the dual-mode Hours Calculator (Basic Hours + Hours & Pay).

const CURRENCY_SYMBOLS: Record<string, string> = {
  INR: '₹', USD: '$', GBP: '£', EUR: '€', CAD: '$', AUD: '$'
};

function toMinutes(t: string): number {
  if (!t) return 0;
  const [h, m] = t.split(':').map(Number);
  return (isNaN(h) ? 0 : h) * 60 + (isNaN(m) ? 0 : m);
}

function calcGrossMinutes(start: string, end: string): number {
  const s = toMinutes(start);
  let e = toMinutes(end);
  if (e <= s) e += 24 * 60; // overnight shift rolls to the next day
  return Math.max(0, e - s);
}

function fmtHM(mins: number): string {
  const m = Math.max(0, Math.round(mins));
  const h = Math.floor(m / 60);
  const mm = m % 60;
  return `${h} hour${h !== 1 ? 's' : ''} ${mm} minute${mm !== 1 ? 's' : ''}`;
}

function fmtDecimal(mins: number): string {
  return (mins / 60).toFixed(2);
}

function money(n: number, cur: string): string {
  try {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: cur, maximumFractionDigits: 2 }).format(n);
  } catch {
    return `${CURRENCY_SYMBOLS[cur] || cur}${Number(n).toFixed(2)}`;
  }
}

export function initHoursCalculator(_container: HTMLElement): void {
  // ---------- BASIC MODE ----------
  const bStart = document.getElementById('b-start') as HTMLInputElement;
  const bEnd = document.getElementById('b-end') as HTMLInputElement;
  const bBreak = document.getElementById('b-break') as HTMLInputElement;
  const bReset = document.getElementById('b-reset') as HTMLButtonElement;
  const bBody = document.getElementById('b-result-body') as HTMLElement;

  function basicCalc() {
    const gross = calcGrossMinutes(bStart.value, bEnd.value);
    const brk = Math.max(0, Number(bBreak.value) || 0);
    if (brk > gross) {
      bBody.innerHTML = '<p style="color:#d97706">Break cannot be longer than the shift.</p>';
      return;
    }
    const net = gross - brk;
    bBody.innerHTML = `
      <div class="space-y-3">
        <div class="p-5 sm:p-6 rounded-[12px] border text-center transition-colors" style="background:linear-gradient(135deg,var(--c4u-info-box,rgba(239,246,255,0.70)),var(--c4u-bg-card,#fff));border-color:var(--c4u-info-border,rgba(191,219,254,0.70))">
          <span class="text-[10px] font-bold uppercase tracking-wider block mb-1" style="color:var(--c4u-text-muted,#616161)">Total Working Time</span>
          <span class="text-4xl sm:text-5xl font-extrabold text-[#0078d4] block font-mono tracking-tight">${fmtHM(net)}</span>
          <span class="text-xs mt-1 block" style="color:var(--c4u-text-muted,#616161)">${bStart.value} to ${bEnd.value} • ${brk} minute${brk !== 1 ? 's' : ''} break</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
          <div class="p-3 rounded-[8px] border flex items-center gap-2" style="background-color:var(--c4u-bg-muted,#f1f5f9);border-color:var(--c4u-border-muted,#f1f5f9)">
            <span class="text-[10px] font-bold uppercase tracking-wider" style="color:var(--c4u-text-muted,#616161)">Hours &amp; Minutes</span>
            <span class="text-sm font-bold font-mono" style="color:var(--c4u-text,#0e1726)">${Math.floor(net / 60)}h ${net % 60}m</span>
          </div>
          <div class="p-3 rounded-[8px] border flex items-center gap-2" style="background-color:var(--c4u-bg-muted,#f1f5f9);border-color:var(--c4u-border-muted,#f1f5f9)">
            <span class="text-[10px] font-bold uppercase tracking-wider" style="color:var(--c4u-text-muted,#616161)">Decimal Hours</span>
            <span class="text-sm font-bold font-mono" style="color:var(--c4u-text,#0e1726)">${fmtDecimal(net)}</span>
          </div>
          <div class="p-3 rounded-[8px] border flex items-center gap-2" style="background-color:var(--c4u-bg-muted,#f1f5f9);border-color:var(--c4u-border-muted,#f1f5f9)">
            <span class="text-[10px] font-bold uppercase tracking-wider" style="color:var(--c4u-text-muted,#616161)">Total Break Time</span>
            <span class="text-sm font-bold font-mono" style="color:var(--c4u-text,#0e1726)">${brk} minutes</span>
          </div>
        </div>
      </div>
    `;
  }

  [bStart, bEnd, bBreak].forEach(el => el.addEventListener('input', basicCalc));
  bReset.addEventListener('click', () => { bStart.value = '09:00'; bEnd.value = '17:00'; bBreak.value = '30'; basicCalc(); });
  basicCalc();

  // ---------- PAY MODE ----------
  const pStart = document.getElementById('p-start') as HTMLInputElement;
  const pEnd = document.getElementById('p-end') as HTMLInputElement;
  const pBreak = document.getElementById('p-break') as HTMLInputElement;
  const pBreakType = document.getElementById('p-breaktype') as HTMLSelectElement;
  const pRate = document.getElementById('p-rate') as HTMLInputElement;
  const pCurrency = document.getElementById('p-currency') as HTMLSelectElement;
  const pOtThreshold = document.getElementById('p-ot-threshold') as HTMLInputElement;
  const pOtMult = document.getElementById('p-ot-mult') as HTMLSelectElement;
  const pOtCustom = document.getElementById('p-ot-custom') as HTMLInputElement;
  const pReset = document.getElementById('p-reset') as HTMLButtonElement;
  const pBody = document.getElementById('p-result-body') as HTMLElement;

  function getOtMultiplier(): number {
    if (pOtMult.value === 'custom') return Number(pOtCustom.value) || 1.5;
    return Number(pOtMult.value) || 1.5;
  }

  pOtMult.addEventListener('change', () => {
    pOtCustom.classList.toggle('hidden', pOtMult.value !== 'custom');
    payCalc();
  });

  function payCalc() {
    const gross = calcGrossMinutes(pStart.value, pEnd.value);
    const brk = Math.max(0, Number(pBreak.value) || 0);
    if (brk > gross) {
      pBody.innerHTML = '<p style="color:#d97706">Break cannot be longer than the shift.</p>';
      return;
    }
    const isPaidBreak = pBreakType.value === 'paid';
    const unpaidBreak = isPaidBreak ? 0 : brk;
    const paidBreak = isPaidBreak ? brk : 0;
    const paidHoursMin = gross - unpaidBreak;
    const paidHours = paidHoursMin / 60;

    const rate = Number(pRate.value);
    const hasRate = !isNaN(rate) && rate >= 0;
    const cur = pCurrency.value;

    const threshold = Number(pOtThreshold.value) || 8;
    const mult = getOtMultiplier();

    let regularHours = paidHours;
    let overtimeHours = 0;
    if (paidHours > threshold) {
      regularHours = threshold;
      overtimeHours = paidHours - threshold;
    }

    const regularEarnings = hasRate ? regularHours * rate : 0;
    const overtimeEarnings = hasRate ? overtimeHours * rate * mult : 0;
    const totalEarnings = regularEarnings + overtimeEarnings;

    const overtimeRows = overtimeHours > 0 ? `
      <div class="p-3 rounded-[8px] border flex items-center gap-2" style="background-color:var(--c4u-bg-muted,#f1f5f9);border-color:var(--c4u-border-muted,#f1f5f9)">
        <span class="text-[10px] font-bold uppercase tracking-wider" style="color:var(--c4u-text-muted,#616161)">Overtime Hours</span>
        <span class="text-sm font-bold font-mono" style="color:var(--c4u-text,#0e1726)">${overtimeHours.toFixed(2)} h</span>
      </div>
      <div class="p-3 rounded-[8px] border flex items-center gap-2" style="background-color:var(--c4u-bg-muted,#f1f5f9);border-color:var(--c4u-border-muted,#f1f5f9)">
        <span class="text-[10px] font-bold uppercase tracking-wider" style="color:var(--c4u-text-muted,#616161)">Overtime Earnings</span>
        <span class="text-sm font-bold font-mono" style="color:var(--c4u-text,#0e1726)">${hasRate ? money(overtimeEarnings, cur) : '—'}</span>
      </div>
    ` : '';

    pBody.innerHTML = `
      <div class="space-y-3">
        <div class="p-5 sm:p-6 rounded-[12px] border text-center transition-colors" style="background:linear-gradient(135deg,var(--c4u-info-box,rgba(239,246,255,0.70)),var(--c4u-bg-card,#fff));border-color:var(--c4u-info-border,rgba(191,219,254,0.70))">
          <span class="text-[10px] font-bold uppercase tracking-wider block mb-1" style="color:var(--c4u-text-muted,#616161)">Total Estimated Earnings</span>
          <span class="text-4xl sm:text-5xl font-extrabold text-[#0078d4] block font-mono tracking-tight">${hasRate ? money(totalEarnings, cur) : '—'}</span>
          <span class="text-xs mt-1 block" style="color:var(--c4u-text-muted,#616161)">${fmtHM(paidHoursMin)} paid hours × ${money(rate, cur)}/hr${overtimeHours > 0 ? ` • ${overtimeHours.toFixed(2)}h overtime at ${mult}x` : ''}</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
          <div class="p-3 rounded-[8px] border flex items-center gap-2" style="background-color:var(--c4u-bg-muted,#f1f5f9);border-color:var(--c4u-border-muted,#f1f5f9)">
            <span class="text-[10px] font-bold uppercase tracking-wider" style="color:var(--c4u-text-muted,#616161)">Total Time at Work</span>
            <span class="text-sm font-bold font-mono" style="color:var(--c4u-text,#0e1726)">${fmtHM(gross)}</span>
          </div>
          <div class="p-3 rounded-[8px] border flex items-center gap-2" style="background-color:var(--c4u-bg-muted,#f1f5f9);border-color:var(--c4u-border-muted,#f1f5f9)">
            <span class="text-[10px] font-bold uppercase tracking-wider" style="color:var(--c4u-text-muted,#616161)">Paid Working Hours</span>
            <span class="text-sm font-bold font-mono" style="color:var(--c4u-text,#0e1726)">${fmtHM(paidHoursMin)}</span>
          </div>
          <div class="p-3 rounded-[8px] border flex items-center gap-2" style="background-color:var(--c4u-bg-muted,#f1f5f9);border-color:var(--c4u-border-muted,#f1f5f9)">
            <span class="text-[10px] font-bold uppercase tracking-wider" style="color:var(--c4u-text-muted,#616161)">Unpaid Break</span>
            <span class="text-sm font-bold font-mono" style="color:var(--c4u-text,#0e1726)">${unpaidBreak} minutes</span>
          </div>
          <div class="p-3 rounded-[8px] border flex items-center gap-2" style="background-color:var(--c4u-bg-muted,#f1f5f9);border-color:var(--c4u-border-muted,#f1f5f9)">
            <span class="text-[10px] font-bold uppercase tracking-wider" style="color:var(--c4u-text-muted,#616161)">Paid Break</span>
            <span class="text-sm font-bold font-mono" style="color:var(--c4u-text,#0e1726)">${paidBreak} minutes</span>
          </div>
          ${hasRate ? `
          <div class="p-3 rounded-[8px] border flex items-center gap-2" style="background-color:var(--c4u-bg-muted,#f1f5f9);border-color:var(--c4u-border-muted,#f1f5f9)">
            <span class="text-[10px] font-bold uppercase tracking-wider" style="color:var(--c4u-text-muted,#616161)">Regular Earnings</span>
            <span class="text-sm font-bold font-mono" style="color:var(--c4u-text,#0e1726)">${money(regularEarnings, cur)}</span>
          </div>
          ` : ''}
          ${overtimeRows}
        </div>
        <p class="text-[10px] sm:text-[11px] mt-2" style="color:var(--c4u-text-faint,#9ca3af)">Results are estimates only. Not an official payroll determination.</p>
      </div>
    `;
  }

  [pStart, pEnd, pBreak, pBreakType, pRate, pCurrency, pOtThreshold, pOtMult, pOtCustom].forEach(el => el.addEventListener('input', payCalc));
  [pStart, pEnd, pBreak, pBreakType, pRate, pCurrency, pOtThreshold, pOtMult, pOtCustom].forEach(el => el.addEventListener('change', payCalc));
  pReset.addEventListener('click', () => {
    pStart.value = '09:00'; pEnd.value = '17:00'; pBreak.value = '30'; pBreakType.value = 'paid';
    pRate.value = '200'; pCurrency.value = 'INR'; pOtThreshold.value = '8'; pOtMult.value = '1.5'; pOtCustom.value = '1.5'; pOtCustom.classList.add('hidden');
    payCalc();
  });
  payCalc();

  // ---------- TABS ----------
  const tabBasic = document.getElementById('tab-basic') as HTMLButtonElement;
  const tabPay = document.getElementById('tab-pay') as HTMLButtonElement;
  const panelBasic = document.getElementById('panel-basic') as HTMLElement;
  const panelPay = document.getElementById('panel-pay') as HTMLElement;
  const resultBasic = document.getElementById('b-result') as HTMLElement;
  const resultPay = document.getElementById('p-result') as HTMLElement;

  function activate(mode: 'basic' | 'pay') {
    if (mode === 'basic') {
      tabBasic.style.backgroundColor = '#0078d4'; tabBasic.style.color = '#ffffff';
      tabPay.style.backgroundColor = 'var(--c4u-bg-muted,#f1f5f9)'; tabPay.style.color = 'var(--c4u-text,#0e1726)';
      tabBasic.setAttribute('aria-selected', 'true'); tabPay.setAttribute('aria-selected', 'false');
      panelBasic.hidden = false; panelPay.hidden = true;
      resultBasic.hidden = false; resultPay.hidden = true;
    } else {
      tabPay.style.backgroundColor = '#0078d4'; tabPay.style.color = '#ffffff';
      tabBasic.style.backgroundColor = 'var(--c4u-bg-muted,#f1f5f9)'; tabBasic.style.color = 'var(--c4u-text,#0e1726)';
      tabPay.setAttribute('aria-selected', 'true'); tabBasic.setAttribute('aria-selected', 'false');
      panelPay.hidden = false; panelBasic.hidden = true;
      resultPay.hidden = false; resultBasic.hidden = true;
    }
  }
  tabBasic.addEventListener('click', () => activate('basic'));
  tabPay.addEventListener('click', () => activate('pay'));
}
