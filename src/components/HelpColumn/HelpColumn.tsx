import { StepStatus } from '../../types';
import ExamplesSection from './ExamplesSection';
import TemplatesSection from './TemplatesSection';
import KenAIChat from './KenAIChat';
import QuickChecks from './QuickChecks';

interface HelpColumnProps {
  stepStatus: StepStatus;
  isKenAIOpen: boolean;
  showOnlyExamples?: boolean;
  showOnlyKenAI?: boolean;
}

export default function HelpColumn({ 
  stepStatus, 
  isKenAIOpen,
  showOnlyExamples,
  showOnlyKenAI 
}: HelpColumnProps) {
  const isReinforceMode = stepStatus === 'submitted'; // В реальности это будет отдельный флаг

  if (showOnlyExamples) {
    return (
      <div className="space-y-6">
        <ExamplesSection />
        <TemplatesSection />
      </div>
    );
  }

  if (showOnlyKenAI) {
    return (
      <div className="space-y-6">
        <KenAIChat isOpen={isKenAIOpen} />
        {isReinforceMode && <QuickChecks />}
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <ExamplesSection />
      <TemplatesSection />
      <KenAIChat isOpen={isKenAIOpen} />
      {isReinforceMode && <QuickChecks />}
    </div>
  );
}

