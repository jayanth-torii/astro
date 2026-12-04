import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { CartProvider } from '@/hooks/use-cart';
import { MainLayout } from '@/components/layout/main-layout';

export const metadata: Metadata = {
  title: 'AstroSights',
  description:
    'From the depths of the sea to the crest of the mountains, find your destiny.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Mulish:wght@400;500;600;700&display=swap"
          rel="stylesheet"import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { CartProvider } from '@/hooks/use-cart';
import { MainLayout } from '@/components/layout/main-layout';

export const metadata: Metadata = {
  title: 'Astrosights - Daily Horoscope, Astrology & Spiritual Guidance',
  description:
    'From the depths of the sea to the crest of the mountains, find your destiny with personalized daily horoscopes, astrology readings, tarot, and spiritual insights.',
  verification: {
    google: 'kB1sqTo6dF_UJ8eLCM2yUEazy0zuP_0B8LpzPLxixw0',
  },
  openGraph: {
    title: 'Astrosights - Daily Horoscope, Astrology & Spiritual Guidance',
    description:
      'From the depths of the sea to the crest of the mountains, find your destiny with personalized daily horoscopes, astrology readings, tarot, and spiritual insights.',
    url: 'https://jyotishyaloka.vercel.app/',
    siteName: 'Astrosights',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Astrosights - Daily Horoscope & Astrology',
    description:
      'From the depths of the sea to the crest of the mountains, find your destiny.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Astrosights',
    url: 'https://jyotishyaloka.vercel.app/',
    description:
      'From the depths of the sea to the crest of the mountains, find your destiny with personalized daily horoscopes, astrology readings, tarot, and spiritual insights.',
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Mulish:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body antialiased">
        <CartProvider>
          <MainLayout>{children}</MainLayout>
          <Toaster />
        </CartProvider>
      </body>
    </html>
  );
}
        />
      </head>
      <body className="font-body antialiased">
        <CartProvider>
          <MainLayout>{children}</MainLayout>
          <Toaster />
        </CartProvider>
      </body>
    </html>
  );
}
