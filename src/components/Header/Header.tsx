import { useState, useEffect } from 'react';
import { Clock, Play, Pause, Bot } from 'lucide-react';
import { StepStatus, StepType } from '../../types';

interface HeaderProps {
  stepStatus: StepStatus;
  stepType: StepType;
  onKenAIClick: () => void;
}

export default function Header({ stepStatus, stepType, onKenAIClick }: HeaderProps) {
  const [timerRunning, setTimerRunning] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0); // в секундах
  const [timeRemaining, setTimeRemaining] = useState(45 * 60); // 45 минут для спринта

  useEffect(() => {
    let interval: number | undefined;
    if (timerRunning && stepStatus === 'active') {
      interval = setInterval(() => {
        setTimeElapsed(prev => prev + 1);
        setTimeRemaining(prev => Math.max(0, prev - 1));
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerRunning, stepStatus]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progressSteps = 3; // выполнено шагов
  const totalSteps = 7; // всего шагов

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="px-4 py-3">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          {/* Левая часть: Навигация */}
          <div className="flex items-center gap-4 min-w-0 flex-1">
            <div className="text-sm font-semibold text-gray-900 truncate">
              Job-Ready Profile
            </div>
            <div className="text-sm text-gray-600 hidden sm:inline">
              Week 1
            </div>
            <div className="text-sm text-gray-600 truncate">
              Sprint 1 — ATS Resume
            </div>
          </div>

          {/* Центральная часть: Таймер (только для спринтов) */}
          {stepType === 'sprint' && (
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-gray-500" />
              {stepStatus === 'pre-sprint' ? (
                <span className="text-sm text-gray-600">
                  Starts in {formatTime(timeRemaining)}
                </span>
              ) : (
                <>
                  <button
                    onClick={() => setTimerRunning(!timerRunning)}
                    className="p-1 hover:bg-gray-100 rounded transition-colors"
                    aria-label={timerRunning ? 'Pause' : 'Start'}
                  >
                    {timerRunning ? (
                      <Pause className="w-4 h-4 text-gray-700" />
                    ) : (
                      <Play className="w-4 h-4 text-gray-700" />
                    )}
                  </button>
                  <span className="text-sm font-mono text-gray-900 min-w-[60px]">
                    {formatTime(timeElapsed)}
                  </span>
                </>
              )}
            </div>
          )}

          {/* Правая часть: Прогресс и KenAI */}
          <div className="flex items-center gap-4">
            {/* Прогресс недели */}
            <div className="hidden md:flex items-center gap-2">
              <div className="text-xs text-gray-600">
                {progressSteps} / {totalSteps}
              </div>
              <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary-600 transition-all"
                  style={{ width: `${(progressSteps / totalSteps) * 100}%` }}
                />
              </div>
            </div>

            {/* Компактный прогресс для mobile */}
            <div className="md:hidden flex items-center gap-1">
              <div className="text-xs text-gray-600">
                {progressSteps}/{totalSteps}
              </div>
              <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary-600 transition-all"
                  style={{ width: `${(progressSteps / totalSteps) * 100}%` }}
                />
              </div>
            </div>

            {/* Иконка KenAI */}
            <button
              onClick={onKenAIClick}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative"
              aria-label="Open KenAI"
            >
              <Bot className="w-5 h-5 text-primary-600" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-green-500 rounded-full border-2 border-white" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

