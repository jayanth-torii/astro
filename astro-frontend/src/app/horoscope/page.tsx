import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { PageHero } from '@/components/celestial/page-hero';

const zodiacSigns = [
  { name: 'Aries', symbol: '♈', slug: 'aries' },
  { name: 'Taurus', symbol: '♉', slug: 'taurus' },
  { name: 'Gemini', symbol: '♊', slug: 'gemini' },
  { name: 'Cancer', symbol: '♋', slug: 'cancer' },
  { name: 'Leo', symbol: '♌', slug: 'leo' },
  { name: 'Virgo', symbol: '♍', slug: 'virgo' },
  { name: 'Libra', symbol: '♎', slug: 'libra' },
  { name: 'Scorpio', symbol: '♏', slug: 'scorpio' },
  { name: 'Sagittarius', symbol: '♐', slug: 'sagittarius' },
  { name: 'Capricorn', symbol: '♑', slug: 'capricorn' },
  { name: 'Aquarius', symbol: '♒', slug: 'aquarius' },
  { name: 'Pisces', symbol: '♓', slug: 'pisces' },
];

export default function AllHoroscopesPage() {
  return (
    <div>
      <PageHero
        eyebrow="Horoscopes"
        title="Zodiac"
        highlight="Horoscopes"
        subtitle="Select your sign to get your daily, weekly, and monthly insights."
        icon={Sparkles}
      />
      <div className="container mx-auto px-4 pb-12 md:px-6 md:pb-20">
        <div className="grid grid-cols-3 gap-3 md:grid-cols-6 md:gap-4">
          {zodiacSigns.map((sign) => (
            <Link
              href={`/horoscope/${sign.slug}`}
              key={sign.slug}
              className="glass press state-layer flex min-h-11 flex-col items-center justify-center gap-2 rounded-2xl px-2 py-4 text-center transition-shadow hover:shadow-lg md:py-6"
            >
              <span
                className="font-['Segoe_UI_Symbol','Noto_Sans_Symbols_2','Apple_Symbols',serif] text-4xl leading-none text-[hsl(var(--gold-ink))] md:text-5xl"
                aria-hidden="true"
              >
                {sign.symbol + '\uFE0E'}
              </span>
              <span className="text-sm font-bold md:text-base">{sign.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
