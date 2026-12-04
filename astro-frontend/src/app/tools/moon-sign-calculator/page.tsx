import { MoonSignCalculatorForm } from '@/components/tools/moon-sign-calculator-form';
import {  Moon  } from 'lucide-react';
import { ToolShell } from '@/components/tools/tool-shell';

export default function MoonSignCalculatorPage() {
  return (
    <ToolShell
      icon={Moon}
      title="Moon Sign"
      highlight="Calculator"
      description="Find your Rashi (Moon Sign) based on your birth details."
      width="md"
    >
      <MoonSignCalculatorForm />

    </ToolShell>
  );
}
