import { useState } from 'react';
import { CheckCircle2, ArrowRight, BookOpen, Repeat, Clock } from 'lucide-react';
import { StepStatus, ActionType } from '../../types';
import StepSummary from './StepSummary';

interface FooterProps {
  stepStatus: StepStatus;
  onStatusChange: (status: StepStatus) => void;
  isReady: boolean;
  checklistCompleted: number;
  checklistTotal: number;
  hasUpload: boolean;
  coverageScore?: number;
}

export default function Footer({ 
  stepStatus, 
  onStatusChange,
  isReady,
  checklistCompleted,
  checklistTotal,
  hasUpload,
  coverageScore,
}: FooterProps) {
  const [_selectedAction, setSelectedAction] = useState<ActionType | null>(null);

  const handleAction = (action: ActionType) => {
    setSelectedAction(action);
    if (action === 'advance') {
      onStatusChange('submitted');
    } else if (action === 'reinforce') {
      // Активирует Quick Checks в колонке B
    }
  };

  const canSubmit = isReady && stepStatus !== 'submitted';

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg">
      <div className="px-4 py-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          {/* Левая часть: Индикатор готовности */}
          <div className="flex items-center gap-3">
            <div className={`flex items-center gap-2 ${isReady ? 'text-green-600' : 'text-gray-400'}`}>
              <CheckCircle2 className={`w-5 h-5 ${isReady ? '' : 'opacity-50'}`} />
              <span className="text-sm font-medium">
                {isReady ? 'Ready' : 'Not ready'}
              </span>
            </div>
            {stepStatus === 'submitted' && (
              <StepSummary
                checklistCompleted={checklistCompleted}
                checklistTotal={checklistTotal}
                fileUploaded={hasUpload}
                coverageScore={coverageScore}
              />
            )}
          </div>

          {/* Правая часть: Кнопки действий */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* Кнопка отложить (только на desktop) */}
            <button className="hidden md:flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              <Clock className="w-4 h-4" />
              <span>Отложить</span>
            </button>

            {/* Кнопка "Сдать lite-версию" */}
            {canSubmit && (
              <button className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors border border-gray-300">
                Сдать lite-версию
              </button>
            )}

            {/* Кнопки A/D/R */}
            <button
              onClick={() => handleAction('advance')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium min-h-[44px] transition-colors ${
                stepStatus === 'submitted'
                  ? 'bg-primary-600 text-white hover:bg-primary-700'
                  : 'border border-gray-300 text-gray-700 hover:bg-gray-100'
              }`}
            >
              <ArrowRight className="w-4 h-4" />
              <span>Advance</span>
            </button>
            <button
              onClick={() => handleAction('deepen')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium min-h-[44px] transition-colors ${
                stepStatus === 'submitted'
                  ? 'bg-purple-600 text-white hover:bg-purple-700'
                  : 'border border-gray-300 text-gray-700 hover:bg-gray-100'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Deepen</span>
            </button>
            <button
              onClick={() => handleAction('reinforce')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium min-h-[44px] transition-colors ${
                stepStatus === 'submitted'
                  ? 'bg-orange-600 text-white hover:bg-orange-700'
                  : 'border border-gray-300 text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Repeat className="w-4 h-4" />
              <span>Reinforce</span>
            </button>

            {/* Кнопка "Сдать" (до сдачи) */}
            <button
              onClick={() => onStatusChange('submitted')}
              disabled={!canSubmit}
              className={`px-8 py-3 rounded-lg font-medium text-sm min-h-[44px] transition-colors ${
                canSubmit
                  ? 'bg-primary-600 text-white hover:bg-primary-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Сдать
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

