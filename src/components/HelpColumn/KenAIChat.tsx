import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User } from 'lucide-react';
import { KenAIMessage } from '../../types';

interface KenAIChatProps {
  isOpen: boolean;
}

const initialMessages: KenAIMessage[] = [
  {
    id: '1',
    role: 'assistant',
    content: 'Привет! Я KenAI, твой помощник. Я знаю контекст твоего трека и текущего шага. Чем могу помочь?',
    timestamp: new Date(),
  },
];

export default function KenAIChat({ isOpen }: KenAIChatProps) {
  const [messages, setMessages] = useState<KenAIMessage[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: KenAIMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Имитация ответа KenAI (в реальности будет API-вызов)
    await new Promise(resolve => setTimeout(resolve, 1000));

    const aiResponse: KenAIMessage = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: `Это пример ответа KenAI на ваш вопрос: "${inputValue}". В реальной версии здесь будет контекстный ответ, основанный на вашем треке, текущем шаге и артефактах.`,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, aiResponse]);
    setIsLoading(false);
  };

  const handleInsertToEditor = (content: string) => {
    window.dispatchEvent(new CustomEvent('insert-text', { detail: { content } }));
  };

  if (!isOpen) {
    return (
      <div className="text-center py-8 text-gray-500 text-sm">
        Нажмите на иконку KenAI в header, чтобы открыть чат
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[500px] border border-gray-200 rounded-lg bg-white overflow-hidden">
      {/* Заголовок чата */}
      <div className="px-4 py-3 bg-primary-50 border-b border-gray-200 flex items-center gap-2">
        <Bot className="w-5 h-5 text-primary-600" />
        <h3 className="text-sm font-semibold text-gray-900">KenAI</h3>
        <span className="ml-auto text-xs text-gray-500">Контекстный помощник</span>
      </div>

      {/* Сообщения */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${
              message.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {message.role === 'assistant' && (
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
                <Bot className="w-4 h-4 text-primary-600" />
              </div>
            )}
            
            <div
              className={`max-w-[80%] rounded-lg px-4 py-2 ${
                message.role === 'user'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-900'
              }`}
            >
              <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              {message.role === 'assistant' && (
                <button
                  onClick={() => handleInsertToEditor(message.content)}
                  className="mt-2 text-xs text-primary-600 hover:text-primary-700 underline"
                >
                  Вставить в текст
                </button>
              )}
            </div>

            {message.role === 'user' && (
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                <User className="w-4 h-4 text-gray-600" />
              </div>
            )}
          </div>
        ))}
        
        {isLoading && (
          <div className="flex gap-3 justify-start">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
              <Bot className="w-4 h-4 text-primary-600" />
            </div>
            <div className="bg-gray-100 rounded-lg px-4 py-2">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Поле ввода */}
      <div className="px-4 py-3 border-t border-gray-200 bg-white">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Задайте вопрос KenAI..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={!inputValue.trim() || isLoading}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

