import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Astro Shop - Jyotishyaloka',
  description: 'Shop authentic gemstones, rudraksha, yantras, and spiritual items.',
  alternates: {
    canonical: 'https://jyotishyaloka.vercel.app/astro-shop',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
