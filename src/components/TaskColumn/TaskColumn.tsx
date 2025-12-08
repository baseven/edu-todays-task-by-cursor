import { useState } from 'react';
import TaskDescription from './TaskDescription';
import Checklist from './Checklist';
import TextEditor from './TextEditor';
import FileUpload from './FileUpload';
import AITools from './AITools';
import NudgeBanner from './NudgeBanner';
import { StepStatus, UploadedFile } from '../../types';

interface TaskColumnProps {
  stepStatus: StepStatus;
  onChecklistChange?: (completed: number, total: number) => void;
  onUploadChange?: (hasFile: boolean) => void;
}

export default function TaskColumn({ stepStatus, onChecklistChange, onUploadChange }: TaskColumnProps) {
  const [editorContent, setEditorContent] = useState('');
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const [showNudge, setShowNudge] = useState(
    stepStatus === 'finished' || stepStatus === 'rescue'
  );

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      {/* Нудж-баннеры для различных состояний */}
      {showNudge && (
        <NudgeBanner 
          stepStatus={stepStatus}
          onClose={() => setShowNudge(false)}
        />
      )}

      {/* Описание задачи */}
      <TaskDescription stepStatus={stepStatus} />

      {/* Чек-лист */}
      <Checklist 
        stepStatus={stepStatus} 
        onProgressChange={onChecklistChange}
      />

      {/* Рабочая текстовая зона */}
      <TextEditor 
        content={editorContent}
        onChange={setEditorContent}
        stepStatus={stepStatus}
      />

      {/* AI-инструменты */}
      <AITools 
        editorContent={editorContent}
        onContentChange={setEditorContent}
      />

      {/* Загрузка файлов */}
      <FileUpload 
        uploadedFile={uploadedFile}
        onFileChange={(file) => {
          setUploadedFile(file);
          onUploadChange?.(Boolean(file));
        }}
        stepStatus={stepStatus}
      />
    </div>
  );
}

