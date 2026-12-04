import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Karma Points - Jyotishyaloka',
  description: 'Earn and manage your Karma Points for astrology consultations.',
  alternates: {
    canonical: 'https://jyotishyaloka.vercel.app/karma-points',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
