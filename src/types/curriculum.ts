export type Language = 'en' | 'hi';

export type BoardCode =
  | 'CBSE'
  | 'NCERT'
  | 'UP_BOARD'
  | 'RBSE'
  | 'MP_BOARD'
  | 'MAHA_BOARD'
  | 'BIHAR_BOARD';

export type AccentColor = 'blue' | 'green' | 'orange' | 'purple';

export interface BilingualText {
  en: string;
  hi: string;
}

export interface BoardInfo {
  code: BoardCode;
  name: BilingualText;
  shortName: BilingualText;
  textbookSeries: BilingualText;
  syllabusNote: BilingualText;
  academicSession: string;
  accent: AccentColor;
}

export interface Subject {
  id: string;
  name: BilingualText;
  shortDesc: BilingualText;
  accent: AccentColor;
  boards: BoardCode[];
  subDisciplines?: string[];
  bookTitle: BilingualText;
  isCustomCms?: boolean;
}

export interface StudyNoteSection {
  heading: BilingualText;
  points: BilingualText[];
}

export interface DefinitionItem {
  term: BilingualText;
  meaning: BilingualText;
}

export interface FormulaItem {
  label: BilingualText;
  expression: string;
  explanation: BilingualText;
}

export interface TheoremOrEquation {
  title: BilingualText;
  statement: BilingualText;
  proofOrBalance: BilingualText;
}

export interface WorkedSolution {
  exerciseRef: string;
  question: BilingualText;
  steps: BilingualText[];
  finalAnswer: BilingualText;
}

export interface QAPair {
  q: BilingualText;
  a: BilingualText;
  examTag?: string;
}

export interface MCQItem {
  id: string;
  question: BilingualText;
  options: [BilingualText, BilingualText, BilingualText, BilingualText];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: BilingualText;
  topicTag?: string;
}

export interface FillBlankItem {
  sentence: BilingualText;
  answer: BilingualText;
}

export interface TrueFalseItem {
  statement: BilingualText;
  isTrue: boolean;
  reason: BilingualText;
}

export interface ExamPyqItem {
  boardAndYear: string;
  marks: number;
  question: BilingualText;
  answer: BilingualText;
}

export interface ExperimentItem {
  title: BilingualText;
  aim: BilingualText;
  materials: BilingualText;
  procedure: BilingualText[];
  observation: BilingualText;
  conclusion: BilingualText;
}

export interface TimelineEvent {
  year: string;
  event: BilingualText;
  significance: BilingualText;
}

export interface MapQuestionItem {
  location: BilingualText;
  question: BilingualText;
  answer: BilingualText;
}

export interface WordMeaningItem {
  word: string;
  meaning: BilingualText;
}

export interface GrammarWritingItem {
  title: BilingualText;
  formatOrRule: BilingualText;
  example: BilingualText;
}

export interface MindMapBranch {
  label: BilingualText;
  color: AccentColor;
  items: BilingualText[];
}

export interface MindMapData {
  center: BilingualText;
  branches: MindMapBranch[];
}

export type VisualAidId =
  | 'math-number-line'
  | 'math-geometry-solids'
  | 'math-triangle-congruence'
  | 'math-circle-theorems'
  | 'science-cell-compare'
  | 'science-human-tissues'
  | 'science-motion-graph'
  | 'science-atom-bohr'
  | 'sst-india-relief'
  | 'sst-french-revolution'
  | 'sst-constitution-pillars'
  | 'sst-palampur-flow'
  | 'it-computer-architecture';

export interface Chapter {
  id: string;
  subjectId: string;
  chapterNumber: number;
  subDiscipline?: string;
  title: BilingualText;
  boards: BoardCode[];
  boardSpecificNote: BilingualText;
  exerciseNumbers: string[];
  topics: BilingualText[];
  overview: BilingualText;
  notes: StudyNoteSection[];
  definitions: DefinitionItem[];
  formulas?: FormulaItem[];
  theoremsOrEquations?: TheoremOrEquation[];
  workedSolutions: WorkedSolution[];
  vsaQuestions: QAPair[];
  saQuestions: QAPair[];
  laQuestions: QAPair[];
  mcqs: MCQItem[];
  fillBlanks: FillBlankItem[];
  trueFalse: TrueFalseItem[];
  examPyqs: ExamPyqItem[];
  experiments?: ExperimentItem[];
  timeline?: TimelineEvent[];
  mapQuestions?: MapQuestionItem[];
  wordMeanings?: WordMeaningItem[];
  grammarAndWriting?: GrammarWritingItem[];
  summaryOrCharacters?: { title: BilingualText; content: BilingualText }[];
  visualAidId?: VisualAidId;
  mindMap: MindMapData;
  pdfNoteUrl?: string;
  pdfNoteTitle?: string;
  diagramUrl?: string;
  diagramCaption?: BilingualText;
  isCustomCms?: boolean;
}

export interface OnlineTest {
  id: string;
  title: BilingualText;
  subjectId: string;
  chapterId?: string;
  testType: 'chapter' | 'subject' | 'mock';
  board: BoardCode | 'ALL';
  durationMin: number;
  questions: MCQItem[];
  isCustomCms?: boolean;
}

export interface StudentTestAttempt {
  id: string;
  userId: string;
  quizId: string;
  quizTitle: string;
  subjectId: string;
  chapterId?: string;
  testType: 'chapter' | 'subject' | 'mock';
  score: number;
  totalQuestions: number;
  percentage: number;
  timeTakenSec: number;
  medium: Language;
  board: string;
  completedAtMs: number;
}

export interface StudentChapterProgress {
  chapterId: string;
  subjectId: string;
  completed: boolean;
  bookmarked: boolean;
}

export interface BoardSyllabusUpdate {
  id: string;
  boardCode: string;
  academicYear: string;
  titleEn: string;
  titleHi: string;
  notesEn: string;
  notesHi: string;
  isPublished: boolean;
  isCustomCms?: boolean;
}

export interface SamplePaperQuestion {
  qNo: string;
  marks: number;
  question: BilingualText;
  options?: [BilingualText, BilingualText, BilingualText, BilingualText];
  solutionSteps: BilingualText[];
  finalAnswer: BilingualText;
}

export interface SamplePaperSection {
  sectionCode: string;
  title: BilingualText;
  instructions: BilingualText;
  questions: SamplePaperQuestion[];
}

export interface SamplePaper {
  id: string;
  subjectId: string;
  paperNumber: 1 | 2;
  title: BilingualText;
  boardLabel: BilingualText;
  maxMarks: number;
  durationHours: string;
  generalInstructions: BilingualText[];
  sections: SamplePaperSection[];
}

export type BookCategory = 'ncert' | 'state-board' | 'reference';

export interface TextbookItem {
  id: string;
  subjectId: string;
  title: BilingualText;
  publisher: BilingualText;
  category: BookCategory;
  boards: BoardCode[];
  chapterIds: string[];
  accent: AccentColor;
  description: BilingualText;
  examFocusNote: BilingualText;
}

export interface SchoolProfile {
  id: string;
  name: BilingualText;
  city: BilingualText;
  board: BoardCode;
  medium: Language | 'both';
  schoolType: BilingualText;
  prescribedBookIds: string[];
  syllabusHighlight: BilingualText;
  isCustom?: boolean;
}


