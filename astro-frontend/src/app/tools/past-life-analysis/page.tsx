import { PastLifeAnalysisForm } from '@/components/tools/past-life-analysis-form';
import {  Hourglass  } from 'lucide-react';
import { ToolShell } from '@/components/tools/tool-shell';

export default function PastLifeAnalysisPage() {
  return (
    <ToolShell
      icon={Hourglass}
      title="Past Life"
      highlight="Analysis"
      description="Enter your birth details to uncover the story of your past life and its karmic lessons."
      width="2xl"
    >
      <PastLifeAnalysisForm />

    </ToolShell>
  );
}
