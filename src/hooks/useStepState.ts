import { useState, useEffect } from 'react';
import { StepStatus } from '../types';

export function useStepState(initialStatus: StepStatus) {
  const [status, setStatus] = useState<StepStatus>(initialStatus);
  const [showNudge, setShowNudge] = useState(false);

  useEffect(() => {
    // Логика для различных состояний
    switch (status) {
      case 'pre-sprint':
        // Обратный отсчёт до начала спринта
        break;
      case 'active':
        // Таймер идёт, все элементы активны
        setShowNudge(false);
        break;
      case 'finished':
        // Таймер остановлен, показываем нудж
        setShowNudge(true);
        break;
      case 'submitted':
        // Показываем сводку, активируем A/D/R
        setShowNudge(false);
        break;
      case 'rescue':
        // Упрощённый интерфейс
        setShowNudge(true);
        break;
    }
  }, [status]);

  return {
    status,
    setStatus,
    showNudge,
  };
}

