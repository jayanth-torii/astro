import { FriendshipScoreForm } from '@/components/tools/friendship-score-form';
import {  Users  } from 'lucide-react';
import { ToolShell } from '@/components/tools/tool-shell';

export default function FriendshipScorePage() {
  return (
    <ToolShell
      icon={Users}
      title="Friendship Score"
      highlight="Calculator"
      description="Find out how strong your friendship bond is!"
      width="md"
    >
      <FriendshipScoreForm />

    </ToolShell>
  );
}
