import { useState } from 'react';
import { Upload, X, Download, AlertCircle } from 'lucide-react';
import { StepStatus, UploadedFile } from '../../types';

interface FileUploadProps {
  uploadedFile: UploadedFile | null;
  onFileChange: (file: UploadedFile | null) => void;
  stepStatus: StepStatus;
}

export default function FileUpload({ uploadedFile, onFileChange, stepStatus: _stepStatus }: FileUploadProps) {
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileSelect = (file: File) => {
    const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain', 'image/png', 'image/jpeg'];
    const maxSize = 10 * 1024 * 1024; // 10MB

    if (!allowedTypes.includes(file.type)) {
      setError('Неподдерживаемый формат файла. Используйте PDF, DOCX, TXT, PNG или JPG.');
      return;
    }

    if (file.size > maxSize) {
      setError('Файл слишком большой. Максимальный размер: 10MB.');
      return;
    }

    setError(null);
    const uploaded: UploadedFile = {
      id: Date.now().toString(),
      name: file.name,
      type: file.type,
      size: file.size,
    };
    onFileChange(uploaded);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileSelect(file);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const getFileIcon = (type: string) => {
    if (type.includes('pdf')) return '📄';
    if (type.includes('word') || type.includes('document')) return '📝';
    if (type.includes('image')) return '🖼️';
    return '📎';
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Загрузить результат</h3>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm text-red-800">{error}</p>
            <button
              onClick={() => setError(null)}
              className="mt-2 text-xs text-red-600 hover:text-red-800 underline"
            >
              Закрыть
            </button>
          </div>
        </div>
      )}

      {uploadedFile ? (
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <span className="text-2xl">{getFileIcon(uploadedFile.type)}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {uploadedFile.name}
                </p>
                <p className="text-xs text-gray-500">
                  {uploadedFile.type.split('/')[1].toUpperCase()} • {formatFileSize(uploadedFile.size)}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Download"
              >
                <Download className="w-4 h-4 text-gray-600" />
              </button>
              <button
                onClick={() => onFileChange(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Remove"
              >
                <X className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
          <button
            onClick={() => {
              const input = document.createElement('input');
              input.type = 'file';
              input.accept = '.pdf,.docx,.txt,.png,.jpg';
              input.onchange = (e) => {
                const file = (e.target as HTMLInputElement).files?.[0];
                if (file) handleFileSelect(file);
              };
              input.click();
            }}
            className="mt-3 text-sm text-primary-600 hover:text-primary-700 font-medium"
          >
            Заменить файл
          </button>
        </div>
      ) : (
        <div
          onDrop={handleDrop}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            isDragging
              ? 'border-primary-500 bg-primary-50'
              : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'
          }`}
        >
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-sm text-gray-600 mb-2">
            Перетащите файл сюда или
          </p>
          <button
            onClick={() => {
              const input = document.createElement('input');
              input.type = 'file';
              input.accept = '.pdf,.docx,.txt,.png,.jpg';
              input.onchange = (e) => {
                const file = (e.target as HTMLInputElement).files?.[0];
                if (file) handleFileSelect(file);
              };
              input.click();
            }}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium"
          >
            Выбрать файл
          </button>
          <p className="text-xs text-gray-500 mt-3">
            Поддерживаемые форматы: PDF, DOCX, TXT, PNG, JPG (макс. 10MB)
          </p>
        </div>
      )}
    </div>
  );
}

