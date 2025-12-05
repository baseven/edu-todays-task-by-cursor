import { X, AlertCircle, CheckCircle2 } from 'lucide-react';
import { StepStatus } from '../../types';

interface NudgeBannerProps {
  stepStatus: StepStatus;
  onClose: () => void;
}

export default function NudgeBanner({ stepStatus, onClose }: NudgeBannerProps) {
  if (stepStatus === 'finished') {
    return (
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-blue-900 mb-1">
              Спринт завершён
            </p>
            <p className="text-sm text-blue-800">
              Осталось загрузить результат и нажать "Сдать"
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-blue-100 rounded transition-colors"
          >
            <X className="w-4 h-4 text-blue-600" />
          </button>
        </div>
      </div>
    );
  }

  if (stepStatus === 'rescue') {
    return (
      <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-orange-900 mb-1">
              Режим восстановления
            </p>
            <p className="text-sm text-orange-800">
              Сделайте минимум за 15 минут: обновите один пункт опыта работы
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-orange-100 rounded transition-colors"
          >
            <X className="w-4 h-4 text-orange-600" />
          </button>
        </div>
      </div>
    );
  }

  return null;
}

