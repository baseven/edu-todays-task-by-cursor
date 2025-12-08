import { useState, useEffect } from 'react';
import { CheckCircle2, Circle, Minus } from 'lucide-react';
import { StepStatus, ChecklistItem, ChecklistItemStatus } from '../../types';

interface ChecklistProps {
  stepStatus: StepStatus;
  onProgressChange?: (completed: number, total: number) => void;
}

const initialItems: ChecklistItem[] = [
  { id: '1', text: 'Выбрать 2-3 наиболее релевантных опыта работы', status: 'checked', verifiedByAI: true },
  { id: '2', text: 'Для каждого опыта определить ключевые достижения', status: 'partially_checked' },
  { id: '3', text: 'Сформулировать описание по структуре STAR', status: 'unchecked' },
  { id: '4', text: 'Добавить ключевые слова из описания вакансии', status: 'unchecked' },
  { id: '5', text: 'Проверить соответствие формату ATS', status: 'unchecked' },
  { id: '6', text: 'Убедиться в отсутствии графических элементов', status: 'unchecked' },
  { id: '7', text: 'Провести финальную проверку с KenAI', status: 'unchecked' },
];

export default function Checklist({ stepStatus: _stepStatus, onProgressChange }: ChecklistProps) {
  const [items, setItems] = useState<ChecklistItem[]>(initialItems);
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const toggleItem = (id: string) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const nextStatus: ChecklistItemStatus = 
          item.status === 'unchecked' ? 'checked' :
          item.status === 'checked' ? 'unchecked' :
          'checked';
        return { ...item, status: nextStatus };
      }
      return item;
    }));
  };

  const getStatusIcon = (status: ChecklistItemStatus) => {
    switch (status) {
      case 'checked':
        return <CheckCircle2 className="w-5 h-5 text-green-600" />;
      case 'partially_checked':
        return <Minus className="w-5 h-5 text-yellow-600" />;
      default:
        return <Circle className="w-5 h-5 text-gray-300" />;
    }
  };

  const completedCount = items.filter(i => i.status === 'checked').length;
  const totalCount = items.length;

  useEffect(() => {
    onProgressChange?.(completedCount, totalCount);
  }, [completedCount, totalCount, onProgressChange]);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const toggleExpand = (id: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Чек-лист</h2>
        <span className="text-sm text-gray-600">
          {completedCount} / {totalCount}
        </span>
      </div>

      <div className="space-y-3">
        {items.map((item) => {
          const isExpanded = expandedItems.has(item.id);
          const shouldShowDetails = !isMobile || isExpanded;

          return (
            <div
              key={item.id}
              className="border border-gray-200 rounded-lg overflow-hidden"
            >
              <label className="flex items-start gap-3 p-3 hover:bg-gray-50 cursor-pointer transition-colors group">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    toggleItem(item.id);
                  }}
                  className="mt-0.5 flex-shrink-0"
                >
                  {getStatusIcon(item.status)}
                </button>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className={`text-sm ${
                      item.status === 'checked' ? 'text-gray-500 line-through' : 'text-gray-900'
                    }`}>
                      {item.text}
                    </span>
                    {isMobile && (
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          toggleExpand(item.id);
                        }}
                        className="ml-2 text-gray-400 hover:text-gray-600"
                      >
                        {isExpanded ? '−' : '+'}
                      </button>
                    )}
                  </div>
                  {shouldShowDetails && item.verifiedByAI && (
                    <span className="mt-1 block text-xs text-primary-600 font-medium">
                      ✓ Verified by KenAI
                    </span>
                  )}
                </div>
              </label>
            </div>
          );
        })}
      </div>
    </div>
  );
}

