import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Live Sessions - Jyotishyaloka',
  description: 'Join live astrology sessions with expert astrologers.',
  alternates: {
    canonical: 'https://jyotishyaloka.vercel.app/live-sessions',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
