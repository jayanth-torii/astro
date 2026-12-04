import { NakshatraFinderForm } from '@/components/tools/nakshatra-finder-form';
import {  Star  } from 'lucide-react';
import { ToolShell } from '@/components/tools/tool-shell';

export default function NakshatraFinderPage() {
  return (
    <ToolShell
      icon={Star}
      title="Nakshatra"
      highlight="Finder"
      description="Discover your birth star (Nakshatra) and its secrets."
      width="md"
    >
      <NakshatraFinderForm />

    </ToolShell>
  );
}
