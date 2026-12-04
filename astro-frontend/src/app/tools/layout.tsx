import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Astrology Tools & Calculators - Jyotishyaloka',
  description: 'Free astrology tools, Kundli calculators, and horoscopes.',
  alternates: {
    canonical: 'https://jyotishyaloka.vercel.app/tools',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
