import { getAstrologerById } from '@/lib/queries';
import { ChatWindow } from '@/components/chat-window';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

export default async function ChatPage({ params }: { params: Promise<{ astrologerId: string }> }) {
  const { astrologerId } = await params;
  const astrologer = await getAstrologerById(astrologerId);

  if (!astrologer) {
    notFound();
  }

  return (
    <div className="w-full h-full">
      <ChatWindow astrologer={astrologer} />
    </div>
  );
}
