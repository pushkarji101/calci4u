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
  let letterGrade = 'F';

  if (percentage >= 90) letterGrade = 'A+';
  else if (percentage >= 80) letterGrade = 'A';
  else if (percentage >= 70) letterGrade = 'B';
  else if (percentage >= 60) letterGrade = 'C';
  else if (percentage >= 50) letterGrade = 'D';
  else letterGrade = 'F';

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

