import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Astrologers - Jyotishyaloka',
  description: 'Consult with expert astrologers online for horoscope, Vastu, and Vedic astrology guidance.',
  alternates: {
    canonical: 'https://jyotishyaloka.vercel.app/astrologers',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
