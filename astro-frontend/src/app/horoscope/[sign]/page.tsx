import { notFound } from 'next/navigation';
import { SignHoroscopeClient, zodiacSigns } from './horoscope-client';

export default async function SignHoroscopePage({
  params,
}: {
  params: Promise<{ sign: string }>;
}) {
  const { sign } = await params;

  if (!zodiacSigns[sign]) {
    notFound();
  }

  return <SignHoroscopeClient sign={sign} />;
}
