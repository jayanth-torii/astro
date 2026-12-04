import { KarakaFinderForm } from '@/components/tools/karaka-finder-form';
import {  Gem  } from 'lucide-react';
import { ToolShell } from '@/components/tools/tool-shell';

export default function KarakaFinderPage() {
  return (
    <ToolShell
      icon={Gem}
      title="Atmakaraka & Darakaraka"
      highlight="Calculator"
      description="Find your soul (Atmakaraka) and spouse (Darakaraka) significators."
      width="md"
    >
      <KarakaFinderForm />

    </ToolShell>
  );
}
