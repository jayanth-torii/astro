import { AgeCalculatorForm } from '@/components/tools/age-calculator-form';
import {  Cake  } from 'lucide-react';
import { ToolShell } from '@/components/tools/tool-shell';

export default function AgeCalculatorPage() {
  return (
    <ToolShell
      icon={Cake}
      title="Age"
      highlight="Calculator"
      description="Enter your date of birth to find out your exact age."
      width="md"
    >
      <AgeCalculatorForm />

    </ToolShell>
  );
}
