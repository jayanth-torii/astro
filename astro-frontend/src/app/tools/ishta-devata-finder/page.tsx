import { IshtaDevataFinderForm } from '@/components/tools/ishta-devata-finder-form';
import {  Sparkles  } from 'lucide-react';
import { ToolShell } from '@/components/tools/tool-shell';

export default function IshtaDevataFinderPage() {
  return (
    <ToolShell
      icon={Sparkles}
      title="Ishta Devata"
      highlight="Finder"
      description="Discover your personal deity for spiritual guidance."
      width="md"
    >
      <IshtaDevataFinderForm />

    </ToolShell>
  );
}
