import { useState, useEffect } from 'react';
import Header from './Header/Header';
import TaskColumn from './TaskColumn/TaskColumn';
import HelpColumn from './HelpColumn/HelpColumn';
import Footer from './Footer/Footer';
import KenAIBottomSheet from './HelpColumn/KenAIBottomSheet';
import { StepStatus } from '../types';

interface TodayTaskPageProps {
  stepStatus: StepStatus;
  stepType: 'sprint' | 'microstep';
  onStatusChange: (status: StepStatus) => void;
}

export default function TodayTaskPage({ stepStatus, stepType, onStatusChange }: TodayTaskPageProps) {
  const [activeTab, setActiveTab] = useState<'task' | 'examples' | 'kenai'>('task');
  const [isKenAIOpen, setIsKenAIOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Определяем мобильный режим
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Фиксированный Header */}
      <Header 
        stepStatus={stepStatus}
        stepType={stepType}
        onKenAIClick={() => setIsKenAIOpen(!isKenAIOpen)}
      />

      {/* Основная область - Desktop: 2 колонки, Mobile: табы */}
      <div className="flex-1 flex overflow-hidden pt-16 pb-20">
        {/* Desktop Layout: 2 колонки */}
        <div className="hidden lg:flex flex-1 overflow-hidden">
          {/* Колонка A - Задача (шире) */}
          <div className="flex-[2] overflow-y-auto scrollbar-hide">
            <TaskColumn stepStatus={stepStatus} />
          </div>

          {/* Колонка B - Помощь (уже) */}
          <div className="flex-1 border-l border-gray-200 overflow-y-auto scrollbar-hide">
            <HelpColumn 
              stepStatus={stepStatus}
              isKenAIOpen={isKenAIOpen}
            />
          </div>
        </div>

        {/* Mobile Layout: табы */}
        <div className="lg:hidden flex-1 flex flex-col overflow-hidden">
          {/* Табы для переключения */}
          <div className="flex border-b border-gray-200 bg-white">
            <button
              onClick={() => setActiveTab('task')}
              className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === 'task'
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Задача
            </button>
            <button
              onClick={() => setActiveTab('examples')}
              className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === 'examples'
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Примеры
            </button>
            <button
              onClick={() => setActiveTab('kenai')}
              className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === 'kenai'
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              KenAI
            </button>
          </div>

          {/* Контент табов */}
          <div className="flex-1 overflow-y-auto scrollbar-hide">
            {activeTab === 'task' && <TaskColumn stepStatus={stepStatus} />}
            {activeTab === 'examples' && (
              <div className="p-4">
                <HelpColumn stepStatus={stepStatus} isKenAIOpen={false} showOnlyExamples />
              </div>
            )}
            {activeTab === 'kenai' && (
              <div className="p-4">
                <HelpColumn stepStatus={stepStatus} isKenAIOpen={true} showOnlyKenAI />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Фиксированный Footer */}
      <Footer 
        stepStatus={stepStatus}
        onStatusChange={onStatusChange}
      />

      {/* Mobile: Bottom Sheet для KenAI */}
      {isMobile && (
        <KenAIBottomSheet 
          isOpen={isKenAIOpen}
          onClose={() => setIsKenAIOpen(false)}
        />
      )}
    </div>
  );
}

