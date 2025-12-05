import { CheckCircle2, FileText } from 'lucide-react';

interface StepSummaryProps {
  checklistCompleted: number;
  checklistTotal: number;
  fileUploaded: boolean;
  coverageScore?: number;
}

export default function StepSummary({
  checklistCompleted,
  checklistTotal,
  fileUploaded,
  coverageScore,
}: StepSummaryProps) {
  return (
    <div className="flex items-center gap-4 text-xs text-gray-600">
      <div className="flex items-center gap-1">
        <CheckCircle2 className="w-3 h-3" />
        <span>{checklistCompleted}/{checklistTotal} checklist</span>
      </div>
      <div className="flex items-center gap-1">
        <FileText className="w-3 h-3" />
        <span>{fileUploaded ? 'File uploaded' : 'No file'}</span>
      </div>
      {coverageScore !== undefined && (
        <div>
          Coverage: {coverageScore}%
        </div>
      )}
    </div>
  );
}

