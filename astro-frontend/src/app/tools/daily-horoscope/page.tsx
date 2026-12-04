import { DailyHoroscopeForm } from '@/components/tools/daily-horoscope-form';
import {  Sparkles  } from 'lucide-react';
import { ToolShell } from '@/components/tools/tool-shell';

export default function DailyHoroscopeToolPage() {
  return (
    <ToolShell
      icon={Sparkles}
      title="Your Daily"
      highlight="Horoscope"
      description="Enter your birth details for a personalized daily reading."
      width="md"
    >
      <DailyHoroscopeForm />

    </ToolShell>
  );
}
