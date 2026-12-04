import { KundliMatchingForm } from '@/components/tools/kundli-matching-form';
import { HeartHandshake } from 'lucide-react';
import { PageHero } from '@/components/celestial/page-hero';

export default function KundliMatchingPage() {
  return (
    <div>
      <PageHero
        eyebrow="Matchmaking"
        title="Kundli"
        highlight="Matching"
        subtitle="Check marriage compatibility based on Vedic Astrology's Ashtakoota Milan."
        icon={HeartHandshake}
      />
      <div className="container mx-auto px-4 pb-12 md:px-6 md:pb-20">
        <div className="m3-card mx-auto w-full max-w-4xl p-4 md:p-8">
          <KundliMatchingForm />
        </div>
      </div>
    </div>
  );
}
