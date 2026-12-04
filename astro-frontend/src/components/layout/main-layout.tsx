'use client';

import { usePathname } from 'next/navigation';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { BottomNav, shouldShowBottomNav } from '@/components/layout/bottom-nav';
import { cn } from '@/lib/utils';

export function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isChatPage = pathname.startsWith('/chat');

  if (isChatPage) {
    // For the chat page, we want a full-screen layout with no header or footer
    return <main className="h-[100dvh]">{children}</main>;
  }

  return (
    <div className={cn('relative flex min-h-screen flex-col', shouldShowBottomNav(pathname) && 'has-m-nav')}>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <BottomNav />
    </div>
  );
}
