export interface Question {
  id: number;
  text: string;
  area: 'marketing' | 'commercial' | 'internationalization';
}

export interface Answer {
  questionId: number;
  value: number; // NPS 1-5
}

export interface DiagnosticScore {
  marketing: number;
  commercial: number;
  internationalization: number;
}

export interface DiagnosticState {
  answers: Answer[];
  currentQuestionIndex: number;
  scores: DiagnosticScore | null;
}
