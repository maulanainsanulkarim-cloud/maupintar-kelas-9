export type SubjectId =
  | 'indonesia'
  | 'english'
  | 'jawa'
  | 'informatics'
  | 'ips'
  | 'pai'
  | 'pjok'
  | 'prakarya'
  | 'matematika'
  | 'pkn'
  | 'ipa'
  | 'seni';

export interface QuestionTable {
  title?: string;
  headers: string[];
  rows: (string | number)[][];
}

export interface Question {
  id: number;
  subjectId: SubjectId;
  bab?: string; // e.g. 'Bab 1', 'Bab 2', 'Wulangan 1'
  topic?: string; // e.g. 'Teks Deskripsi', 'Gerbang Logika'
  difficulty?: 'Mudah' | 'Sedang' | 'HOTS';
  text: string;
  table?: QuestionTable; // Illustrated visual table
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export interface ShuffledExamQuestion {
  id: number;
  subjectId: SubjectId;
  orderNumber: number; // 1..30 or 1..10
  originalNumber: number; // original 1..30 number within subject
  bab?: string;
  topic?: string;
  difficulty?: 'Mudah' | 'Sedang' | 'HOTS';
  text: string;
  table?: QuestionTable;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export interface MateriSourceLink {
  title: string;
  url: string;
}

export interface MateriSection {
  title: string;
  summary: string;
  tables?: QuestionTable[];
  keyPoints: string[];
  formulasOrRules?: string[];
  thinkingPattern?: string;
  sources?: MateriSourceLink[];
}

export interface SubjectInfo {
  id: SubjectId;
  name: string;
  shortName: string;
  blockColor: string;
  accentHex: string;
  description: string;
  materiTitle: string;
  textbookReference: MateriSourceLink;
  materiSections: MateriSection[];
}

export type ExamMode = 'full' | 'quick';

export interface CheatingStats {
  tabExitCount: number; // Keluar Tab / Aplikasi
  splitFullscreenCount: number; // Split-Screen / Keluar Layar Penuh
  copyShortcutCount: number; // Salin / Tempel / Pintasan / DevTools
  totalCheating: number;
  honestyStatus: 'Jujur Penuh' | 'Perlu Perhatian' | 'Pelanggaran Fokus';
  details: string[];
}

export interface StudentSession {
  sessionId: string;
  studentName: string;
  studentClass: string;
  subjectId: SubjectId;
  mode: ExamMode;
  questions: ShuffledExamQuestion[];
  answers: Record<number, 'A' | 'B' | 'C' | 'D'>;
  startTime: number;
  remainingSeconds: number;
  timeSpentSeconds: number;
  cheatingStats: CheatingStats;
  pledgesAccepted: boolean;
  fullscreenEnabled: boolean;
}

export interface SubmissionRecord {
  sessionId: string;
  submittedAt: string;
  studentName: string;
  studentClass: string;
  subjectId: SubjectId;
  subjectName?: string;
  mode: ExamMode;
  attemptNumber?: number;
  readinessStatus?: string;
  finalScore: number;
  passedKKM: boolean; // KKM = 75
  correctCount: number;
  wrongCount: number;
  totalQuestions: number;
  correctQuestions: number[];
  wrongQuestions: number[];
  answerNotes?: string;
  cheatingStats: CheatingStats;
  googleSheetsSynced?: boolean;
  googleSheetsStatus?: string;
}
