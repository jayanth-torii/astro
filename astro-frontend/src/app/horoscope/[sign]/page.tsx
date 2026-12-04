import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ZODIAC_SIGNS, pageMetadata } from '@/lib/seo';
import { SignHoroscopeClient } from './horoscope-client';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ sign: string }>;
}): Promise<Metadata> {
  const { sign } = await params;
  const z = ZODIAC_SIGNS[sign];
  if (!z) return { title: 'Horoscope not found', robots: { index: false } };
  return pageMetadata({
    title: `${z.name} Horoscope Today: Daily, Weekly & Monthly`,
    description: `Free ${z.name} horoscope (${z.dates}) for today, this week and this month: love, career, money and health predictions for ${z.name}.`,
    path: `/horoscope/${sign}`,
    keywords: [`${z.name} horoscope`, `${z.name} horoscope today`, `${z.name} daily horoscope`, `${z.name} rashi`],
  });
}

export default async function SignHoroscopePage({
  params,
}: {
  params: Promise<{ sign: string }>;
}) {
  const { sign } = await params;

  if (!ZODIAC_SIGNS[sign]) {
    notFound();
  }

  return <SignHoroscopeClient sign={sign} />;
}
