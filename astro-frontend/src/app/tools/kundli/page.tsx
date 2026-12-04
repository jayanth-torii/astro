import { KundliGeneratorForm } from '@/components/tools/kundli-generator-form';
import {  Orbit  } from 'lucide-react';
import { ToolShell } from '@/components/tools/tool-shell';

export default function KundliPage() {
  return (
    <ToolShell
      icon={Orbit}
      title="Free Kundli &"
      highlight="Birth Chart"

      description="Generate your detailed Vedic Astrology birth chart."
      width="2xl"
    >
      <KundliGeneratorForm />

    </ToolShell>
  );
}
