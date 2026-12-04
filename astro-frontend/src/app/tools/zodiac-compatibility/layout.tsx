import type React from 'react';
import { routeMetadata } from '@/lib/seo';

export const metadata = routeMetadata('/tools/zodiac-compatibility');

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
