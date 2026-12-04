import type React from 'react';
import { noIndexMetadata } from '@/lib/seo';

export const metadata = noIndexMetadata('Order Confirmation');

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
