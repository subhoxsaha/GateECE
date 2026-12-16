export type QuestionType = 'MCQ' | 'MSQ' | 'NAT';

export type MistakeCategory =
  | 'Conceptual Gap'
  | 'Formula Recall'
  | 'Calculation Slip'
  | 'Misread Question';

export type FsrsRating = 'again' | 'hard' | 'good' | 'easy';

export interface LearningChecklistItem {
  id: string;
  label: string;
  explanation?: string;
  formulaLatex?: string;
  examTip?: string;
}

export interface TopicResource {
  id: string;
  title: string;
  kind: 'pdf' | 'lecture' | 'reference';
  ref: string;
  pages?: string;
}

export interface Topic {
  id: string;
  subjectId: string;
  chapterId: string;
  title: string;
  keyFormulaLatex?: string;
  keyFormulaCaption?: string;
  summary: string;
  theoryOverview?: string;
  keyTakeaways?: string[];
  commonPitfalls?: string[];
  weightage: 'High' | 'Medium' | 'Core';
  checklist: LearningChecklistItem[];
  resources: TopicResource[];
}

export interface Chapter {
  id: string;
  subjectId: string;
  title: string;
  order: number;
  topics: Topic[];
}

export interface Subject {
  id: string;
  code: string;
  title: string;
  examWeightPercent: number;
  overview?: string;
  chapters: Chapter[];
}

export interface TopicProgress {
  topicId: string;
  completedChecklistIds: string[];
  theoryCompleted: boolean;
  practiceCompleted: boolean;
  confidence: number; // 1 to 5
  notes: string;
  updatedAt: string;
}

export interface StudySession {
  id: string;
  topicId: string;
  subjectId: string;
  durationSeconds: number;
  mode: 'Theory' | 'Practice' | 'Revision' | 'Visual Lab';
  startedAt: string;
  endedAt: string;
}

export interface DailyTask {
  id: string;
  title: string;
  topicId?: string;
  completed: boolean;
  dueDate: string;
  createdAt: string;
}

export interface Question {
  id: string;
  topicId: string;
  subjectId: string;
  source: 'Official GATE PYQ' | 'AI-Generated Practice' | 'Custom Bank';
  year?: number;
  setLabel?: string;
  type: QuestionType;
  marks: 1 | 2;
  prompt: string;
  formulaLatex?: string;
  options?: string[]; // For MCQ / MSQ
  correctOptionIndex?: number; // For MCQ
  correctOptionIndices?: number[]; // For MSQ
  natRange?: [number, number]; // For NAT
  natUnit?: string;
  explanation: string;
}

export interface QuestionAttempt {
  id: string;
  questionId: string;
  topicId: string;
  subjectId: string;
  selectedOptionIndex?: number;
  selectedOptionIndices?: number[];
  natAnswer?: number;
  isCorrect: boolean;
  marksAwarded: number;
  timeSpentSeconds: number;
  attemptedAt: string;
}

export interface MistakeEntry {
  id: string;
  questionId: string;
  topicId: string;
  subjectId: string;
  category: MistakeCategory;
  note: string;
  resolved: boolean;
  createdAt: string;
}

export interface Flashcard {
  id: string;
  topicId: string;
  subjectId: string;
  front: string;
  formulaLatex?: string;
  back: string;
  source: 'Verified Formula' | 'AI-Generated Revision';
  state: 'new' | 'learning' | 'review' | 'relearning';
  stability: number;
  difficulty: number;
  reps: number;
  lapses: number;
  intervalDays: number;
  dueAt: string;
  lastReviewedAt?: string;
}

export type CircuitComponentKind =
  | 'resistor'
  | 'capacitor'
  | 'inductor'
  | 'voltage_source'
  | 'opamp'
  | 'ground'
  | 'diode';

export interface CircuitComponentNode {
  id: string;
  kind: CircuitComponentKind;
  label: string;
  value: string;
  x: number;
  y: number;
  rotation: number;
}

export interface CircuitWire {
  id: string;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
}

export interface BlockNode {
  id: string;
  kind: 'block' | 'sum' | 'terminal';
  label: string;
  expression?: string;
  x: number;
  y: number;
}

export interface BlockEdge {
  id: string;
  fromId: string;
  toId: string;
  label?: string;
}

export interface SavedDiagram {
  id: string;
  topicId: string;
  title: string;
  kind: 'circuit' | 'block' | 'plot';
  source: 'User Edited' | 'AI-Generated Spec';
  components?: CircuitComponentNode[];
  wires?: CircuitWire[];
  blocks?: BlockNode[];
  edges?: BlockEdge[];
  mermaidCode?: string;
  updatedAt: string;
}

export interface PdfLibraryItem {
  id: string;
  title: string;
  subjectId: string;
  topicId: string;
  authorOrSource: string;
  pages: number;
  tags: string[];
  summary: string;
  keyExcerpts: string[];
}

export interface SyncMutation {
  mutationId: string;
  entityType: 'progress' | 'session' | 'task' | 'attempt' | 'mistake' | 'flashcard' | 'diagram' | 'question';
  payload: unknown;
  createdAt: string;
}

export interface StudyOsState {
  syllabusVersion: string;
  subjects: Subject[];
  progressByTopic: Record<string, TopicProgress>;
  sessions: StudySession[];
  tasks: DailyTask[];
  questions: Question[];
  attempts: QuestionAttempt[];
  mistakes: MistakeEntry[];
  flashcards: Flashcard[];
  diagrams: SavedDiagram[];
  pdfLibrary: PdfLibraryItem[];
  dailyTargetMinutes: number;
  lastSyncedAt: string;
}

export interface SubjectAnalyticsRow {
  subjectId: string;
  code: string;
  title: string;
  examWeightPercent: number;
  completionPercent: number;
  attemptsCount: number;
  accuracyPercent: number;
  studyMinutes: number;
  avgConfidence: number;
  weakTopics: Array<{
    topicId: string;
    title: string;
    reason: string;
    confidence: number;
  }>;
}

export interface ResearchStepView {
  id: string;
  type: 'thought' | 'search' | 'url' | 'code' | 'output';
  title: string;
  detail: string;
}
