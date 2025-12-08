import { useState, useEffect, useMemo } from 'react';
import Header from './Header/Header';
import TaskColumn from './TaskColumn/TaskColumn';
import HelpColumn from './HelpColumn/HelpColumn';
import Footer from './Footer/Footer';
import KenAIBottomSheet from './HelpColumn/KenAIBottomSheet';
import LeftNav from './LeftNav';
import { StepStatus } from '../types';

interface TodayTaskPageProps {
  stepStatus: StepStatus;
  stepType: 'sprint' | 'microstep';
  onStatusChange: (status: StepStatus) => void;
}

export default function TodayTaskPage({ stepStatus, stepType, onStatusChange }: TodayTaskPageProps) {
  const [isKenAIOpen, setIsKenAIOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [checklistProgress, setChecklistProgress] = useState({ completed: 0, total: 0 });
  const [hasUpload, setHasUpload] = useState(false);

  // Определяем мобильный режим
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const isReady = useMemo(() => {
    if (!checklistProgress.total) return false;
    const checklistDone = checklistProgress.completed === checklistProgress.total;
    return checklistDone && hasUpload;
  }, [checklistProgress, hasUpload]);

  const coverageScore = useMemo(() => {
    if (!checklistProgress.total) return 0;
    const base = (checklistProgress.completed / checklistProgress.total) * 70;
    const uploadBonus = hasUpload ? 30 : 0;
    return Math.min(100, Math.round(base + uploadBonus));
  }, [checklistProgress, hasUpload]);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <LeftNav />

      <div className="flex min-h-screen flex-1 flex-col">
        {/* Фиксированный Header */}
        <Header 
          stepStatus={stepStatus}
          stepType={stepType}
          onKenAIClick={() => setIsKenAIOpen(!isKenAIOpen)}
        />

        {/* Основная область */}
        <div className="flex flex-1 overflow-hidden px-4 pt-20 pb-24 lg:px-6">
          <div className="flex w-full gap-4 overflow-hidden lg:gap-6">
            {/* Колонка A - Задача */}
            <div className="flex-1 overflow-y-auto scrollbar-hide lg:flex-[2]">
              <TaskColumn 
                stepStatus={stepStatus} 
                onChecklistChange={(completed, total) => setChecklistProgress({ completed, total })}
                onUploadChange={setHasUpload}
              />

              {/* Mobile/Tablet: подсказки и шаблоны остаются на том же экране */}
              {isMobile && (
                <div className="mt-4">
                  <HelpColumn 
                    stepStatus={stepStatus}
                    isKenAIOpen={false}
                    showOnlyExamples
                  />
                </div>
              )}
            </div>

            {/* Колонка B - KenAI и подсказки (desktop) */}
            <div className="hidden w-[360px] flex-col overflow-y-auto border-l border-gray-200 lg:flex xl:w-[400px]">
              <HelpColumn 
                stepStatus={stepStatus}
                isKenAIOpen={isKenAIOpen}
              />
            </div>
          </div>
        </div>

        {/* Фиксированный Footer */}
        <Footer 
          stepStatus={stepStatus}
          onStatusChange={onStatusChange}
          isReady={isReady}
          checklistCompleted={checklistProgress.completed}
          checklistTotal={checklistProgress.total}
          hasUpload={hasUpload}
          coverageScore={coverageScore}
        />
      </div>

      {/* Mobile: Bottom Sheet для KenAI */}
      {isMobile && (
        <KenAIBottomSheet 
          isOpen={isKenAIOpen}
          onClose={() => setIsKenAIOpen(false)}
          stepStatus={stepStatus}
        />
      )}
    </div>
  );
}

