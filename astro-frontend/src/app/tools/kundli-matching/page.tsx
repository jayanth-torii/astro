import { KundliMatchingForm } from '@/components/tools/kundli-matching-form';
import {  HeartHandshake  } from 'lucide-react';
import { ToolShell } from '@/components/tools/tool-shell';

export default function KundliMatchingPage() {
  return (
    <ToolShell
      icon={HeartHandshake}
      title="Kundli"
      highlight="Matching"
      description="Check marriage compatibility based on Vedic Astrology's Ashtakoota Milan."
      width="4xl"
    >
      <KundliMatchingForm />

    </ToolShell>
  );
}
