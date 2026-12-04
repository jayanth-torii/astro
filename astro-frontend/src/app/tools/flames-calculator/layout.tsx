import type React from 'react';
import { routeMetadata } from '@/lib/seo';

export const metadata = routeMetadata('/tools/flames-calculator');

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
