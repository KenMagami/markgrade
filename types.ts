import { version as PACKAGE_VERSION } from './package.json';

export const APP_VERSION = `v${PACKAGE_VERSION}`;

export interface Student {
  id: string;
  name: string;
  class: string;
  number?: string;
  furigana?: string;
  isMakeup?: boolean;
}

export type CompetencyType = 'none' | 'knowledge' | 'thinking' | 'attitude';

export const COMPETENCY_LABELS: Record<CompetencyType, string> = {
  none: 'なし',
  knowledge: '知識・技能',
  thinking: '思考・判断・表現',
  attitude: '主体的に学習に取り組む態度'
};

export interface Question {
  number: number;
  correctAnswer: string;
  point: number;
  group: string; // 大問番号 (1, 2, 3...)
  competency: CompetencyType;
  orderGroup?: string; // 順不同グループ識別子 (例: "1", "2" など、空文字なら順不同なし)
}

export interface CompetencyResult {
  label: string;
  score: number;
  total: number;
  percentage: number;
}

export interface StudentAnswer {
  studentId: string;
  answers: Record<number, string>;
}

export interface ScoringResult {
  student: Student;
  score: number;
  totalPoints: number;
  accuracy: number;
  competencyResults: Record<CompetencyType, CompetencyResult>;
  details: {
    questionNumber: number;
    correctAnswer: string;
    studentAnswer: string;
    isCorrect: boolean;
    point: number;
    group: string;
    competency: CompetencyType;
    overallAccuracy?: number;
  }[];
}

export type ReportColorId = 'navy' | 'emerald' | 'crimson' | 'ocean' | 'amber' | 'violet' | 'mono';
export type ReportDesignId = 'classic' | 'clean' | 'ribbon' | 'academic';

export interface ReportThemeConfig {
  color: ReportColorId;
  design: ReportDesignId;
}

export interface ArchiveData {
  id: string;
  timestamp: string;
  name: string;
  results: ScoringResult[];
  questions: Question[];
  students: Student[];
  rawAnswers: StudentAnswer[]; // 再開時の個票生成に必要
  isArchived?: boolean; // アーカイブされたかどうかのフラグ
  rangeSlots?: RangeSlot[]; // 大問設定
  reportTheme?: ReportThemeConfig; // 返却表のカラー・デザイン設定
}

export interface RangeSlot {
  group: string;
  start: number;
  end: number;
  selected: boolean;
}

// Map of circled / special numbers and alphabets to standard ASCII
const CIRCLED_MAP: Record<string, string> = {
  '①': '1', '②': '2', '③': '3', '④': '4', '⑤': '5',
  '⑥': '6', '⑦': '7', '⑧': '8', '⑨': '9', '⑩': '10',
  '⑪': '11', '⑫': '12', '⑬': '13', '⑭': '14', '⑮': '15',
  '⑯': '16', '⑰': '17', '⑱': '18', '⑲': '19', '⑳': '20',
  '㉑': '21', '㉒': '22', '㉓': '23', '㉔': '24', '㉕': '25',
  '㉖': '26', '㉗': '27', '㉘': '28', '㉙': '29', '㉚': '30',
  '❶': '1', '❷': '2', '❸': '3', '❹': '4', '❺': '5',
  '❻': '6', '❼': '7', '❽': '8', '❾': '9', '❿': '10',
  '⓫': '11', '⓬': '12', '⓭': '13', '⓮': '14', '⓯': '15',
  '⓰': '16', '⓱': '17', '⓲': '18', '⓳': '19', '⓴': '20',
  '⑴': '1', '⑵': '2', '⑶': '3', '⑷': '4', '⑸': '5',
  '⑹': '6', '⑺': '7', '⑻': '8', '⑼': '9', '⑽': '10',
  'Ⓐ': 'A', 'Ⓑ': 'B', 'Ⓒ': 'C', 'Ⓓ': 'D', 'Ⓔ': 'E', 'Ⓕ': 'F',
  'ⓐ': 'A', 'ⓑ': 'B', 'ⓒ': 'C', 'ⓓ': 'D', 'ⓔ': 'E', 'ⓕ': 'F',
};

/**
 * Normalizes answer text by:
 * 1. Converting circled numbers/letters (①, ②, ③, ④...) to half-width (1, 2, 3, 4...).
 * 2. Converting full-width characters (０-９, Ａ-Ｚ, ａ-ｚ, etc.) to half-width (0-9, A-Z, a-z).
 * 3. Removing surrounding quotes (" ", ' ', etc.) and stripping leading/trailing whitespace (including full-width spaces).
 * 4. Normalizing alphabet characters to uppercase.
 */
export const normalizeAnswer = (val: string | number | undefined | null): string => {
  if (val === undefined || val === null) return "";
  let s = String(val).trim();
  // Remove wrapping quotes if present
  s = s.replace(/^["'“”](.*)["'“”]$/, '$1').trim();
  // Convert circled numbers and special symbols to normal ASCII
  s = s.replace(/[\u2460-\u2473\u3251-\u325A\u2776-\u2789\u2474-\u247D\u24B6-\u24CF\u24D0-\u24E9]/g, (ch) => CIRCLED_MAP[ch] || ch);
  // Convert full-width ASCII characters (０-９, Ａ-Ｚ, ａ-ｚ, symbols) to half-width
  s = s.replace(/[\uFF01-\uFF5E]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xFEE0));
  // Replace full-width space
  s = s.replace(/\u3000/g, ' ').trim();
  // Normalize casing for alphabets
  return s.toUpperCase();
};

/**
 * Checks whether the student's answer matches the correct answer after normalization.
 * Supports multiple acceptable answers separated by slash, comma, or pipe (e.g., "3/4", "③/④", "3,4").
 */
export const isAnswerCorrect = (
  studentAns: string | number | undefined | null,
  correctAns: string | number | undefined | null
): boolean => {
  const normStudent = normalizeAnswer(studentAns);
  if (!normStudent) return false;
  if (correctAns === undefined || correctAns === null) return false;

  const rawCorrect = String(correctAns).trim();
  if (rawCorrect === "") return false;

  // Support multiple options separated by / or , or 、 or |
  if (/[\/,、|]/.test(rawCorrect)) {
    const options = rawCorrect.split(/[\/,、|]/).map((o) => normalizeAnswer(o)).filter(Boolean);
    return options.includes(normStudent);
  }

  const normCorrect = normalizeAnswer(rawCorrect);
  if (!normCorrect) return false;
  return normStudent === normCorrect;
};

/**
 * Evaluates all student answers against the questions list,
 * correctly handling order-independent groups (順不同グループ) with duplicate prevention.
 */
export const evaluateStudentAnswers = (
  questions: Question[],
  studentAnswers: Record<number, string> | undefined | null
): Record<number, boolean> => {
  const isCorrectMap: Record<number, boolean> = {};
  const sAnswers = studentAnswers || {};

  // Group questions by orderGroup if set, otherwise standard
  const orderGroups: Record<string, Question[]> = {};
  const standardQuestions: Question[] = [];

  questions.forEach((q) => {
    const og = q.orderGroup ? String(q.orderGroup).trim() : '';
    if (og !== '') {
      if (!orderGroups[og]) orderGroups[og] = [];
      orderGroups[og].push(q);
    } else {
      standardQuestions.push(q);
    }
  });

  // 1. Evaluate standard questions
  standardQuestions.forEach((q) => {
    isCorrectMap[q.number] = isAnswerCorrect(sAnswers[q.number], q.correctAnswer);
  });

  // 2. Evaluate order-independent question groups
  Object.values(orderGroups).forEach((groupQs) => {
    if (groupQs.length === 1) {
      const q = groupQs[0];
      isCorrectMap[q.number] = isAnswerCorrect(sAnswers[q.number], q.correctAnswer);
      return;
    }

    // Build the targets list for this group
    const availableTargets: { qNum: number; answers: string[] }[] = groupQs.map((q) => {
      const raw = String(q.correctAnswer || '').trim();
      const splitted = raw.split(/[\/,、|]/).map((t) => normalizeAnswer(t)).filter(Boolean);
      return {
        qNum: q.number,
        answers: splitted.length > 0 ? splitted : [normalizeAnswer(raw)].filter(Boolean)
      };
    });

    const usedTargetIndices = new Set<number>();
    const matchedQNums = new Set<number>();

    // Pass 1: Direct match (if student's answer for question Q matches Q's own expected target)
    groupQs.forEach((q) => {
      const sAns = normalizeAnswer(sAnswers[q.number]);
      if (!sAns) return;

      const selfIdx = groupQs.findIndex((item) => item.number === q.number);
      if (selfIdx !== -1 && !usedTargetIndices.has(selfIdx)) {
        if (availableTargets[selfIdx].answers.includes(sAns)) {
          isCorrectMap[q.number] = true;
          usedTargetIndices.add(selfIdx);
          matchedQNums.add(q.number);
        }
      }
    });

    // Pass 2: Order-independent match for remaining questions
    groupQs.forEach((q) => {
      if (matchedQNums.has(q.number)) return;
      const sAns = normalizeAnswer(sAnswers[q.number]);
      if (!sAns) {
        isCorrectMap[q.number] = false;
        return;
      }

      let matchedTargetIdx = -1;
      for (let i = 0; i < availableTargets.length; i++) {
        if (!usedTargetIndices.has(i) && availableTargets[i].answers.includes(sAns)) {
          matchedTargetIdx = i;
          break;
        }
      }

      if (matchedTargetIdx !== -1) {
        isCorrectMap[q.number] = true;
        usedTargetIndices.add(matchedTargetIdx);
        matchedQNums.add(q.number);
      } else {
        isCorrectMap[q.number] = false;
      }
    });

    // Mark remaining unmatched questions as false
    groupQs.forEach((q) => {
      if (isCorrectMap[q.number] === undefined) {
        isCorrectMap[q.number] = false;
      }
    });
  });

  return isCorrectMap;
};

