import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Referral Program - Jyotishyaloka',
  description: 'Refer friends and family to earn reward points.',
  alternates: {
    canonical: 'https://jyotishyaloka.vercel.app/referral',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
