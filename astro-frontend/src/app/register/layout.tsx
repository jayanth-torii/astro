import type React from 'react';
import { noIndexMetadata } from '@/lib/seo';

export const metadata = noIndexMetadata('Create Account');

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
