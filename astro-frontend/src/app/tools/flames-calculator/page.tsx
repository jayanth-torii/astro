import { FlamesCalculatorForm } from '@/components/tools/flames-calculator-form';
import {  Flame  } from 'lucide-react';
import { ToolShell } from '@/components/tools/tool-shell';

export default function FlamesCalculatorPage() {
  return (
    <ToolShell
      icon={Flame}
      title="FLAMES"
      highlight="Game"
      description="Play the classic game to find out your relationship potential!"
      width="md"
    >
      <FlamesCalculatorForm />

    </ToolShell>
  );
}
