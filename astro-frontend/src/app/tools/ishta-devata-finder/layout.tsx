import type React from 'react';
import { routeMetadata } from '@/lib/seo';

export const metadata = routeMetadata('/tools/ishta-devata-finder');

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
