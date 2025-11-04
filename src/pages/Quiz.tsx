import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Progress } from '@/components/ui/progress';
import { Label } from '@/components/ui/label';
import { useDiagnostic } from '@/context/DiagnosticContext';
import { questions } from '@/data/questions';

const NPS_LABELS = {
  1: 'Muito Insatisfeito',
  2: 'Insatisfeito',
  3: 'Neutro',
  4: 'Satisfeito',
  5: 'Muito Satisfeito',
};

export default function Quiz() {
  const navigate = useNavigate();
  const { state, addAnswer, updateAnswer, goToNextQuestion, goToPreviousQuestion, calculateScores } = useDiagnostic();
  const currentQuestion = questions[state.currentQuestionIndex];
  const currentAnswer = state.answers.find((a) => a.questionId === currentQuestion.id);
  const progress = ((state.currentQuestionIndex + 1) / questions.length) * 100;
  const isLastQuestion = state.currentQuestionIndex === questions.length - 1;
  const isFirstQuestion = state.currentQuestionIndex === 0;

  const handleAnswerChange = (value: string) => {
    const numValue = parseInt(value, 10);
    if (currentAnswer) {
      updateAnswer(currentQuestion.id, numValue);
    } else {
      addAnswer(currentQuestion.id, numValue);
    }
  };

  const handleNext = () => {
    if (isLastQuestion) {
      calculateScores();
      navigate('/results');
    } else {
      goToNextQuestion();
    }
  };

  const handlePrevious = () => {
    if (!isFirstQuestion) {
      goToPreviousQuestion();
    }
  };

  useEffect(() => {
    if (state.currentQuestionIndex >= questions.length) {
      navigate('/');
    }
  }, [state.currentQuestionIndex, navigate]);

  return (
    <div className="min-h-screen bg-white px-4 py-8">
      <div className="max-w-3xl mx-auto space-y-4">
        <Button
          variant="ghost"
          onClick={() => navigate('/')}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar para home
        </Button>
        <Card className="w-full shadow-lg">
        <CardHeader className="space-y-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl md:text-2xl font-bold text-gray-900">
              Pergunta {state.currentQuestionIndex + 1} de {questions.length}
            </CardTitle>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="text-sm text-gray-600">{state.answers.length} respondidas</span>
            </div>
          </div>
          <Progress value={progress} className="h-2" />
        </CardHeader>
        <CardContent className="space-y-8 pt-6">
          <div className="space-y-2">
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900">
              {currentQuestion.text}
            </h2>
            <p className="text-sm text-gray-500">Selecione uma opção de 1 a 5</p>
          </div>

          <RadioGroup
            value={currentAnswer?.value.toString() || ''}
            onValueChange={handleAnswerChange}
            className="space-y-4"
          >
            {[1, 2, 3, 4, 5].map((value) => (
              <div 
                key={value} 
                onClick={() => handleAnswerChange(value.toString())}
                className="flex items-center space-x-3 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <RadioGroupItem value={value.toString()} id={`option-${value}`} />
                <Label
                  htmlFor={`option-${value}`}
                  className="flex-1 cursor-pointer flex items-center justify-between"
                >
                  <span className="text-lg font-medium text-gray-900">{value}</span>
                  <span className="text-sm text-gray-600">{NPS_LABELS[value as keyof typeof NPS_LABELS]}</span>
                </Label>
              </div>
            ))}
          </RadioGroup>

          <div className="flex gap-4 pt-4">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={isFirstQuestion}
              className="flex-1 md:flex-initial"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Anterior
            </Button>
            <Button
              onClick={handleNext}
              disabled={!currentAnswer}
              className="flex-1 md:flex-initial"
            >
              {isLastQuestion ? 'Ver Resultados' : 'Próxima'}
              {!isLastQuestion && <ArrowRight className="w-4 h-4 ml-2" />}
            </Button>
          </div>
        </CardContent>
        </Card>
      </div>
    </div>
  );
}
