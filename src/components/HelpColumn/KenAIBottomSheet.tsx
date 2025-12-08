import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import KenAIChat from './KenAIChat';
import ExamplesSection from './ExamplesSection';
import TemplatesSection from './TemplatesSection';
import QuickChecks from './QuickChecks';
import { StepStatus } from '../../types';

interface KenAIBottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  stepStatus: StepStatus;
}

export default function KenAIBottomSheet({ isOpen, onClose, stepStatus }: KenAIBottomSheetProps) {
  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startY, setStartY] = useState(0);
  const isReinforceMode = stepStatus === 'submitted';

  useEffect(() => {
    if (!isOpen) {
      setDragY(0);
    }
  }, [isOpen]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setStartY(e.touches[0].clientY);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const currentY = e.touches[0].clientY;
    const diff = currentY - startY;
    if (diff > 0) {
      setDragY(diff);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    if (dragY > 100) {
      onClose();
    } else {
      setDragY(0);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />
      
      {/* Bottom Sheet */}
      <div
        className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl shadow-2xl"
        style={{
          transform: `translateY(${dragY}px)`,
          transition: isDragging ? 'none' : 'transform 0.3s ease-out',
          maxHeight: '90vh',
        }}
      >
        {/* Drag Handle */}
        <div
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="flex flex-col items-center pt-3 pb-2 cursor-grab active:cursor-grabbing"
        >
          <div className="w-12 h-1.5 bg-gray-300 rounded-full mb-2" />
          <div className="flex items-center justify-between w-full px-4">
            <h3 className="text-lg font-semibold text-gray-900">KenAI</h3>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Chat + подсказки */}
        <div className="h-[calc(90vh-80px)] overflow-y-auto">
          <div className="px-4 pb-4">
            <KenAIChat isOpen={true} />
          </div>
          <div className="space-y-4 px-4 pb-6">
            <ExamplesSection />
            <TemplatesSection />
            {isReinforceMode && <QuickChecks />}
          </div>
        </div>
      </div>
    </div>
  );
}

