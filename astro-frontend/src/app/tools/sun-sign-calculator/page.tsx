import { SunSignCalculatorForm } from '@/components/tools/sun-sign-calculator-form';
import {  Sun  } from 'lucide-react';
import { ToolShell } from '@/components/tools/tool-shell';

export default function SunSignCalculatorPage() {
  return (
    <ToolShell
      icon={Sun}
      title="Sun Sign"
      highlight="Calculator"
      description="Find your zodiac sign based on your date of birth."
      width="md"
    >
      <SunSignCalculatorForm />

    </ToolShell>
  );
}
