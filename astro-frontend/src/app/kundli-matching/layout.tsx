import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kundli Matching - Jyotishyaloka',
  description: 'Free Kundli matching and horoscope compatibility for marriage.',
  alternates: {
    canonical: 'https://jyotishyaloka.vercel.app/kundli-matching',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
