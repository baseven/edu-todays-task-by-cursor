import { StepStatus } from '../../types';

interface TaskDescriptionProps {
  stepStatus: StepStatus;
}

export default function TaskDescription({ stepStatus }: TaskDescriptionProps) {
  const isBlocked = stepStatus === 'pre-sprint' || stepStatus === 'rescue';

  return (
    <div className={`bg-white rounded-lg border border-gray-200 p-6 ${isBlocked ? 'opacity-60' : ''}`}>
      <h1 className="text-2xl font-bold text-gray-900 mb-3">
        Обновить блок опыта в резюме под ATS
      </h1>
      
      <p className="text-gray-700 mb-4 leading-relaxed">
        Обновите раздел опыта работы в вашем резюме, оптимизировав его под системы 
        автоматического отслеживания кандидатов (ATS). Используйте ключевые слова из 
        описания вакансии и структурируйте информацию по принципу STAR.
      </p>

      {stepStatus === 'pre-sprint' && (
        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            Спринт начнётся через несколько минут. Вы можете начать раньше.
          </p>
          <button className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
            Начать раньше
          </button>
        </div>
      )}

      {stepStatus === 'rescue' && (
        <div className="mt-4 p-4 bg-orange-50 border border-orange-200 rounded-lg">
          <p className="text-sm text-orange-800 font-medium mb-2">
            Режим восстановления
          </p>
          <p className="text-sm text-orange-700">
            Сделайте минимум за 15 минут: обновите один пункт опыта работы.
          </p>
        </div>
      )}

      {/* Краткие примеры/подсказки */}
      <div className="mt-4 space-y-2">
        <div className="text-sm text-gray-600">
          <strong>Пример формулировки:</strong> "Разработал и внедрил систему автоматизации, 
          что сократило время обработки данных на 40%"
        </div>
      </div>
    </div>
  );
}

