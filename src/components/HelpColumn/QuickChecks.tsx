import { useState } from 'react';
import { CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { QuickCheck } from '../../types';

const quickChecks: QuickCheck[] = [
  {
    id: '1',
    type: 'spot-the-issue',
    question: 'Найдите ошибку в формулировке:',
    options: [
      'Разработал систему автоматизации процессов, что сократило время обработки данных на 40%',
      'Работал над проектами, улучшал процессы',
      'Внедрил новую систему, которая помогла компании',
    ],
    correctAnswer: 'Работал над проектами, улучшал процессы',
    feedback: 'Правильно! Эта формулировка слишком общая, не содержит конкретных метрик и результатов.',
  },
  {
    id: '2',
    type: 'fix-it',
    question: 'Исправьте формулировку: "Участвовал в разработке продукта"',
    correctAnswer: 'Разработал ключевые функции продукта, которые увеличили конверсию на 25%',
    feedback: 'Отлично! Добавлены конкретные действия и количественные результаты.',
  },
  {
    id: '3',
    type: 'pick-the-best',
    question: 'Выберите лучший вариант для ATS-резюме:',
    options: [
      'Опытный разработчик с навыками программирования',
      'Senior Software Engineer с 5+ годами опыта в Python, React и Node.js, специализирующийся на full-stack разработке',
      'Разработчик',
    ],
    correctAnswer: 'Senior Software Engineer с 5+ годами опыта в Python, React и Node.js, специализирующийся на full-stack разработке',
    feedback: 'Верно! Этот вариант содержит конкретные технологии и опыт, что важно для ATS.',
  },
];

export default function QuickChecks() {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [showFeedback, setShowFeedback] = useState<Record<string, boolean>>({});

  const handleAnswer = (checkId: string, answer: string) => {
    setSelectedAnswers(prev => ({ ...prev, [checkId]: answer }));
    setShowFeedback(prev => ({ ...prev, [checkId]: true }));
  };

  const getCheckComponent = (check: QuickCheck) => {
    const selectedAnswer = selectedAnswers[check.id];
    const isCorrect = selectedAnswer === check.correctAnswer;
    const hasAnswered = !!selectedAnswer;

    switch (check.type) {
      case 'spot-the-issue':
        return (
          <div className="space-y-3">
            <p className="text-sm text-gray-700">{check.question}</p>
            <div className="space-y-2">
              {check.options?.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(check.id, option)}
                  disabled={hasAnswered}
                  className={`w-full text-left p-3 rounded-lg border-2 transition-all ${
                    hasAnswered && option === check.correctAnswer
                      ? 'border-red-500 bg-red-50'
                      : hasAnswered && option === selectedAnswer
                      ? 'border-gray-300 bg-gray-50'
                      : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'
                  } ${hasAnswered ? 'cursor-default' : 'cursor-pointer'}`}
                >
                  <div className="flex items-start gap-2">
                    {hasAnswered && option === check.correctAnswer && (
                      <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    )}
                    <span className="text-sm text-gray-900">{option}</span>
                  </div>
                </button>
              ))}
            </div>
            {showFeedback[check.id] && (
              <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-800">{check.feedback}</p>
              </div>
            )}
          </div>
        );

      case 'fix-it':
        return (
          <div className="space-y-3">
            <p className="text-sm text-gray-700">{check.question}</p>
            <textarea
              value={selectedAnswer || ''}
              onChange={(e) => setSelectedAnswers(prev => ({ ...prev, [check.id]: e.target.value }))}
              placeholder="Введите исправленную формулировку..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
              rows={3}
            />
            <button
              onClick={() => handleAnswer(check.id, selectedAnswer || '')}
              disabled={!selectedAnswer || hasAnswered}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium disabled:opacity-50"
            >
              Проверить
            </button>
            {showFeedback[check.id] && (
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-800 mb-2">{check.feedback}</p>
                <div className="mt-2 p-2 bg-white rounded border border-blue-200">
                  <p className="text-xs text-gray-600 mb-1">Рекомендуемый вариант:</p>
                  <p className="text-sm text-gray-900">{check.correctAnswer}</p>
                </div>
              </div>
            )}
          </div>
        );

      case 'pick-the-best':
        return (
          <div className="space-y-3">
            <p className="text-sm text-gray-700">{check.question}</p>
            <div className="space-y-2">
              {check.options?.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(check.id, option)}
                  disabled={hasAnswered}
                  className={`w-full text-left p-3 rounded-lg border-2 transition-all ${
                    hasAnswered && option === check.correctAnswer
                      ? 'border-green-500 bg-green-50'
                      : hasAnswered && option === selectedAnswer
                      ? 'border-red-500 bg-red-50'
                      : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'
                  } ${hasAnswered ? 'cursor-default' : 'cursor-pointer'}`}
                >
                  <div className="flex items-start gap-2">
                    {hasAnswered && option === check.correctAnswer && (
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    )}
                    {hasAnswered && option === selectedAnswer && option !== check.correctAnswer && (
                      <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    )}
                    <span className="text-sm text-gray-900">{option}</span>
                  </div>
                </button>
              ))}
            </div>
            {showFeedback[check.id] && (
              <div className={`p-3 rounded-lg border ${
                isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
              }`}>
                <p className={`text-sm ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
                  {check.feedback}
                </p>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Checks (Reinforce)</h3>
      
      <div className="space-y-6">
        {quickChecks.map((check) => (
          <div key={check.id} className="border border-gray-200 rounded-lg p-4 bg-white">
            <div className="mb-3">
              <span className="text-xs font-semibold text-primary-600 uppercase tracking-wide">
                {check.type === 'spot-the-issue' && 'Spot the Issue'}
                {check.type === 'fix-it' && 'Fix It'}
                {check.type === 'pick-the-best' && 'Pick the Best'}
              </span>
            </div>
            {getCheckComponent(check)}
          </div>
        ))}
      </div>
    </div>
  );
}

