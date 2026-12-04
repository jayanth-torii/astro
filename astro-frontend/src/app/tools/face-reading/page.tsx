import { FaceReadingForm } from '@/components/tools/face-reading-form';
import {  Smile  } from 'lucide-react';
import { ToolShell } from '@/components/tools/tool-shell';

export default function FaceReadingPage() {
  return (
    <ToolShell
      icon={Smile}
      title="AI Face"
      highlight="Reading"
      description="Upload or take a photo to get an instant personality analysis based on physiognomy."
      width="2xl"
    >
      <FaceReadingForm />

    </ToolShell>
  );
}
