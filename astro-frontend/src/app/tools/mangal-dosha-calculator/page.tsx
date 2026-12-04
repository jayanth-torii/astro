import { MangalDoshaCalculatorForm } from '@/components/tools/mangal-dosha-calculator-form';
import {  Swords  } from 'lucide-react';
import { ToolShell } from '@/components/tools/tool-shell';

export default function MangalDoshaCalculatorPage() {
  return (
    <ToolShell
      icon={Swords}
      title="Mangal Dosha"
      highlight="Calculator"
      description="Check if you have Manglik (or Kuja) Dosha in your chart."
      width="md"
    >
      <MangalDoshaCalculatorForm />

    </ToolShell>
  );
}
