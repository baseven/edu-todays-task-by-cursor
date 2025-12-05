import { useState } from 'react';
import TodayTaskPage from './components/TodayTaskPage';
import { StepStatus, StepType } from './types';

function App() {
  const [stepStatus, setStepStatus] = useState<StepStatus>('active');
  const [stepType, setStepType] = useState<StepType>('sprint');

  return (
    <TodayTaskPage 
      stepStatus={stepStatus}
      stepType={stepType}
      onStatusChange={setStepStatus}
    />
  );
}

export default App;

