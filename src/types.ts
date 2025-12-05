// Типы для состояния задачи
export type StepStatus = 'pre-sprint' | 'active' | 'finished' | 'submitted' | 'rescue';

export type StepType = 'sprint' | 'microstep';

export type ChecklistItemStatus = 'unchecked' | 'partially_checked' | 'checked';

export interface ChecklistItem {
  id: string;
  text: string;
  status: ChecklistItemStatus;
  verifiedByAI?: boolean;
}

export type TextEditorState = 'text-empty' | 'text-draft' | 'text-ready';

export interface UploadedFile {
  id: string;
  name: string;
  type: string;
  size: number;
  url?: string;
}

export type ActionType = 'advance' | 'deepen' | 'reinforce';

export interface ExampleCard {
  id: string;
  title: string;
  before: string;
  after: string;
  description?: string;
}

export interface Template {
  id: string;
  title: string;
  content: string;
  structure?: string;
}

export interface KenAIMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface QuickCheck {
  id: string;
  type: 'spot-the-issue' | 'fix-it' | 'pick-the-best';
  question: string;
  options?: string[];
  correctAnswer?: string;
  feedback?: string;
}

