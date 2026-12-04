import { SadeSatiCalculatorForm } from '@/components/tools/sade-sati-calculator-form';
import {  Scale  } from 'lucide-react';
import { ToolShell } from '@/components/tools/tool-shell';

export default function SadeSatiCalculatorPage() {
  return (
    <ToolShell
      icon={Scale}
      title="Sade Sati"
      highlight="Calculator"
      description="Check for Shani Sade Sati periods in your life based on your birth chart."
      width="2xl"
    >
      <SadeSatiCalculatorForm />

    </ToolShell>
  );
}
