/**
 * Age & Date Calculation Utilities
 */

export interface AgeCalculationResult {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalWeeks: number;
  totalHours: number;
  daysUntilNextBirthday: number;
}

export function calculateAge(birthDateStr: string, targetDateStr?: string): AgeCalculationResult {
  const birth = new Date(birthDateStr);
  const target = targetDateStr ? new Date(targetDateStr) : new Date();

  if (isNaN(birth.getTime()) || isNaN(target.getTime()) || birth > target) {
    return {
      years: 0,
      months: 0,
      days: 0,
      totalDays: 0,
      totalWeeks: 0,
      totalHours: 0,
      daysUntilNextBirthday: 0
    };
  }

  let years = target.getFullYear() - birth.getFullYear();
  let months = target.getMonth() - birth.getMonth();
  let days = target.getDate() - birth.getDate();

  if (days < 0) {
    months--;
    const prevMonthLastDay = new Date(target.getFullYear(), target.getMonth(), 0).getDate();
    days += prevMonthLastDay;
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  const diffMs = target.getTime() - birth.getTime();
  const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const totalWeeks = Math.floor(totalDays / 7);
  const totalHours = totalDays * 24;

  // Next birthday calculation
  let nextBday = new Date(target.getFullYear(), birth.getMonth(), birth.getDate());
  if (nextBday < target) {
    nextBday = new Date(target.getFullYear() + 1, birth.getMonth(), birth.getDate());
  }
  const daysUntilNextBirthday = Math.ceil((nextBday.getTime() - target.getTime()) / (1000 * 60 * 60 * 24));

  return {
    years,
    months,
    days,
    totalDays,
    totalWeeks,
    totalHours,
    daysUntilNextBirthday
  };
}

/**
 * Days between two arbitrary dates
 */
export function calculateDaysBetweenDates(startDateStr: string, endDateStr: string): {
  totalDays: number;
  weeksAndDays: string;
} {
  const start = new Date(startDateStr);
  const end = new Date(endDateStr);
  const diffMs = Math.abs(end.getTime() - start.getTime());
  const totalDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
  const weeks = Math.floor(totalDays / 7);
  const remDays = totalDays % 7;

  return {
    totalDays,
    weeksAndDays: `${weeks} weeks and ${remDays} days`
  };
}

/**
 * Working (business) days between two dates excluding Saturday & Sunday
 */
export function calculateWorkingDays(startDateStr: string, endDateStr: string): {
  workingDays: number;
  weekendDays: number;
  totalDays: number;
} {
  let start = new Date(startDateStr);
  let end = new Date(endDateStr);
  if (start > end) {
    const temp = start;
    start = end;
    end = temp;
  }

  let workingDays = 0;
  let weekendDays = 0;
  const cur = new Date(start);

  while (cur <= end) {
    const dayOfWeek = cur.getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      weekendDays++;
    } else {
      workingDays++;
    }
    cur.setDate(cur.getDate() + 1);
  }

  return {
    workingDays,
    weekendDays,
    totalDays: workingDays + weekendDays
  };
}

/**
 * Age difference between two dates of birth (calendar-aware: years, months, days)
 */
export interface AgeDifferenceResult {
  olderPerson: 'A' | 'B';
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalWeeks: number;
}

export function calculateAgeDifference(dob1: string, dob2: string): AgeDifferenceResult | null {
  const d1 = new Date(dob1);
  const d2 = new Date(dob2);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (isNaN(d1.getTime()) || isNaN(d2.getTime())) return null;
  if (d1 > today || d2 > today) return null;

  const older = d1 < d2 ? d1 : d2;
  const younger = d1 < d2 ? d2 : d1;
  const olderPerson: 'A' | 'B' = d1 < d2 ? 'A' : 'B';

  let years = younger.getFullYear() - older.getFullYear();
  let months = younger.getMonth() - older.getMonth();
  let days = younger.getDate() - older.getDate();

  if (days < 0) {
    months--;
    days += new Date(younger.getFullYear(), younger.getMonth(), 0).getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }

  const totalDays = Math.round(Math.abs(d2.getTime() - d1.getTime()) / 86400000);

  return {
    olderPerson,
    years,
    months,
    days,
    totalDays,
    totalWeeks: Math.floor(totalDays / 7)
  };
}

// ============================================================================
// Work experience: multiple periods with overlap de-duplication
// ============================================================================

export interface ExperiencePeriod {
  start: string;
  end: string;
}

export interface ExperienceSpan {
  start: string;
  end: string;
  days: number;
}

export interface ExperienceResult {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalWeeks: number;
  mergedCount: number;
  spans: ExperienceSpan[];
}

function startOfToday(todayStr?: string): Date {
  const d = todayStr ? new Date(todayStr) : new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

function formatIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function diffCalendar(start: Date, end: Date): { years: number; months: number; days: number } {
  if (end < start) return { years: 0, months: 0, days: 0 };
  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();

  if (days < 0) {
    months--;
    days += new Date(end.getFullYear(), end.getMonth(), 0).getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }
  return { years: Math.max(0, years), months: Math.max(0, months), days: Math.max(0, days) };
}

/**
 * Total work experience across one or more employment periods.
 * Overlapping and duplicate periods are merged so no day is counted twice.
 */
export function calculateExperience(
  periods: ExperiencePeriod[],
  todayStr?: string
): ExperienceResult {
  const today = startOfToday(todayStr);
  const intervals: { start: Date; end: Date }[] = [];

  for (const period of periods) {
    const start = new Date(period.start);
    let end = period.end ? new Date(period.end) : today;
    if (isNaN(start.getTime()) || isNaN(end.getTime())) continue;
    start.setHours(0, 0, 0, 0);
    end.setHours(0, 0, 0, 0);
    if (start > today) continue;
    if (end > today) end = today;
    if (end < start) continue;
    intervals.push({ start, end });
  }

  intervals.sort((a, b) => a.start.getTime() - b.start.getTime());

  const merged: { start: Date; end: Date }[] = [];
  for (const interval of intervals) {
    const last = merged[merged.length - 1];
    // Merge overlapping periods and periods that are directly adjacent (no gap).
    if (last && interval.start.getTime() <= last.end.getTime() + 86400000) {
      if (interval.end > last.end) last.end = interval.end;
    } else {
      merged.push({ start: interval.start, end: interval.end });
    }
  }

  const spans: ExperienceSpan[] = merged.map((interval) => ({
    start: formatIsoDate(interval.start),
    end: formatIsoDate(interval.end),
    days: Math.round((interval.end.getTime() - interval.start.getTime()) / 86400000)
  }));

  const totalDays = spans.reduce((sum, span) => sum + span.days, 0);

  let years = 0;
  let months = 0;
  let days = 0;
  for (const interval of merged) {
    const diff = diffCalendar(interval.start, interval.end);
    years += diff.years;
    months += diff.months;
    days += diff.days;
  }
  // Normalise leftover days into months (30-day months) and months into years.
  months += Math.floor(days / 30);
  days = days % 30;
  years += Math.floor(months / 12);
  months = months % 12;

  return {
    years,
    months,
    days,
    totalDays,
    totalWeeks: Math.floor(totalDays / 7),
    mergedCount: merged.length,
    spans
  };
}

// ============================================================================
// Birthday Calculator (day of week born, age details, next birthday)
// ============================================================================

export interface BirthdayResult {
  birthDate: string;
  dayOfWeekBorn: string;
  ageYears: number;
  ageMonths: number;
  ageDays: number;
  totalDaysLived: number;
  totalWeeksLived: number;
  nextBirthday: string;
  daysUntilNextBirthday: number;
  nextBirthdayDayOfWeek: string;
}

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function calculateBirthdayInfo(birthDateStr: string): BirthdayResult {
  const birth = new Date(birthDateStr);
  birth.setHours(0, 0, 0, 0);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dayOfWeekBorn = DAY_NAMES[birth.getDay()];

  let ageYears = 0, ageMonths = 0, ageDays = 0;
  let totalDaysLived = 0;
  let totalWeeksLived = 0;
  let nextBirthday = new Date(birth);
  let daysUntilNextBirthday = 0;
  let nextBirthdayDayOfWeek = '';

  if (!isNaN(birth.getTime()) && birth <= today) {
    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();
    if (days < 0) {
      months--;
      days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }
    ageYears = Math.max(0, years);
    ageMonths = Math.max(0, months);
    ageDays = Math.max(0, days);
    totalDaysLived = Math.floor((today.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));
    totalWeeksLived = Math.floor(totalDaysLived / 7);

    const currentYearBday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
    nextBirthday = currentYearBday < today || currentYearBday.getTime() === today.getTime()
      ? new Date(today.getFullYear() + 1, birth.getMonth(), birth.getDate())
      : currentYearBday;
    daysUntilNextBirthday = Math.ceil((nextBirthday.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    nextBirthdayDayOfWeek = DAY_NAMES[nextBirthday.getDay()];
  }

  return {
    birthDate: birth.toISOString().slice(0, 10),
    dayOfWeekBorn,
    ageYears,
    ageMonths,
    ageDays,
    totalDaysLived,
    totalWeeksLived,
    nextBirthday: nextBirthday.toISOString().slice(0, 10),
    daysUntilNextBirthday,
    nextBirthdayDayOfWeek
  };
}

// ============================================================================
// Date Add / Subtract Calculator
// ============================================================================

export interface DateAddSubtractResult {
  baseDate: string;
  operation: 'add' | 'subtract';
  years: number;
  months: number;
  days: number;
  resultDate: string;
  resultDayOfWeek: string;
}

export function calculateDateAddSubtract(
  baseDateStr: string,
  operation: 'add' | 'subtract',
  years: number,
  months: number,
  days: number
): DateAddSubtractResult {
  const base = new Date(baseDateStr);
  base.setHours(0, 0, 0, 0);
  const sign = operation === 'add' ? 1 : -1;
  const y = Math.max(0, Math.round(years)) * sign;
  const m = Math.max(0, Math.round(months)) * sign;
  const d = Math.max(0, Math.round(days)) * sign;

  const result = new Date(base.getFullYear() + y, base.getMonth() + m, base.getDate() + d);

  return {
    baseDate: base.toISOString().slice(0, 10),
    operation,
    years: Math.abs(y),
    months: Math.abs(m),
    days: Math.abs(d),
    resultDate: result.toISOString().slice(0, 10),
    resultDayOfWeek: DAY_NAMES[result.getDay()]
  };
}

