/**
 * Education & Academic Calculation Utilities
 */

export interface CourseGrade {
  gradePoint: number;
  credits: number;
}

export function calculateGPA(courses: CourseGrade[]): {
  gpa: number;
  totalCredits: number;
  qualityPoints: number;
} {
  let totalCredits = 0;
  let qualityPoints = 0;

  for (const course of courses) {
    if (course.credits > 0 && course.gradePoint >= 0) {
      totalCredits += course.credits;
      qualityPoints += course.gradePoint * course.credits;
    }
  }

  const gpa = totalCredits > 0 ? Number((qualityPoints / totalCredits).toFixed(2)) : 0;
  return { gpa, totalCredits, qualityPoints: Number(qualityPoints.toFixed(2)) };
}

/**
 * Standard Indian/US CGPA to Percentage Conversion
 * Standard CBSE/AICTE formula: Percentage = CGPA * 9.5
 */
export function calculateCGPAToPercentage(cgpa: number, scale: 10 | 4 = 10): {
  percentage: number;
  classification: string;
} {
  let percentage = 0;
  if (scale === 10) {
    percentage = Number((cgpa * 9.5).toFixed(2));
  } else {
    percentage = Number(((cgpa / 4) * 100).toFixed(2));
  }

  let classification = 'First Class with Distinction';
  if (percentage >= 75) classification = 'First Class with Distinction';
  else if (percentage >= 60) classification = 'First Class';
  else if (percentage >= 50) classification = 'Second Class';
  else if (percentage >= 40) classification = 'Pass Class';
  else classification = 'Needs Improvement';

  return { percentage: Math.min(100, Math.max(0, percentage)), classification };
}

/**
 * Marks to Percentage & Letter Grade
 */
export function calculateMarksPercentage(marksScored: number, totalMarks: number): {
  percentage: number;
  letterGrade: string;
  fraction: string;
} {
  if (totalMarks <= 0) return { percentage: 0, letterGrade: 'F', fraction: '0 / 0' };

  const percentage = Number(((marksScored / totalMarks) * 100).toFixed(2));
  // Standard US letter-grade cutoffs, shared with the Grade Calculator so both
  // tools always agree (A 90–100, B 80–89, C 70–79, D 60–69, F below 60).
  const letterGrade = letterGradeForScore(percentage, false);

  return {
    percentage,
    letterGrade,
    fraction: `${marksScored} / ${totalMarks}`
  };
}

/**
 * Exam Score Needed for Desired Grade
 * Target = (Current Grade * (100 - Final Weight) + Final Exam * Final Weight) / 100
 */
export function calculateTargetExamScore(
  currentGradePct: number,
  targetGradePct: number,
  finalExamWeightPct: number
): {
  requiredFinalScorePct: number;
  isAchievable: boolean;
} {
  if (finalExamWeightPct <= 0) return { requiredFinalScorePct: 0, isAchievable: false };

  const currentPortion = currentGradePct * (1 - finalExamWeightPct / 100);
  const needed = (targetGradePct - currentPortion) / (finalExamWeightPct / 100);
  const required = Number(needed.toFixed(1));

  return {
    requiredFinalScorePct: required,
    isAchievable: required <= 100
  };
}

/**
 * Grade-to-point mappings for configurable GPA scales
 */
export const GPA_GRADE_SCALES: Record<string, Record<string, number>> = {
  'scale-4.0': { A: 4, B: 3, C: 2, D: 1, F: 0 },
  'scale-4.0-pm': { A: 4, 'A-': 3.7, 'B+': 3.3, B: 3, 'B-': 2.7, 'C+': 2.3, C: 2, 'C-': 1.7, 'D+': 1.3, D: 1, F: 0 },
  'scale-10.0': { 'A+': 10, A: 9, 'B+': 8, B: 7, 'C+': 6, C: 5, 'D+': 4, D: 3, F: 0 },
  'scale-5.0': { A: 5, B: 4, C: 3, D: 2, F: 0 }
};

// ============================================================================
// GPA / CGPA Engine
// ============================================================================

export interface GpaScale {
  id: string;
  label: string;
  max: number;
  grades: Record<string, number>;
}

export const GPA_SCALES: GpaScale[] = [
  { id: 'scale-4.0', label: '4.0 Scale (Standard)', max: 4, grades: GPA_GRADE_SCALES['scale-4.0'] },
  { id: 'scale-4.0-pm', label: '4.0 Scale with +/-', max: 4, grades: GPA_GRADE_SCALES['scale-4.0-pm'] },
  { id: 'scale-10.0', label: '10.0 Scale', max: 10, grades: GPA_GRADE_SCALES['scale-10.0'] },
  { id: 'scale-5.0', label: '5.0 Scale', max: 5, grades: GPA_GRADE_SCALES['scale-5.0'] }
];

/** Resolve a scale by id, falling back to the standard 4.0 scale. */
export function getGpaScale(scaleId: string): GpaScale {
  return GPA_SCALES.find((s) => s.id === scaleId) ?? GPA_SCALES[0];
}

/** All accepted grade tokens across every known scale, sorted longest-first. */
const GRADE_TOKENS: string[] = Array.from(
  new Set(GPA_SCALES.flatMap((s) => Object.keys(s.grades)))
).sort((a, b) => b.length - a.length);

export interface GpaCourseInput {
  id: string;
  name: string;
  grade: string;
  credits: number;
}

export interface GpaCourse extends GpaCourseInput {
  gradePoints: number;
  qualityPoints: number;
  valid: boolean;
}

export interface GpaTargetPlan {
  valid: boolean;
  complete: boolean;
  /** Highest GPA still reachable if every remaining credit earns the top grade. */
  maxAchievable: number;
  /** GPA if every remaining credit earns the lowest passing grade (0). */
  minAchievable: number;
  /** Average grade point per remaining credit needed to hit the target. */
  requiredAvgPoints: number;
  /** Lowest letter grade (on the active scale) that still reaches the target, or null. */
  requiredLetter: string | null;
  achievable: boolean;
  alreadyReached: boolean;
  message: string;
}

export interface GpaResult {
  valid: boolean;
  scaleId: string;
  scaleLabel: string;
  scaleMax: number;
  courses: GpaCourse[];
  totalCredits: number;
  qualityPoints: number;
  gpa: number;
  percentageEquivalent: number;
  failedCredits: number;
  highestGrade: string;
  lowestGrade: string;
  averagePoints: number;
  target?: GpaTargetPlan;
}

/** Map a raw token (e.g. "a+", " B ") to its canonical form on a scale, or null. */
function canonicalGrade(raw: string, scale: GpaScale): string | null {
  const t = String(raw ?? '').trim().toUpperCase();
  if (!t) return null;
  if (t in scale.grades) return t;
  // Case-insensitive lookup fallback for keys that carry mixed case (none today,
  // but keeps this robust if a scale later defines "A+" style keys).
  for (const key of Object.keys(scale.grades)) {
    if (key.toUpperCase() === t) return key;
  }
  return null;
}

/**
 * Core credit-weighted GPA engine. Accepts course rows with a letter grade and
 * credit count, validates each row, computes the weighted GPA, a percentage
 * equivalent, and optional target-GPA planning.
 */
export function computeGpa(
  courses: GpaCourseInput[],
  scaleId: string,
  targetGpa?: number,
  futureCredits = 0
): GpaResult {
  const scale = getGpaScale(scaleId);

  const graded: GpaCourse[] = courses.map((c) => {
    const canon = canonicalGrade(c.grade, scale);
    const credits = Number.isFinite(c.credits) ? Math.max(0, c.credits) : 0;
    if (canon === null || credits <= 0) {
      return {
        ...c,
        name: c.name?.trim() || 'Course',
        grade: String(c.grade ?? '').trim().toUpperCase(),
        credits,
        gradePoints: 0,
        qualityPoints: 0,
        valid: false
      };
    }
    const gradePoints = scale.grades[canon];
    return {
      ...c,
      name: c.name?.trim() || 'Course',
      grade: canon,
      credits,
      gradePoints,
      qualityPoints: Number((gradePoints * credits).toFixed(4)),
      valid: true
    };
  });

  const validCourses = graded.filter((c) => c.valid);
  const totalCredits = Number(validCourses.reduce((s, c) => s + c.credits, 0).toFixed(4));
  const qualityPoints = Number(validCourses.reduce((s, c) => s + c.qualityPoints, 0).toFixed(4));
  const gpa = totalCredits > 0 ? Number((qualityPoints / totalCredits).toFixed(2)) : 0;
  const percentageEquivalent = totalCredits > 0
    ? Number(Math.min(100, Math.max(0, (gpa / scale.max) * 100)).toFixed(2))
    : 0;

  const failedCredits = Number(
    validCourses.filter((c) => c.gradePoints === 0).reduce((s, c) => s + c.credits, 0).toFixed(4)
  );

  const highestGrade = validCourses.length
    ? validCourses.reduce((a, b) => (b.gradePoints > a.gradePoints ? b : a)).grade
    : '—';
  const lowestGrade = validCourses.length
    ? validCourses.reduce((a, b) => (b.gradePoints < a.gradePoints ? b : a)).grade
    : '—';

  const target = computeGpaTarget(
    gpa,
    totalCredits,
    scale,
    targetGpa,
    futureCredits
  );

  return {
    valid: totalCredits > 0,
    scaleId: scale.id,
    scaleLabel: scale.label,
    scaleMax: scale.max,
    courses: graded,
    totalCredits,
    qualityPoints,
    gpa,
    percentageEquivalent,
    failedCredits,
    highestGrade,
    lowestGrade,
    averagePoints: validCourses.length
      ? Number((validCourses.reduce((s, c) => s + c.gradePoints, 0) / validCourses.length).toFixed(2))
      : 0,
    target
  };
}

/**
 * Target-GPA planner. Works out the average grade point per remaining credit
 * needed to reach a target GPA, and the lowest single letter grade that still
 * clears the target when applied across the remaining credits.
 *
 * With `futureCredits > 0` the planner asks "what average do I need across my
 * remaining N credits to finish with a X GPA?" — the classic academic use case.
 * With `futureCredits = 0` it falls back to "what must my existing courses
 * average to reach X" (useful for a target on a fixed set of courses).
 */
export function computeGpaTarget(
  currentGpa: number,
  currentCredits: number,
  scale: GpaScale,
  targetGpa?: number,
  futureCredits = 0
): GpaTargetPlan | undefined {
  if (targetGpa === undefined || !Number.isFinite(targetGpa)) return undefined;
  const target = Math.min(scale.max, Math.max(0, targetGpa));
  const future = Number.isFinite(futureCredits) ? Math.max(0, futureCredits) : 0;

  const maxAchievable = currentCredits > 0
    ? Number(((currentGpa * currentCredits + scale.max * future) / (currentCredits + future)).toFixed(2))
    : scale.max;

  // No graded courses yet: the target is simply the average the future must hit.
  if (currentCredits <= 0) {
    const requiredAvgPoints = Number(target.toFixed(2));
    const requiredLetter = letterForPoints(requiredAvgPoints, scale);
    return {
      valid: true,
      complete: false,
      maxAchievable: scale.max,
      minAchievable: 0,
      requiredAvgPoints,
      requiredLetter,
      achievable: true,
      alreadyReached: false,
      message: `Enter your current courses and credits to see your standing. To finish with a ${fmtNum(target)} GPA, aim for an average of ${fmtNum(requiredAvgPoints)} grade points (${requiredLetter ?? '—'} or better) per credit.`
    };
  }

  if (future > 0) {
    const neededTotalQuality = target * (currentCredits + future);
    const remainingQualityNeeded = neededTotalQuality - currentGpa * currentCredits;
    const requiredAvgPoints = Number((remainingQualityNeeded / future).toFixed(2));
    const requiredLetter = letterForPoints(requiredAvgPoints, scale);
    const achievable = requiredAvgPoints <= scale.max && requiredAvgPoints >= 0;

    let message: string;
    if (requiredAvgPoints <= 0) {
      message = `Your current ${fmtNum(currentGpa)} GPA over ${fmtNum(currentCredits)} credits already secures the ${fmtNum(target)} target — even scoring 0 in your remaining ${fmtNum(future)} credits keeps you above it.`;
    } else if (!achievable) {
      message = `A ${fmtNum(target)} cumulative GPA is out of reach: even a perfect ${scale.max}.0 across your remaining ${fmtNum(future)} credits only lifts you to ${fmtNum(maxAchievable)}. Aim to raise your next-semester GPA as much as possible.`;
    } else {
      message = `To finish with a ${fmtNum(target)} cumulative GPA, you need to average ${fmtNum(requiredAvgPoints)} grade points (${requiredLetter ?? '—'} or higher) per credit across your remaining ${fmtNum(future)} credits.`;
    }

    return {
      valid: true,
      complete: false,
      maxAchievable,
      minAchievable: Number(currentGpa.toFixed(2)),
      requiredAvgPoints,
      requiredLetter,
      achievable,
      alreadyReached: requiredAvgPoints <= 0,
      message
    };
  }

  // No future credits provided: interpret the target as an average over current courses.
  const gap = target - currentGpa;
  const requiredAvgPoints = Number(target.toFixed(2));
  const requiredLetter = letterForPoints(requiredAvgPoints, scale);
  const achievable = target <= scale.max;
  const alreadyReached = gap <= 0;

  return {
    valid: true,
    complete: true,
    maxAchievable: Number(Math.max(currentGpa, target).toFixed(2)),
    minAchievable: Number(currentGpa.toFixed(2)),
    requiredAvgPoints,
    requiredLetter,
    achievable,
    alreadyReached,
    message: alreadyReached
      ? `Your current ${fmtNum(currentGpa)} GPA already meets your ${fmtNum(target)} target across ${fmtNum(currentCredits)} credits.`
      : `Your current GPA is ${fmtNum(currentGpa)} — ${fmtNum(gap)} points short of ${fmtNum(target)}. Add future credits to see what average you need on remaining work.`
  };
}

/** Lowest letter grade on a scale whose points are ≥ the required average. */
export function letterForPoints(points: number, scale: GpaScale): string | null {
  const entries = Object.entries(scale.grades).sort((a, b) => a[1] - b[1]);
  for (const [letter, value] of entries) {
    if (value >= points) return letter;
  }
  return entries.length ? entries[entries.length - 1][0] : null;
}

/** Format a number with up to two decimals, trimming trailing zeros. */
function fmtNum(n: number): string {
  if (!Number.isFinite(n)) return '0';
  return String(Number(n.toFixed(2)));
}

// ============================================================================
// CGPA Engine
// ============================================================================

export interface CgpaSemester {
  id: string;
  name: string;
  gpa: number;
  credits: number;
}

export interface CgpaScaleOption {
  id: string;
  label: string;
  max: number;
  multiplier: number;
  usesRatio: boolean;
}

export const CGPA_TO_PERCENTAGE_SCALES: CgpaScaleOption[] = [
  { id: 'scale-10.0-cbse', label: '10.0 Scale × 9.5 (CBSE/AICTE)', max: 10, multiplier: 9.5, usesRatio: false },
  { id: 'scale-10.0-x10', label: '10.0 Scale × 10', max: 10, multiplier: 10, usesRatio: false },
  { id: 'scale-10.0-absolute', label: '10.0 Scale (Absolute: CGPA ÷ 10 × 100)', max: 10, multiplier: 10, usesRatio: true },
  { id: 'scale-4.0', label: '4.0 Scale (CGPA ÷ 4 × 100)', max: 4, multiplier: 25, usesRatio: true },
  { id: 'scale-7.0', label: '7.0 Scale (CGPA ÷ 7 × 100)', max: 7, multiplier: 100 / 7, usesRatio: true },
  { id: 'scale-5.0', label: '5.0 Scale (CGPA ÷ 5 × 100)', max: 5, multiplier: 20, usesRatio: true },
  { id: 'custom', label: 'Custom Multiplier', max: 10, multiplier: 9.5, usesRatio: false }
];

export interface CgpaResult {
  valid: boolean;
  cgpa: number;
  scaleId: string;
  scaleLabel: string;
  scaleMax: number;
  multiplier: number;
  percentage: number;
  classification: string;
  division: string;
  bandColor: string;
}

export function getCgpaScale(scaleId: string): CgpaScaleOption {
  return CGPA_TO_PERCENTAGE_SCALES.find((s) => s.id === scaleId) ?? CGPA_TO_PERCENTAGE_SCALES[0];
}

/** Convert a single CGPA value into a percentage equivalent and classification. */
export function computeCgpaFromValue(
  cgpa: number,
  scaleId: string,
  customMultiplier = 9.5
): CgpaResult {
  const scale = getCgpaScale(scaleId);
  let multiplier = scale.multiplier;
  if (scaleId === 'custom' && Number.isFinite(customMultiplier) && customMultiplier > 0) {
    multiplier = customMultiplier;
  }

  const clamped = Math.min(scale.max, Math.max(0, Number.isFinite(cgpa) ? cgpa : 0));
  const percentage = scale.usesRatio
    ? Number(Math.min(100, Math.max(0, (clamped / scale.max) * 100)).toFixed(2))
    : Number(Math.min(100, Math.max(0, clamped * multiplier)).toFixed(2));

  const cls = classifyPercentage(percentage);

  return {
    valid: true,
    cgpa: clamped,
    scaleId: scale.id,
    scaleLabel: scale.label,
    scaleMax: scale.max,
    multiplier: Number(multiplier.toFixed(4)),
    percentage,
    classification: cls.classification,
    division: cls.division,
    bandColor: cls.color
  };
}

export interface CgpaCombined extends CgpaResult {
  totalCredits: number;
  weightedGpaSum: number;
  semesterCount: number;
  semesters: (CgpaSemester & { qualityPoints: number; percentage: number; classification: string })[];
}

/**
 * Combine multiple semester GPAs into a cumulative CGPA (credit-weighted),
 * then express it as a percentage equivalent on the selected scale.
 */
export function computeCgpa(
  semesters: CgpaSemester[],
  scaleId: string,
  customMultiplier = 9.5
): CgpaCombined {
  const scale = getCgpaScale(scaleId);
  let multiplier = scale.multiplier;
  if (scaleId === 'custom' && Number.isFinite(customMultiplier) && customMultiplier > 0) {
    multiplier = customMultiplier;
  }

  const clean = semesters.map((s) => {
    const credits = Number.isFinite(s.credits) ? Math.max(0, s.credits) : 0;
    const gpa = Number.isFinite(s.gpa) ? Math.min(scale.max, Math.max(0, s.gpa)) : 0;
    return { ...s, credits, gpa, qualityPoints: Number((gpa * credits).toFixed(4)) };
  });

  const graded = clean.filter((s) => s.credits > 0);
  const totalCredits = Number(graded.reduce((sum, s) => sum + s.credits, 0).toFixed(4));
  const weightedGpaSum = Number(graded.reduce((sum, s) => sum + s.qualityPoints, 0).toFixed(4));
  const cgpa = totalCredits > 0 ? Number((weightedGpaSum / totalCredits).toFixed(2)) : 0;

  const percentage = scale.usesRatio
    ? Number(Math.min(100, Math.max(0, (cgpa / scale.max) * 100)).toFixed(2))
    : Number(Math.min(100, Math.max(0, cgpa * multiplier)).toFixed(2));

  const cls = classifyPercentage(percentage);

  return {
    valid: totalCredits > 0,
    cgpa,
    scaleId: scale.id,
    scaleLabel: scale.label,
    scaleMax: scale.max,
    multiplier: Number(multiplier.toFixed(4)),
    percentage,
    classification: cls.classification,
    division: cls.division,
    bandColor: cls.color,
    totalCredits,
    weightedGpaSum,
    semesterCount: graded.length,
    semesters: graded.map((s) => {
      const pct = scale.usesRatio
        ? Number(Math.min(100, Math.max(0, (s.gpa / scale.max) * 100)).toFixed(2))
        : Number(Math.min(100, Math.max(0, s.gpa * multiplier)).toFixed(2));
      return {
        id: s.id,
        name: s.name?.trim() || 'Semester',
        gpa: s.gpa,
        credits: s.credits,
        qualityPoints: s.qualityPoints,
        percentage: pct,
        classification: classifyPercentage(pct).classification
      };
    })
  };
}

export interface CgpaClass {
  classification: string;
  division: string;
  color: string;
}

/** Map a percentage to an academic classification and division (Indian convention). */
export function classifyPercentage(percentage: number): CgpaClass {
  const p = Math.min(100, Math.max(0, percentage));
  if (p >= 90) return { classification: 'Outstanding', division: 'First Class with Distinction', color: '#047857' };
  if (p >= 75) return { classification: 'Excellent', division: 'First Class with Distinction', color: '#0369a1' };
  if (p >= 60) return { classification: 'Very Good', division: 'First Class', color: '#0078d4' };
  if (p >= 50) return { classification: 'Good', division: 'Second Class', color: '#a16207' };
  if (p >= 40) return { classification: 'Satisfactory', division: 'Pass Class', color: '#c2410c' };
  return { classification: 'Needs Improvement', division: 'Fail', color: '#b91c1c' };
}

// ============================================================================
// Legacy text-parsing helpers (kept for backward compatibility)
// ============================================================================

export interface GPAResult {
  gpa: number;
  totalCredits: number;
  qualityPoints: number;
  validCourses: number;
  ignoredCourses: string[];
  percentageEquivalent: number;
}

/**
 * Extract grade tokens from a free-text course string in order of appearance.
 * Used only by the legacy text field path; prefer structured rows.
 */
export function tokenizeGrades(text: string): string[] {
  const tokens: string[] = [];
  let i = 0;
  const s = String(text ?? '');
  while (i < s.length) {
    let matched = false;
    for (const token of GRADE_TOKENS) {
      if (s.slice(i, i + token.length).toUpperCase() === token) {
        // Avoid matching a grade token embedded in a longer alphabetic word.
        const before = i === 0 ? '' : s[i - 1];
        const after = s[i + token.length] ?? '';
        if (!/[A-Za-z]/.test(before) && !/[A-Za-z]/.test(after)) {
          tokens.push(token.toUpperCase());
          i += token.length;
          matched = true;
          break;
        }
      }
    }
    if (!matched) i += 1;
  }
  return tokens;
}

// ============================================================================
// Weighted Grade Calculator (grade-calculator)
// ============================================================================

export interface GradeComponentInput {
  name: string;
  score: number; // 0–100 percentage
  weight: number; // percentage points (e.g. 20 for 20%)
}

export interface GradeContribution extends GradeComponentInput {
  /** score × weight ÷ 100 — points earned toward the 100-point course total. */
  weightedPoints: number;
}

export interface WeightedGradeResult {
  valid: boolean;
  components: GradeContribution[];
  totalWeight: number;
  /** Sum of score × weight ÷ 100 (points toward a 100-point course). */
  weightedPointsSum: number;
  /** Weighted average across the entered weight only, as a percentage. */
  weightedGrade: number;
  letter: string;
  remainingWeight: number;
}

export interface FinalGradePlan {
  remainingWeight: number;
  /** Average percentage required on the remaining weight to hit the target. */
  requiredAverage: number;
  /** Highest final percentage still reachable if you score 100% on remaining work. */
  maxAchievable: number;
  /** Lowest final percentage if you score 0% on remaining work. */
  minAchievable: number;
  achievable: boolean;
  complete: boolean;
  alreadyReached: boolean;
  message: string;
}

/** Standard letter-grade cutoffs used when no +/- detail is required. */
export function letterGradeForScore(score: number, detailed = false): string {
  if (score >= 93) return detailed ? 'A' : 'A';
  if (score >= 90) return detailed ? 'A-' : 'A';
  if (score >= 87) return detailed ? 'B+' : 'B';
  if (score >= 83) return detailed ? 'B' : 'B';
  if (score >= 80) return detailed ? 'B-' : 'B';
  if (score >= 77) return detailed ? 'C+' : 'C';
  if (score >= 73) return detailed ? 'C' : 'C';
  if (score >= 70) return detailed ? 'C-' : 'C';
  if (score >= 67) return detailed ? 'D+' : 'D';
  if (score >= 63) return detailed ? 'D' : 'D';
  if (score >= 60) return detailed ? 'D-' : 'D';
  return 'F';
}

/**
 * Core weighted-grade engine. Accepts any number of components (name, score 0–100,
 * weight in percentage points) and returns the weighted average, each component's
 * weighted contribution, and the live letter grade.
 */
export function computeWeightedGrade(
  components: GradeComponentInput[],
  detailed = false
): WeightedGradeResult {
  const clean: GradeContribution[] = [];
  let totalWeight = 0;
  let weightedPointsSum = 0;

  for (const c of components) {
    const score = Number.isFinite(c.score) ? Math.min(100, Math.max(0, c.score)) : 0;
    const weight = Number.isFinite(c.weight) ? Math.max(0, c.weight) : 0;
    const weightedPoints = (score * weight) / 100;
    totalWeight += weight;
    weightedPointsSum += weightedPoints;
    clean.push({
      name: c.name?.trim() || 'Component',
      score,
      weight,
      weightedPoints
    });
  }

  const weightedGrade = totalWeight > 0 ? (weightedPointsSum / totalWeight) * 100 : 0;
  const remainingWeight = Math.max(0, 100 - totalWeight);

  return {
    valid: totalWeight > 0,
    components: clean,
    totalWeight: Number(totalWeight.toFixed(4)),
    weightedPointsSum: Number(weightedPointsSum.toFixed(4)),
    weightedGrade: Number(weightedGrade.toFixed(2)),
    letter: letterGradeForScore(weightedGrade, detailed),
    remainingWeight: Number(remainingWeight.toFixed(4))
  };
}

/**
 * Final-grade planner. Given the points already earned, the desired final grade and
 * the weight still remaining, returns the average required on the remaining work and
 * whether that target is mathematically reachable.
 */
export function computeFinalGradePlan(
  weightedPointsSum: number,
  desiredGrade: number,
  remainingWeight: number
): FinalGradePlan {
  const remaining = Math.max(0, remainingWeight);
  const complete = remaining <= 0;

  const maxAchievable = weightedPointsSum + remaining; // score 100% on remaining
  const minAchievable = weightedPointsSum; // score 0% on remaining

  if (complete) {
    const alreadyReached = weightedPointsSum >= desiredGrade;
    return {
      remainingWeight: 0,
      requiredAverage: weightedPointsSum,
      maxAchievable: Number(maxAchievable.toFixed(2)),
      minAchievable: Number(minAchievable.toFixed(2)),
      achievable: alreadyReached,
      complete: true,
      alreadyReached,
      message: alreadyReached
        ? `All weight is already graded — your final grade of ${weightedPointsSum.toFixed(2)}% already meets your ${desiredGrade}% target.`
        : `All weight is already graded, so your final grade is ${weightedPointsSum.toFixed(2)}%. You would have needed ${(desiredGrade - weightedPointsSum).toFixed(2)} more points to reach ${desiredGrade}%.`
    };
  }

  const requiredAverage = ((desiredGrade - weightedPointsSum) / remaining) * 100;
  const achievable = requiredAverage <= 100;

  let message: string;
  if (requiredAverage <= 0) {
    message = `You have already secured your ${desiredGrade}% target — even scoring 0% on the remaining ${remaining}% keeps you at ${minAchievable.toFixed(2)}%.`;
  } else if (achievable) {
    message = `You need an average of ${requiredAverage.toFixed(2)}% across the remaining ${remaining}% of weight to reach ${desiredGrade}%.`;
  } else {
    message = `A ${desiredGrade}% final grade is mathematically impossible: even with 100% on the remaining ${remaining}% weight, the highest you can score is ${maxAchievable.toFixed(2)}%. Aim for ${Math.floor(maxAchievable)}% or lower.`;
  }

  return {
    remainingWeight: Number(remaining.toFixed(4)),
    requiredAverage: Number(requiredAverage.toFixed(2)),
    maxAchievable: Number(maxAchievable.toFixed(2)),
    minAchievable: Number(minAchievable.toFixed(2)),
    achievable,
    complete: false,
    alreadyReached: requiredAverage <= 0,
    message
  };
}

/**
 * Weighted GPA from comma-separated "Grade: Credits" entries on a configurable scale
 */
export interface GPAResult {
  gpa: number;
  totalCredits: number;
  qualityPoints: number;
  validCourses: number;
  ignoredCourses: string[];
  percentageEquivalent: number;
}

export function calculateGPAFromEntries(courseEntries: string, gradingScale: string): GPAResult {
  const scale = GPA_GRADE_SCALES[gradingScale] ?? GPA_GRADE_SCALES['scale-4.0'];

  const pairs = String(courseEntries).split(',').map(s => s.trim()).filter(Boolean);
  let totalCredits = 0;
  let qualityPoints = 0;
  const ignoredCourses: string[] = [];

  for (const pair of pairs) {
    const parts = pair.split(':').map(s => s.trim());
    if (parts.length !== 2) { ignoredCourses.push(pair); continue; }

    const grade = parts[0].toUpperCase();
    const credits = Number(parts[1]);
    const points = scale[grade];

    if (points === undefined || !Number.isFinite(credits) || credits <= 0) {
      ignoredCourses.push(pair);
      continue;
    }

    totalCredits += credits;
    qualityPoints += points * credits;
  }

  const gpa = totalCredits > 0 ? Number((qualityPoints / totalCredits).toFixed(2)) : 0;
  const percentageEquivalent = totalCredits > 0 ? Number(((gpa / 4) * 100).toFixed(2)) : 0;

  return {
    gpa,
    totalCredits,
    qualityPoints: Number(qualityPoints.toFixed(2)),
    validCourses: pairs.length - ignoredCourses.length,
    ignoredCourses,
    percentageEquivalent
  };
}

// ============================================================================
// Competitive examination score estimators
// ============================================================================

export interface ExamSubjectResponse {
  name: string;
  correct: number;
  incorrect: number;
  unattempted: number;
  /** Optional subject-specific question count (defaults to questionsPerSubject). */
  questions?: number;
}

export interface ExamSubjectBreakdown extends ExamSubjectResponse {
  marks: number;
  maxMarks: number;
  accounted: number;
}

export interface ExamScoreResult {
  totalMarks: number;
  maxMarks: number;
  percentage: number;
  subjects: ExamSubjectBreakdown[];
  totalCorrect: number;
  totalIncorrect: number;
  totalUnattempted: number;
}

/**
 * Generic exam score: marks = correct × marksCorrect + incorrect × marksIncorrect.
 * Unattempted questions score zero. `maxMarksOverride` supports exams whose
 * official total differs from the raw question count (e.g. NEET 720).
 */
export function calculateExamScore(
  responses: ExamSubjectResponse[],
  marksCorrect: number,
  marksIncorrect: number,
  questionsPerSubject: number,
  maxMarksOverride?: number
): ExamScoreResult {
  const mc = marksCorrect;
  const mw = marksIncorrect;
  const q = Math.max(0, questionsPerSubject);
  let totalMarks = 0;
  let totalCorrect = 0;
  let totalIncorrect = 0;
  let totalUnattempted = 0;

  const subjects: ExamSubjectBreakdown[] = responses.map((response) => {
    const correct = Math.max(0, Math.round(response.correct));
    const incorrect = Math.max(0, Math.round(response.incorrect));
    const unattempted = Math.max(0, Math.round(response.unattempted));
    const subjectQuestions = Math.max(0, response.questions ?? q);
    const marks = correct * mc + incorrect * mw;
    totalMarks += marks;
    totalCorrect += correct;
    totalIncorrect += incorrect;
    totalUnattempted += unattempted;
    return {
      name: response.name,
      correct,
      incorrect,
      unattempted,
      marks,
      maxMarks: subjectQuestions * mc,
      accounted: correct + incorrect + unattempted
    };
  });

  const computedMax = responses.reduce(
    (sum, response) => sum + Math.max(0, response.questions ?? q) * mc,
    0
  );
  const maxMarks = maxMarksOverride ?? computedMax;
  const percentage = maxMarks > 0 ? Number(((totalMarks / maxMarks) * 100).toFixed(2)) : 0;

  return {
    totalMarks,
    maxMarks,
    percentage,
    subjects,
    totalCorrect,
    totalIncorrect,
    totalUnattempted
  };
}

export interface ExamPaper {
  paper: string;
  subjects: { name: string; correct: number; incorrect: number }[];
  partialCorrect: number;
}

export interface ExamPaperBreakdown {
  paper: string;
  subjects: { name: string; correct: number; incorrect: number; marks: number; maxMarks: number }[];
  partialCorrect: number;
  partialMarks: number;
  totalMarks: number;
  maxMarks: number;
}

export interface AdvancedExamResult {
  totalMarks: number;
  maxMarks: number;
  percentage: number;
  papers: ExamPaperBreakdown[];
  subjectTotals: { name: string; marks: number; correct: number; incorrect: number }[];
}

/**
 * Two-paper engineering exam (JEE Advanced style) with per-subject responses,
 * negative marking and optional partial-credit marks.
 */
export function calculateAdvancedExamScore(
  papers: ExamPaper[],
  marksCorrect: number,
  marksIncorrect: number,
  partialMarks: number,
  questionsPerSubject: number
): AdvancedExamResult {
  const mc = marksCorrect;
  const mw = marksIncorrect;
  const q = Math.max(0, questionsPerSubject);
  let totalMarks = 0;
  const subjectMap = new Map<string, { marks: number; correct: number; incorrect: number }>();

  const breakdown: ExamPaperBreakdown[] = papers.map((paper) => {
    let paperTotal = 0;
    const subjects = paper.subjects.map((subject) => {
      const correct = Math.max(0, Math.round(subject.correct));
      const incorrect = Math.max(0, Math.round(subject.incorrect));
      const marks = correct * mc + incorrect * mw;
      paperTotal += marks;
      const existing = subjectMap.get(subject.name) ?? { marks: 0, correct: 0, incorrect: 0 };
      existing.marks += marks;
      existing.correct += correct;
      existing.incorrect += incorrect;
      subjectMap.set(subject.name, existing);
      return { name: subject.name, correct, incorrect, marks, maxMarks: q * mc };
    });
    const partial = Math.max(0, Math.round(paper.partialCorrect)) * partialMarks;
    paperTotal += partial;
    totalMarks += paperTotal;
    return {
      paper: paper.paper,
      subjects,
      partialCorrect: Math.max(0, Math.round(paper.partialCorrect)),
      partialMarks: partial,
      totalMarks: paperTotal,
      maxMarks: paper.subjects.length * q * mc
    };
  });

  const maxMarks = papers.reduce((sum, paper) => sum + paper.subjects.length * q * mc, 0);
  const percentage = maxMarks > 0 ? Number(((totalMarks / maxMarks) * 100).toFixed(2)) : 0;

  return {
    totalMarks,
    maxMarks,
    percentage,
    papers: breakdown,
    subjectTotals: Array.from(subjectMap.entries()).map(([name, value]) => ({ name, ...value }))
  };
}

export interface UPSCResult {
  gsScore: number;
  csatScore: number;
  totalScore: number;
  negativeMarkPerWrong: number;
  csatQualifyingMarks: number;
  csatQualified: boolean;
  gsCorrect: number;
  gsIncorrect: number;
  csatCorrect: number;
  csatIncorrect: number;
  gsUnattempted: number;
  csatUnattempted: number;
}

/**
 * UPSC Civil Services Preliminary Examination estimator.
 * GS Paper I and CSAT Paper II both use 2 marks per question with 1/3 negative
 * marking. CSAT is qualifying at 33% of its total marks.
 */
export function calculateUPSCPrelims(
  gsCorrect: number,
  gsIncorrect: number,
  csatCorrect: number,
  csatIncorrect: number,
  marksPerQuestion: number,
  negativeMarkingPct: number,
  gsQuestions: number,
  csatQuestions: number,
  csatQualifyingPct: number
): UPSCResult {
  const mpq = Math.max(0, marksPerQuestion);
  const negative = (mpq * Math.max(0, negativeMarkingPct)) / 100;
  const gc = Math.max(0, Math.round(gsCorrect));
  const gi = Math.max(0, Math.round(gsIncorrect));
  const cc = Math.max(0, Math.round(csatCorrect));
  const ci = Math.max(0, Math.round(csatIncorrect));

  const gsScore = Number((gc * mpq - gi * negative).toFixed(2));
  const csatScore = Number((cc * mpq - ci * negative).toFixed(2));
  const csatQualifyingMarks = (csatQuestions * mpq * Math.max(0, csatQualifyingPct)) / 100;

  return {
    gsScore,
    csatScore,
    totalScore: Number((gsScore + csatScore).toFixed(2)),
    negativeMarkPerWrong: Number(negative.toFixed(4)),
    csatQualifyingMarks: Number(csatQualifyingMarks.toFixed(2)),
    csatQualified: csatScore >= csatQualifyingMarks,
    gsCorrect: gc,
    gsIncorrect: gi,
    csatCorrect: cc,
    csatIncorrect: ci,
    gsUnattempted: Math.max(0, gsQuestions - gc - gi),
    csatUnattempted: Math.max(0, csatQuestions - cc - ci)
  };
}

