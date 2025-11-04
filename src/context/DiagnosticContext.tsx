import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { Answer, DiagnosticScore, DiagnosticState } from '@/types';

interface DiagnosticContextType {
  state: DiagnosticState;
  addAnswer: (questionId: number, value: number) => void;
  updateAnswer: (questionId: number, value: number) => void;
  goToNextQuestion: () => void;
  goToPreviousQuestion: () => void;
  calculateScores: () => DiagnosticScore;
  resetDiagnostic: () => void;
}

const DiagnosticContext = createContext<DiagnosticContextType | undefined>(undefined);

const TOTAL_QUESTIONS = 9;

export function DiagnosticProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DiagnosticState>({
    answers: [],
    currentQuestionIndex: 0,
    scores: null,
  });

  const addAnswer = (questionId: number, value: number) => {
    setState((prev) => ({
      ...prev,
      answers: [...prev.answers, { questionId, value }],
    }));
  };

  const updateAnswer = (questionId: number, value: number) => {
    setState((prev) => ({
      ...prev,
      answers: prev.answers.map((answer) =>
        answer.questionId === questionId ? { ...answer, value } : answer
      ),
    }));
  };

  const goToNextQuestion = () => {
    setState((prev) => ({
      ...prev,
      currentQuestionIndex: Math.min(prev.currentQuestionIndex + 1, TOTAL_QUESTIONS - 1),
    }));
  };

  const goToPreviousQuestion = () => {
    setState((prev) => ({
      ...prev,
      currentQuestionIndex: Math.max(prev.currentQuestionIndex - 1, 0),
    }));
  };

  const calculateScores = (): DiagnosticScore => {
    // Cada área tem 3 perguntas
    // Perguntas 1-3: Marketing
    // Perguntas 4-6: Commercial
    // Perguntas 7-9: Internationalization
    
    const marketingAnswers = state.answers.filter((a) => a.questionId >= 1 && a.questionId <= 3);
    const commercialAnswers = state.answers.filter((a) => a.questionId >= 4 && a.questionId <= 6);
    const internationalizationAnswers = state.answers.filter((a) => a.questionId >= 7 && a.questionId <= 9);

    const calculateAreaScore = (answers: Answer[]): number => {
      if (answers.length === 0) return 0;
      const sum = answers.reduce((acc, answer) => acc + answer.value, 0);
      // Score de 0 a 100 (valor médio * 20)
      return Math.round((sum / answers.length) * 20);
    };

    const scores: DiagnosticScore = {
      marketing: calculateAreaScore(marketingAnswers),
      commercial: calculateAreaScore(commercialAnswers),
      internationalization: calculateAreaScore(internationalizationAnswers),
    };

    setState((prev) => ({
      ...prev,
      scores,
    }));

    return scores;
  };

  const resetDiagnostic = () => {
    setState({
      answers: [],
      currentQuestionIndex: 0,
      scores: null,
    });
  };

  return (
    <DiagnosticContext.Provider
      value={{
        state,
        addAnswer,
        updateAnswer,
        goToNextQuestion,
        goToPreviousQuestion,
        calculateScores,
        resetDiagnostic,
      }}
    >
      {children}
    </DiagnosticContext.Provider>
  );
}

export function useDiagnostic() {
  const context = useContext(DiagnosticContext);
  if (context === undefined) {
    throw new Error('useDiagnostic must be used within a DiagnosticProvider');
  }
  return context;
}
