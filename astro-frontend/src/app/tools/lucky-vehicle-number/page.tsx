import { LuckyVehicleNumberForm } from '@/components/tools/lucky-vehicle-number-form';
import {  Car  } from 'lucide-react';
import { ToolShell } from '@/components/tools/tool-shell';

export default function LuckyVehicleNumberPage() {
  return (
    <ToolShell
      icon={Car}
      title="Lucky Vehicle Number"
      highlight="Finder"
      description="Check if your vehicle number is lucky for you!"
      width="md"
    >
      <LuckyVehicleNumberForm />

    </ToolShell>
  );
}
