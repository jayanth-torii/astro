import { Users, Star, Award, Heart } from 'lucide-react';
import { SectionHeader } from '@/components/celestial/section-header';

const stats = [
  { value: '10M+', label: 'Happy Customers', icon: Heart },
  { value: '500+', label: 'Expert Astrologers', icon: Users },
  { value: '25+', label: 'Years Experience', icon: Award },
  { value: '95%', label: 'Accuracy Rate', icon: Star },
];

export function TrustedBySection() {
  return (
    <section className="relative isolate overflow-hidden py-10 md:py-20">
      <div className="aurora" />
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeader
          eyebrow="Our community"
          title={<>Trusted by <span className="text-gold">Millions</span></>}
          subtitle="Our numbers speak for themselves"
        />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="glass flex flex-col items-center justify-center rounded-2xl p-4 text-center md:p-6">
              <span className="icon-tile mb-3 h-11 w-11 md:h-14 md:w-14">
                <stat.icon className="h-6 w-6 md:h-7 md:w-7" aria-hidden="true" />
              </span>
              <p className="text-gold font-headline text-3xl font-extrabold leading-none md:text-5xl">{stat.value}</p>
              <p className="mt-2 text-sm font-medium text-muted-foreground md:text-base">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
