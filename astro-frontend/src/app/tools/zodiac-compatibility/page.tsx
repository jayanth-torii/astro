import { ZodiacCompatibilityForm } from '@/components/tools/zodiac-compatibility-form';
import {  Heart  } from 'lucide-react';
import { ToolShell } from '@/components/tools/tool-shell';

export default function ZodiacCompatibilityPage() {
  return (
    <ToolShell
      icon={Heart}
      title="Zodiac"
      highlight="Compatibility"
      description="Find out how well your zodiac signs match for love, friendship, and more."
      width="2xl"
    >
      <ZodiacCompatibilityForm />

    </ToolShell>
  );
}
