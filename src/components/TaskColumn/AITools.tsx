import { useState } from 'react';
import { Sparkles, FileText, CheckCircle2, Zap } from 'lucide-react';

interface AIToolsProps {
  editorContent: string;
  onContentChange: (content: string) => void;
}

export default function AITools({ editorContent, onContentChange }: AIToolsProps) {
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAIAction = async (action: string) => {
    setActiveTool(action);
    setIsLoading(true);
    
    // Имитация AI-обработки
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsLoading(false);
    
    // Примеры результатов (в реальности будут от API)
    if (action === 'rewrite') {
      onContentChange(editorContent + '\n\n[Переписанный текст от KenAI]');
    } else if (action === 'generate-options') {
      // Показать модальное окно с вариантами
    }
  };

  const tools = [
    {
      id: 'rewrite',
      label: 'Rewrite',
      icon: Sparkles,
      description: 'Переписать выделенный текст',
    },
    {
      id: 'generate-options',
      label: 'Generate Options',
      icon: FileText,
      description: '3 альтернативы',
    },
    {
      id: 'coverage-check',
      label: 'Coverage Check',
      icon: CheckCircle2,
      description: 'Проверка покрытия чек-листа',
    },
    {
      id: 'quality-check',
      label: 'Quality Check',
      icon: Zap,
      description: 'Оценка качества',
    },
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">AI-инструменты KenAI</h3>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {tools.map((tool) => {
          const Icon = tool.icon;
          const isActive = activeTool === tool.id;
          
          return (
            <button
              key={tool.id}
              onClick={() => handleAIAction(tool.id)}
              disabled={isLoading || !editorContent.trim()}
              className={`flex flex-col items-center gap-2 p-3 rounded-lg border transition-all ${
                isActive
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'
              } ${
                isLoading || !editorContent.trim()
                  ? 'opacity-50 cursor-not-allowed'
                  : 'cursor-pointer'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-primary-600' : 'text-gray-600'}`} />
              <div className="text-center">
                <div className="text-xs font-medium text-gray-900">{tool.label}</div>
                <div className="text-xs text-gray-500 mt-0.5">{tool.description}</div>
              </div>
              {isLoading && isActive && (
                <div className="w-4 h-4 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
              )}
            </button>
          );
        })}
      </div>

      {/* Результаты AI (пример) */}
      {activeTool === 'coverage-check' && !isLoading && (
        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-sm text-green-800">
            ✓ Покрытие чек-листа: 85% (6 из 7 пунктов выполнено)
          </p>
        </div>
      )}
    </div>
  );
}

