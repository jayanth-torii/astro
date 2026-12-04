import type React from 'react';
import { noIndexMetadata } from '@/lib/seo';

export const metadata = noIndexMetadata('My Wallet');

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
