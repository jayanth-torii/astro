import { NumerologyCalculatorForm } from '@/components/tools/numerology-calculator-form';
import {  Sigma  } from 'lucide-react';
import { ToolShell } from '@/components/tools/tool-shell';

export default function NumerologyCalculatorPage() {
  return (
    <ToolShell
      icon={Sigma}
      title="Numerology"
      highlight="Calculator"
      description="Explore your core numbers and what they mean for you."
      width="md"
    >
      <NumerologyCalculatorForm />

    </ToolShell>
  );
}
