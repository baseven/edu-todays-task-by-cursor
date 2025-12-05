import { useState, useRef, useEffect } from 'react';
import { Edit3, CheckCircle2, X } from 'lucide-react';
import { StepStatus, TextEditorState } from '../../types';

interface TextEditorProps {
  content: string;
  onChange: (content: string) => void;
  stepStatus: StepStatus;
}

export default function TextEditor({ content, onChange, stepStatus }: TextEditorProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const getEditorState = (): TextEditorState => {
    if (!content.trim()) return 'text-empty';
    if (content.length < 100) return 'text-draft';
    return 'text-ready';
  };

  const editorState = getEditorState();
  const isBlocked = stepStatus === 'pre-sprint';

  const getBorderColor = () => {
    if (isFocused) return 'border-primary-500';
    switch (editorState) {
      case 'text-ready':
        return 'border-green-300';
      case 'text-draft':
        return 'border-yellow-300';
      default:
        return 'border-gray-300';
    }
  };

  // На mobile разворачиваем в почти полноэкранный режим при фокусе
  useEffect(() => {
    if (isFocused && window.innerWidth < 1024) {
      setIsFullscreen(true);
    } else if (!isFocused) {
      setIsFullscreen(false);
    }
  }, [isFocused]);

  return (
    <div className={`bg-white rounded-lg border-2 border-gray-200 overflow-hidden transition-all ${
      isFullscreen ? 'fixed inset-4 z-50 lg:relative lg:inset-0' : ''
    }`}>
      <div className="flex items-center justify-between px-4 py-2 bg-gray-50 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <Edit3 className="w-4 h-4 text-gray-500" />
          <span className="text-sm font-medium text-gray-700">Редактор</span>
        </div>
        <div className="flex items-center gap-3">
          {editorState === 'text-ready' && (
            <div className="flex items-center gap-1 text-xs text-green-600">
              <CheckCircle2 className="w-3 h-3" />
              <span>Готово</span>
            </div>
          )}
          {isFullscreen && (
            <button
              onClick={() => {
                setIsFocused(false);
                textareaRef.current?.blur();
              }}
              className="p-1 hover:bg-gray-200 rounded transition-colors"
              aria-label="Close fullscreen"
            >
              <X className="w-4 h-4 text-gray-600" />
            </button>
          )}
        </div>
      </div>

      <div className="relative">
        <textarea
          ref={textareaRef}
          value={content}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          disabled={isBlocked}
          placeholder="Начните вводить текст здесь... KenAI поможет с формулировками и предложит улучшения."
          className={`w-full min-h-[300px] p-4 resize-none focus:outline-none transition-colors ${
            isBlocked ? 'bg-gray-50 cursor-not-allowed' : 'bg-white'
          } ${getBorderColor()}`}
        />

        {/* Подсказки KenAI (имитация) */}
        {content.length > 0 && !isBlocked && (
          <div className="absolute bottom-4 right-4 flex gap-2">
            <div className="px-3 py-1.5 bg-primary-50 border border-primary-200 rounded-lg text-xs text-primary-700">
              KenAI: Добавьте количественные метрики
            </div>
          </div>
        )}
      </div>

      {/* Статус редактора */}
      <div className="px-4 py-2 bg-gray-50 border-t border-gray-200">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>
            {editorState === 'text-empty' && 'Пусто'}
            {editorState === 'text-draft' && 'Черновик'}
            {editorState === 'text-ready' && 'Готово к проверке'}
          </span>
          <span>{content.length} символов</span>
        </div>
      </div>
    </div>
  );
}

