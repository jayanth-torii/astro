import { LoShuGridForm } from '@/components/tools/lo-shu-grid-form';
import {  Calculator  } from 'lucide-react';
import { ToolShell } from '@/components/tools/tool-shell';

export default function LoShuGridPage() {
  return (
    <ToolShell
      icon={Calculator}
      title="Lo Shu Grid"
      highlight="Calculator"
      description="Discover your numerological chart based on your date of birth."
      width="xl"
    >
      <LoShuGridForm />

    </ToolShell>
  );
}
