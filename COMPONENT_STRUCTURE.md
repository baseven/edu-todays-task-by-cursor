# Структура компонентов "Today's Task"

## Иерархия компонентов

```
TodayTaskPage (главный layout)
│
├── Header (фиксированный)
│   ├── Navigation
│   │   ├── TrackName: "Job-Ready Profile"
│   │   ├── WeekNumber: "Week 1"
│   │   └── StepName: "Sprint 1 — ATS Resume"
│   ├── Timer (условно, только для спринтов)
│   │   ├── Clock icon
│   │   ├── Play/Pause button
│   │   └── TimeDisplay: "MM:SS"
│   └── RightSection
│       ├── ProgressBar
│       │   ├── ProgressText: "X / Y"
│       │   └── ProgressBar: <div> с width %
│       └── KenAIButton
│           ├── Bot icon
│           └── StatusIndicator (зелёная точка)
│
├── MainArea (flex-1, overflow-hidden)
│   │
│   ├── Desktop Layout (≥1024px)
│   │   ├── TaskColumn (flex-[2])
│   │   │   ├── NudgeBanner (условно)
│   │   │   │   ├── AlertCircle icon
│   │   │   │   ├── Title
│   │   │   │   ├── Message
│   │   │   │   └── CloseButton
│   │   │   ├── TaskDescription
│   │   │   │   ├── Title: h1
│   │   │   │   ├── Description: p
│   │   │   │   ├── PreSprintBanner (условно)
│   │   │   │   ├── RescueBanner (условно)
│   │   │   │   └── Examples: div
│   │   │   ├── Checklist
│   │   │   │   ├── Header
│   │   │   │   │   ├── Title: "Чек-лист"
│   │   │   │   │   └── Counter: "X / Y"
│   │   │   │   └── ChecklistItems[]
│   │   │   │       └── ChecklistItem
│   │   │   │           ├── StatusIcon (CheckCircle2 | Minus | Circle)
│   │   │   │           ├── ItemText: span
│   │   │   │           ├── VerifiedBadge (условно): "✓ Verified by KenAI"
│   │   │   │           └── ExpandButton (mobile only)
│   │   │   ├── TextEditor
│   │   │   │   ├── EditorHeader
│   │   │   │   │   ├── Edit3 icon
│   │   │   │   │   ├── Title: "Редактор"
│   │   │   │   │   ├── ReadyBadge (условно)
│   │   │   │   │   └── CloseButton (fullscreen only)
│   │   │   │   ├── Textarea
│   │   │   │   │   └── KenAISuggestions (условно, абсолютное позиционирование)
│   │   │   │   └── EditorFooter
│   │   │   │       ├── StateLabel: "Пусто" | "Черновик" | "Готово"
│   │   │   │       └── CharacterCount
│   │   │   ├── AITools
│   │   │   │   ├── Title: "AI-инструменты KenAI"
│   │   │   │   └── ToolsGrid
│   │   │   │       ├── RewriteButton
│   │   │   │       │   ├── Sparkles icon
│   │   │   │       │   ├── Label: "Rewrite"
│   │   │   │       │   └── Description
│   │   │   │       ├── GenerateOptionsButton
│   │   │   │       ├── CoverageCheckButton
│   │   │   │       └── QualityCheckButton
│   │   │   │   └── AIResults (условно)
│   │   │   └── FileUpload
│   │   │       ├── Title: "Загрузить результат"
│   │   │       ├── ErrorBanner (условно)
│   │   │       ├── UploadedFileView (условно)
│   │   │       │   ├── FileIcon
│   │   │       │   ├── FileInfo
│   │   │       │   │   ├── FileName
│   │   │       │   │   └── FileMeta (type, size)
│   │   │       │   ├── DownloadButton
│   │   │       │   ├── RemoveButton
│   │   │       │   └── ReplaceButton
│   │   │       └── DropZone (если нет файла)
│   │   │           ├── Upload icon
│   │   │           ├── DropText
│   │   │           ├── SelectFileButton
│   │   │           └── FormatHint
│   │   │
│   │   └── HelpColumn (flex-1)
│   │       ├── ExamplesSection
│   │       │   ├── Title: "Примеры 'до/после'"
│   │       │   └── ExampleCards[]
│   │       │       └── ExampleCard
│   │       │           ├── CardHeader (кнопка)
│   │       │           │   ├── CardTitle
│   │       │           │   └── ChevronIcon
│   │       │           └── CardContent (условно, раскрыто)
│   │       │               ├── BeforeSection
│   │       │               │   ├── Label: "До:"
│   │       │               │   └── BeforeText
│   │       │               ├── AfterSection
│   │       │               │   ├── Label: "После:"
│   │       │               │   └── AfterText
│   │       │               └── Description (условно)
│   │       ├── TemplatesSection
│   │       │   ├── Title: "Шаблоны"
│   │       │   └── TemplateCards[]
│   │       │       └── TemplateCard
│   │       │           ├── CardHeader (кнопка)
│   │       │           │   ├── TemplateTitle
│   │       │           │   ├── TemplateStructure
│   │       │           │   └── ChevronIcon
│   │       │           └── CardContent (условно)
│   │       │               ├── TemplatePreview
│   │       │               └── InsertButton
│   │       │                   ├── Copy icon
│   │       │                   └── "Вставить в редактор"
│   │       ├── KenAIChat
│   │       │   ├── ChatHeader
│   │       │   │   ├── Bot icon
│   │       │   │   ├── Title: "KenAI"
│   │       │   │   └── Subtitle: "Контекстный помощник"
│   │       │   ├── MessagesList
│   │       │   │   └── Message[]
│   │       │   │       ├── UserMessage
│   │       │   │       │   ├── UserAvatar
│   │       │   │       │   └── MessageBubble (primary-600)
│   │       │   │       └── AssistantMessage
│   │       │   │           ├── BotAvatar
│   │       │   │           ├── MessageBubble (gray-100)
│   │       │   │           └── InsertButton: "Вставить в текст"
│   │       │   ├── LoadingIndicator (условно)
│   │       │   └── InputArea
│   │       │       ├── TextInput
│   │       │       └── SendButton
│   │       └── QuickChecks (условно, только Reinforce)
│   │           ├── Title: "Quick Checks (Reinforce)"
│   │           └── CheckCards[]
│   │               └── CheckCard
│   │                   ├── TypeLabel
│   │                   └── CheckContent (зависит от типа)
│   │                       ├── SpotTheIssue: варианты ответов
│   │                       ├── FixIt: textarea + проверка
│   │                       └── PickTheBest: варианты + feedback
│   │
│   └── Mobile Layout (<1024px)
│       ├── TabNavigation
│       │   ├── TaskTab
│       │   ├── ExamplesTab
│       │   └── KenAITab
│       └── TabContent
│           ├── TaskTabContent (TaskColumn без HelpColumn)
│           ├── ExamplesTabContent (только ExamplesSection + TemplatesSection)
│           └── KenAITabContent (только KenAIChat + QuickChecks)
│
├── Footer (фиксированный)
│   ├── LeftSection
│   │   ├── ReadinessIndicator
│   │   │   ├── CheckCircle2 icon
│   │   │   └── ReadinessText: "Ready" | "Not ready"
│   │   └── StepSummary (условно, только submitted)
│   │       ├── ChecklistCount: "X/Y checklist"
│   │       ├── FileStatus: "File uploaded" | "No file"
│   │       └── CoverageScore: "Coverage: X%"
│   └── RightSection
│       ├── RescheduleButton (desktop only, условно)
│       ├── SubmitLiteButton (условно, до сдачи)
│       ├── SubmitButton (до сдачи)
│       └── ActionButtons (после сдачи)
│           ├── AdvanceButton
│           │   ├── ArrowRight icon
│           │   └── "Advance"
│           ├── DeepenButton
│           │   ├── BookOpen icon
│           │   └── "Deepen (≤20 min)"
│           └── ReinforceButton
│               ├── Repeat icon
│               └── "Reinforce"
│
└── KenAIBottomSheet (только mobile, условно)
    ├── Overlay
    ├── BottomSheet
    │   ├── DragHandle
    │   │   ├── DragBar
    │   │   ├── Title: "KenAI"
    │   │   └── CloseButton
    │   └── KenAIChat (внутри)
```

## Пропсы компонентов

### TodayTaskPage
```typescript
interface TodayTaskPageProps {
  stepStatus: StepStatus;
  stepType: 'sprint' | 'microstep';
  onStatusChange: (status: StepStatus) => void;
}
```

### Header
```typescript
interface HeaderProps {
  stepStatus: StepStatus;
  stepType: StepType;
  onKenAIClick: () => void;
}
```

### TaskColumn
```typescript
interface TaskColumnProps {
  stepStatus: StepStatus;
}
```

### Checklist
```typescript
interface ChecklistProps {
  stepStatus: StepStatus;
}
```

### TextEditor
```typescript
interface TextEditorProps {
  content: string;
  onChange: (content: string) => void;
  stepStatus: StepStatus;
}
```

### FileUpload
```typescript
interface FileUploadProps {
  uploadedFile: UploadedFile | null;
  onFileChange: (file: UploadedFile | null) => void;
  stepStatus: StepStatus;
}
```

### AITools
```typescript
interface AIToolsProps {
  editorContent: string;
  onContentChange: (content: string) => void;
}
```

### HelpColumn
```typescript
interface HelpColumnProps {
  stepStatus: StepStatus;
  isKenAIOpen: boolean;
  showOnlyExamples?: boolean;
  showOnlyKenAI?: boolean;
}
```

### KenAIChat
```typescript
interface KenAIChatProps {
  isOpen: boolean;
}
```

### Footer
```typescript
interface FooterProps {
  stepStatus: StepStatus;
  onStatusChange: (status: StepStatus) => void;
}
```

## Состояния (State)

### Локальные состояния компонентов

**TodayTaskPage:**
- `activeTab`: 'task' | 'examples' | 'kenai'
- `isKenAIOpen`: boolean
- `isMobile`: boolean

**Header:**
- `timerRunning`: boolean
- `timeElapsed`: number (секунды)
- `timeRemaining`: number (секунды)

**Checklist:**
- `items`: ChecklistItem[]
- `expandedItems`: Set<string>
- `isMobile`: boolean

**TextEditor:**
- `isFocused`: boolean
- `isFullscreen`: boolean

**FileUpload:**
- `error`: string | null
- `isDragging`: boolean

**AITools:**
- `activeTool`: string | null
- `isLoading`: boolean

**KenAIChat:**
- `messages`: KenAIMessage[]
- `inputValue`: string
- `isLoading`: boolean

**QuickChecks:**
- `selectedAnswers`: Record<string, string>
- `showFeedback`: Record<string, boolean>

**KenAIBottomSheet:**
- `dragY`: number
- `isDragging`: boolean
- `startY`: number

## События (Events)

### Custom Events
- `insert-template`: вставка шаблона в редактор
- `insert-text`: вставка текста из KenAI в редактор

### Callbacks
- `onStatusChange`: изменение состояния шага
- `onKenAIClick`: открытие/закрытие KenAI
- `onFileChange`: изменение загруженного файла
- `onContentChange`: изменение содержимого редактора

## Стилизация

### Tailwind CSS классы

**Цвета:**
- Primary: `primary-{50-900}`
- Success: `green-{50-900}`
- Warning: `yellow-{50-900}`, `orange-{50-900}`
- Error: `red-{50-900}`
- Neutral: `gray-{50-900}`

**Размеры:**
- Padding: `p-{1-6}`, `px-{1-6}`, `py-{1-6}`
- Margin: `m-{1-6}`, `mb-{1-6}`, `mt-{1-6}`
- Gap: `gap-{1-6}`
- Border radius: `rounded`, `rounded-lg`, `rounded-2xl`

**Типографика:**
- Размеры: `text-xs`, `text-sm`, `text-base`, `text-lg`, `text-2xl`
- Вес: `font-medium`, `font-semibold`, `font-bold`
- Цвета: `text-gray-{50-900}`, `text-primary-{50-900}`

**Интерактивность:**
- Hover: `hover:bg-gray-50`, `hover:border-primary-300`
- Focus: `focus:ring-2 focus:ring-primary-500`
- Disabled: `opacity-50 cursor-not-allowed`
- Transition: `transition-colors`, `transition-all`

## Адаптивность

### Breakpoints
- Mobile: `< 1024px` (lg breakpoint)
- Desktop: `≥ 1024px`

### Условный рендеринг
- `hidden lg:flex` — скрыто на mobile, видно на desktop
- `lg:hidden` — видно на mobile, скрыто на desktop
- `md:grid-cols-4` — 4 колонки на средних+ экранах

### Mobile-специфичные компоненты
- Табы для переключения между секциями
- Аккордеон для чек-листа
- Fullscreen режим для редактора
- Bottom sheet для KenAI

---

Эта структура обеспечивает модульность, переиспользуемость и легкость поддержки кода.

