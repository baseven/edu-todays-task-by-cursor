import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { ExampleCard } from '../../types';

const examples: ExampleCard[] = [
  {
    id: '1',
    title: 'Формулировка опыта работы',
    before: 'Работал над проектами, улучшал процессы.',
    after: 'Разработал и внедрил систему автоматизации процессов, что сократило время обработки данных на 40% и повысило точность на 15%.',
    description: 'Добавлены количественные метрики и конкретные результаты',
  },
  {
    id: '2',
    title: 'Использование ключевых слов',
    before: 'Управлял командой разработчиков.',
    after: 'Руководил cross-functional командой из 5 разработчиков, применяя Agile-методологии (Scrum, Kanban) для доставки продуктов.',
    description: 'Включены релевантные ключевые слова для ATS',
  },
  {
    id: '3',
    title: 'STAR-структура',
    before: 'Участвовал в запуске нового продукта.',
    after: 'Ситуация: Необходимо было запустить новый продукт за 3 месяца. Задача: Координировать работу команды из 8 человек. Действие: Внедрил ежедневные стендапы и двухнедельные спринты. Результат: Продукт запущен в срок, получено 95% положительных отзывов от первых пользователей.',
    description: 'Полная структура STAR с конкретными деталями',
  },
];

export default function ExamplesSection() {
  const [expandedCards, setExpandedCards] = useState<Set<string>>(new Set());

  const toggleCard = (id: string) => {
    const newExpanded = new Set(expandedCards);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedCards(newExpanded);
  };

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Примеры "до/после"</h3>
      
      <div className="space-y-3">
        {examples.map((example) => {
          const isExpanded = expandedCards.has(example.id);
          
          return (
            <div
              key={example.id}
              className="border border-gray-200 rounded-lg overflow-hidden bg-white"
            >
              <button
                onClick={() => toggleCard(example.id)}
                className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <span className="text-sm font-medium text-gray-900">{example.title}</span>
                {isExpanded ? (
                  <ChevronUp className="w-4 h-4 text-gray-500" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                )}
              </button>
              
              {isExpanded && (
                <div className="px-4 pb-4 space-y-4 border-t border-gray-200">
                  <div>
                    <div className="text-xs font-semibold text-red-600 mb-2">До:</div>
                    <p className="text-sm text-gray-700 bg-red-50 p-3 rounded border border-red-100">
                      {example.before}
                    </p>
                  </div>
                  
                  <div>
                    <div className="text-xs font-semibold text-green-600 mb-2">После:</div>
                    <p className="text-sm text-gray-700 bg-green-50 p-3 rounded border border-green-100">
                      {example.after}
                    </p>
                  </div>
                  
                  {example.description && (
                    <p className="text-xs text-gray-500 italic">{example.description}</p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

