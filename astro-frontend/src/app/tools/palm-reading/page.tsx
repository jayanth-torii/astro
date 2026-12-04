import { PalmReadingForm } from '@/components/tools/palm-reading-form';
import {  Hand  } from 'lucide-react';
import { ToolShell } from '@/components/tools/tool-shell';

export default function PalmReadingPage() {
  return (
    <ToolShell
      icon={Hand}
      title="AI Palm"
      highlight="Reading"
      description="Scan your palm to reveal the secrets hidden in your hand."
      width="2xl"
    >
      <PalmReadingForm />

    </ToolShell>
  );
}
