# Детальное описание UI страницы "Today's Task"

## 1. Общий Layout

### Desktop (≥1024px)

Страница состоит из трёх фиксированных зон:

1. **Header** (фиксированный сверху, высота ~64px)
   - Всегда виден при скролле
   - Белый фон, тень снизу
   - Z-index: 50

2. **Основная область** (flex-1, overflow-y-auto)
   - Двухколоночный layout:
     - **Колонка A (flex-[2])**: Задача — основная рабочая зона, визуально доминирует
     - **Колонка B (flex-1)**: Помощь — вспомогательный блок, уже колонки A
   - Разделитель между колонками (border-l)
   - Каждая колонка имеет собственный вертикальный скролл

3. **Footer** (фиксированный снизу, высота ~80px)
   - Всегда виден внизу экрана
   - Белый фон, тень сверху
   - Z-index: 50

### Mobile (<1024px)

1. **Header** (фиксированный сверху, компактный)
   - Сокращённая информация
   - Мини-прогресс бар
   - Иконка KenAI

2. **Основная область** (flex-1)
   - **Табы** для переключения:
     - Tab 1: "Задача"
     - Tab 2: "Примеры"
     - Tab 3: "KenAI"
   - Активный таб подсвечен (border-b-2, primary-600)
   - Контент таба в overflow-y-auto

3. **Footer** (фиксированный снизу)
   - Крупные кнопки (min-h-[44px])
   - Адаптивная компоновка

---

## 2. Header (фиксированный верхний бар)

### Структура (слева направо)

#### Левая часть: Навигация
- **Название трека**: "Job-Ready Profile" (text-sm, font-semibold, text-gray-900)
- **Текущая неделя**: "Week 1" (text-sm, text-gray-600, hidden на очень маленьких экранах)
- **Название шага**: "Sprint 1 — ATS Resume" (text-sm, text-gray-600, truncate)

#### Центральная часть: Таймер (только для спринтов)
- Иконка Clock (w-4 h-4, text-gray-500)
- **Pre-sprint**: "Starts in MM:SS" (text-sm, text-gray-600)
- **Active/Finished**: 
  - Кнопка Play/Pause (p-1, hover:bg-gray-100)
  - Время MM:SS (font-mono, min-w-[60px])

#### Правая часть: Прогресс и KenAI
- **Прогресс недели**:
  - Desktop: "X / Y" + прогресс-бар (w-24 h-2, bg-gray-200, primary-600 fill)
  - Mobile: "X/Y" + мини-бар (w-16 h-1.5)
- **Иконка KenAI**:
  - Bot иконка (w-5 h-5, text-primary-600)
  - Зелёная точка (w-2 h-2, bg-green-500) — индикатор активности
  - Hover: bg-gray-100

### Поведение
- Всегда зафиксирован сверху
- На мобильном: компактный вид, без горизонтального скролла
- Клик на KenAI открывает чат (в колонке B на desktop, bottom sheet на mobile)

---

## 3. Колонка A — «Задача» (основная рабочая зона)

### 3.1. Описание задачи

**Визуал:**
- Белая карточка (bg-white, rounded-lg, border border-gray-200)
- Padding: p-6
- Заголовок: text-2xl, font-bold, text-gray-900
- Описание: text-gray-700, leading-relaxed

**Состояния:**
- **Pre-sprint**: opacity-60, баннер с кнопкой "Начать раньше"
- **Rescue**: баннер оранжевый с упрощённым описанием
- **Active/Finished**: обычное состояние

**Дополнительно:**
- Краткие примеры/подсказки (text-sm, text-gray-600)

### 3.2. Чек-лист

**Визуал:**
- Белая карточка с заголовком и счётчиком
- Заголовок: "Чек-лист" (text-lg, font-semibold)
- Счётчик: "X / Y" (text-sm, text-gray-600)

**Элементы списка:**
- Каждый пункт: label с hover:bg-gray-50
- Чекбокс-иконка:
  - `checked`: CheckCircle2 (w-5 h-5, text-green-600)
  - `partially_checked`: Minus (w-5 h-5, text-yellow-600)
  - `unchecked`: Circle (w-5 h-5, text-gray-300)
- Текст пункта:
  - Checked: text-gray-500, line-through
  - Unchecked: text-gray-900
- "Verified by KenAI": text-xs, text-primary-600, font-medium

**Mobile:**
- Аккордеон: каждый пункт в border, кнопка "+"/"−" для раскрытия
- Детали (verified by AI) показываются только в раскрытом состоянии

### 3.3. Рабочая текстовая зона (Editor)

**Визуал:**
- Белая карточка с border-2
- Заголовок: "Редактор" (px-4 py-2, bg-gray-50, border-b)
- Иконка Edit3 + текст
- Статус "Готово" (если text-ready): CheckCircle2 + текст (text-xs, text-green-600)

**Textarea:**
- min-h-[300px]
- Border меняется в зависимости от состояния:
  - Focus: border-primary-500
  - text-ready: border-green-300
  - text-draft: border-yellow-300
  - default: border-gray-300
- Placeholder с подсказкой о KenAI

**Подсказки KenAI:**
- Абсолютное позиционирование (bottom-4, right-4)
- Баннер (bg-primary-50, border-primary-200, text-primary-700)

**Статус редактора (footer):**
- bg-gray-50, border-t
- Текст состояния + количество символов (text-xs, text-gray-500)

**Mobile:**
- При фокусе разворачивается в почти полноэкранный режим (fixed inset-4, z-50)
- Кнопка закрытия (X) в header при fullscreen

### 3.4. Загрузка файлов (Upload result)

**Визуал:**
- Белая карточка (p-6)
- Заголовок: "Загрузить результат" (text-lg, font-semibold)

**Состояние: Нет файла**
- Border-2 border-dashed (border-gray-300, hover:border-primary-400)
- Иконка Upload (w-12 h-12, text-gray-400)
- Текст: "Перетащите файл сюда или"
- Кнопка "Выбрать файл" (bg-primary-600, hover:bg-primary-700)
- Подсказка о форматах (text-xs, text-gray-500)

**Состояние: Файл загружен**
- Border border-gray-200, rounded-lg, p-4
- Иконка файла (эмодзи по типу)
- Имя файла (text-sm, font-medium, truncate)
- Тип и размер (text-xs, text-gray-500)
- Кнопки: Download, Remove (X)
- Кнопка "Заменить файл" (text-sm, text-primary-600)

**Ошибки:**
- Баннер (bg-red-50, border-red-200)
- Иконка AlertCircle + текст ошибки
- Кнопка "Закрыть"

**Drag & Drop:**
- При drag: border-primary-500, bg-primary-50

### 3.5. Блок AI-инструментов

**Визуал:**
- Белая карточка (p-4)
- Заголовок: "AI-инструменты KenAI" (text-sm, font-semibold)

**Сетка инструментов:**
- grid-cols-2 md:grid-cols-4, gap-2
- Каждая кнопка:
  - flex-col, items-center, gap-2
  - p-3, rounded-lg, border
  - Hover: border-primary-300, bg-gray-50
  - Active: border-primary-500, bg-primary-50
  - Disabled: opacity-50

**Инструменты:**
1. **Rewrite** (Sparkles): Переписать выделенный текст
2. **Generate Options** (FileText): 3 альтернативы
3. **Coverage Check** (CheckCircle2): Проверка покрытия чек-листа
4. **Quality Check** (Zap): Оценка качества

**Результаты:**
- Появляются под сеткой (bg-green-50, border-green-200) при Coverage Check

---

## 4. Колонка B — «Помощь» (вспомогательная колонка)

### 4.1. Примеры «до/после»

**Визуал:**
- Заголовок: "Примеры 'до/после'" (text-lg, font-semibold, mb-4)

**Карточки:**
- border border-gray-200, rounded-lg, bg-white
- Заголовок карточки: кнопка с ChevronDown/Up
- Hover: bg-gray-50

**Раскрытое состояние:**
- border-t, px-4 pb-4
- "До": bg-red-50, border-red-100, text-red-600 (label)
- "После": bg-green-50, border-green-100, text-green-600 (label)
- Описание: text-xs, text-gray-500, italic

### 4.2. Шаблоны

**Визуал:**
- Заголовок: "Шаблоны" (text-lg, font-semibold, mb-4)

**Карточки:**
- Аналогично примерам, с раскрытием
- В раскрытом состоянии:
  - Блок с шаблоном (bg-gray-50, border, pre с whitespace-pre-wrap)
  - Кнопка "Вставить в редактор" (bg-primary-600, hover:bg-primary-700)
  - Иконка Copy

### 4.3. Мини-чат KenAI

**Визуал:**
- Контейнер: h-[500px], border, rounded-lg, bg-white
- Header: bg-primary-50, border-b, px-4 py-3
  - Bot иконка + "KenAI" + "Контекстный помощник"

**Сообщения:**
- Flex-col, overflow-y-auto, p-4, space-y-4
- User сообщения: justify-end, bg-primary-600, text-white
- Assistant сообщения: justify-start, bg-gray-100, text-gray-900
- Аватары: w-8 h-8, rounded-full
- Кнопка "Вставить в текст" под сообщениями assistant

**Поле ввода:**
- border-t, px-4 py-3, bg-white
- Input + кнопка Send (bg-primary-600)

**Loading:**
- Три точки с bounce анимацией

**Mobile:**
- Открывается в bottom sheet (см. ниже)

### 4.4. Quick Checks (режим Reinforce)

**Визуал:**
- Заголовок: "Quick Checks (Reinforce)" (text-lg, font-semibold, mb-4)

**Карточки упражнений:**
- border, rounded-lg, p-4, bg-white
- Label типа: text-xs, font-semibold, text-primary-600, uppercase

**Типы:**
1. **Spot-the-Issue**: Варианты ответов, правильный — красный border
2. **Fix-it**: Textarea + кнопка "Проверить" + рекомендуемый вариант
3. **Pick-the-best**: Варианты, правильный — зелёный, неправильный — красный

**Feedback:**
- bg-green-50 или bg-red-50 с текстом обратной связи

---

## 5. Footer-панель (фиксированная внизу)

### Структура

**Левая часть: Индикатор готовности**
- CheckCircle2 иконка (w-5 h-5)
  - Ready: text-green-600
  - Not ready: text-gray-400, opacity-50
- Текст: "Ready" / "Not ready" (text-sm, font-medium)
- StepSummary (только при submitted):
  - "X/Y checklist • File uploaded • Coverage: X%"

**Правая часть: Кнопки действий**

**До сдачи:**
- Кнопка "Отложить" (hidden на mobile, text-gray-600)
- Кнопка "Сдать lite-версию" (border, text-gray-600)
- Кнопка "Сдать":
  - Ready: bg-primary-600, text-white, hover:bg-primary-700
  - Not ready: bg-gray-300, text-gray-500, cursor-not-allowed
  - min-h-[44px]

**После сдачи (submitted):**
- **Advance**: bg-primary-600, ArrowRight иконка
- **Deepen (≤20 min)**: bg-purple-600, BookOpen иконка
- **Reinforce**: bg-orange-600, Repeat иконка
- Все: min-h-[44px], font-medium, text-sm

---

## 6. Состояния экрана (State Machine)

### 6.1. Pre-Sprint

**Header:**
- Обратный отсчёт: "Starts in MM:SS"
- Нет кнопок Play/Pause

**Основная область:**
- Частично заблокирована (opacity-60)
- Баннер: "Спринт начнётся через несколько минут. Вы можете начать раньше."
- Кнопка "Начать раньше" (bg-blue-600)

### 6.2. Sprint Active

**Header:**
- Таймер идёт (если запущен)
- Кнопки Play/Pause активны

**Основная область:**
- Все элементы активны
- KenAI может отправлять нуджи (не реализовано в коде, но предусмотрено)

### 6.3. Sprint Finished

**Header:**
- Таймер остановлен

**Основная область:**
- Нудж-баннер: "Спринт завершён. Осталось загрузить результат и нажать 'Сдать'."
- Чек-лист и редактор всё ещё редактируемы

### 6.4. Submitted

**Header:**
- Обычное состояние

**Основная область:**
- Обычное состояние (можно просматривать)

**Footer:**
- Показывается StepSummary
- Активируются кнопки Advance / Deepen / Reinforce

**Колонка B:**
- При Reinforce появляется Quick Checks

### 6.5. Rescue Mode

**Header:**
- Компактный вид

**Основная область:**
- Нудж-баннер: "Режим восстановления. Сделайте минимум за 15 минут..."
- Упрощённое описание задачи
- Чек-лист может быть сокращён (не реализовано, но предусмотрено)

---

## 7. Адаптивность и Mobile UI

### 7.1. Табы (Mobile)

**Визуал:**
- Flex, border-b, bg-white
- Каждый таб: flex-1, px-4 py-3, text-sm, font-medium
- Активный: text-primary-600, border-b-2 border-primary-600
- Неактивный: text-gray-500, hover:text-gray-700

**Контент:**
- flex-1, overflow-y-auto
- Условный рендеринг по activeTab

### 7.2. Чек-лист (Mobile)

- Аккордеон: каждый пункт в border, кнопка "+"/"−"
- Детали показываются только в раскрытом состоянии

### 7.3. Редактор (Mobile)

- При фокусе: fixed inset-4, z-50, почти полноэкранный
- Кнопка закрытия (X) в header

### 7.4. KenAI Bottom Sheet (Mobile)

**Визуал:**
- fixed inset-0, z-50
- Overlay: bg-black/50
- Bottom sheet:
  - absolute bottom-0, left-0, right-0
  - bg-white, rounded-t-2xl, shadow-2xl
  - max-height: 90vh

**Drag Handle:**
- w-12 h-1.5, bg-gray-300, rounded-full
- Поддержка touch событий для свайпа вниз

**Содержимое:**
- KenAIChat компонент внутри

---

## 8. Общие UX-принципы

### Визуальная иерархия
- Колонка A визуально доминирует (шире, больше контента)
- Header и Footer всегда видны (фиксированные)
- KenAI не перетягивает фокус (правая колонка, bottom sheet на mobile)

### Цветовая схема
- Primary: primary-600 (синий)
- Success: green-600
- Warning: yellow-600 / orange-600
- Error: red-600
- Neutral: gray-50 до gray-900

### Типографика
- Заголовки: font-semibold или font-bold
- Основной текст: text-sm или text-base
- Вспомогательный: text-xs
- Моноширинный: font-mono для таймера

### Интерактивность
- Hover состояния везде (hover:bg-gray-50, hover:border-primary-300)
- Transition-colors для плавности
- Disabled состояния с opacity-50
- Focus states с ring (focus:ring-2 focus:ring-primary-500)

### Анимации
- Bounce для loading точек
- Smooth transitions для состояний
- Transform для bottom sheet

---

## 9. Компонентная структура (React)

```
TodayTaskPage (главный layout)
├── Header
│   ├── Navigation (трек, неделя, шаг)
│   ├── Timer (для спринтов)
│   └── Progress + KenAI button
├── Main Area
│   ├── Desktop: 2 колонки
│   │   ├── TaskColumn
│   │   │   ├── NudgeBanner (условно)
│   │   │   ├── TaskDescription
│   │   │   ├── Checklist
│   │   │   ├── TextEditor
│   │   │   ├── AITools
│   │   │   └── FileUpload
│   │   └── HelpColumn
│   │       ├── ExamplesSection
│   │       ├── TemplatesSection
│   │       ├── KenAIChat
│   │       └── QuickChecks (условно)
│   └── Mobile: Табы
│       ├── Tab Navigation
│       └── Tab Content (условный рендеринг)
├── Footer
│   ├── Readiness Indicator
│   ├── StepSummary (условно)
│   └── Action Buttons (A/D/R или Сдать)
└── KenAIBottomSheet (только mobile, условно)
```

---

## 10. Дополнительные детали

### События и взаимодействия
- Вставка шаблона в редактор: CustomEvent 'insert-template'
- Вставка текста из KenAI: CustomEvent 'insert-text'
- Переключение состояний через Footer кнопки

### Производительность
- Lazy loading для больших компонентов (можно добавить)
- Виртуализация для длинных списков (если нужно)
- Debounce для AI-запросов

### Доступность
- ARIA labels для кнопок
- Keyboard navigation
- Focus management
- Screen reader support (можно улучшить)

---

Это полное описание UI страницы "Today's Task" с деталями визуального дизайна, поведения и структуры компонентов.

