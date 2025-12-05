import { useState } from 'react';
import { ChevronDown, ChevronUp, Copy } from 'lucide-react';
import { Template } from '../../types';

const templates: Template[] = [
  {
    id: 'star',
    title: 'STAR-структура',
    content: 'Ситуация: [Опишите контекст]\nЗадача: [Что нужно было сделать]\nДействие: [Что вы сделали]\nРезультат: [Какие результаты достигнуты]',
    structure: 'Формула для описания опыта работы',
  },
  {
    id: 'headline',
    title: 'Формула headline',
    content: '[Должность] с опытом [X лет] в [область], специализирующийся на [навык 1], [навык 2], [навык 3]',
    structure: 'Шаблон для заголовка резюме',
  },
  {
    id: 'ats-format',
    title: 'ATS-формат',
    content: '• Используйте простые шрифты (Arial, Calibri)\n• Избегайте таблиц и графики\n• Используйте стандартные разделы\n• Добавляйте ключевые слова из вакансии',
    structure: 'Рекомендации по форматированию',
  },
];

export default function TemplatesSection() {
  const [expandedTemplates, setExpandedTemplates] = useState<Set<string>>(new Set());

  const toggleTemplate = (id: string) => {
    const newExpanded = new Set(expandedTemplates);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedTemplates(newExpanded);
  };

  const handleInsertTemplate = (content: string) => {
    // В реальности это будет отправлять контент в редактор через контекст или пропсы
    console.log('Insert template:', content);
    // Можно использовать событие или callback
    window.dispatchEvent(new CustomEvent('insert-template', { detail: { content } }));
  };

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Шаблоны</h3>
      
      <div className="space-y-3">
        {templates.map((template) => {
          const isExpanded = expandedTemplates.has(template.id);
          
          return (
            <div
              key={template.id}
              className="border border-gray-200 rounded-lg overflow-hidden bg-white"
            >
              <div className="flex items-center justify-between">
                <button
                  onClick={() => toggleTemplate(template.id)}
                  className="flex-1 px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors text-left"
                >
                  <div>
                    <span className="text-sm font-medium text-gray-900">{template.title}</span>
                    {template.structure && (
                      <p className="text-xs text-gray-500 mt-0.5">{template.structure}</p>
                    )}
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-gray-500 ml-2" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-500 ml-2" />
                  )}
                </button>
              </div>
              
              {isExpanded && (
                <div className="px-4 pb-4 border-t border-gray-200">
                  <div className="mt-3 p-3 bg-gray-50 rounded border border-gray-200">
                    <pre className="text-xs text-gray-700 whitespace-pre-wrap font-sans">
                      {template.content}
                    </pre>
                  </div>
                  <button
                    onClick={() => handleInsertTemplate(template.content)}
                    className="mt-3 w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium"
                  >
                    <Copy className="w-4 h-4" />
                    <span>Вставить в редактор</span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

