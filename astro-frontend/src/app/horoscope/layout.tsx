import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Horoscope - Jyotishyaloka',
  description: 'Daily, weekly, and monthly horoscope predictions.',
  alternates: {
    canonical: 'https://jyotishyaloka.vercel.app/horoscope',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
