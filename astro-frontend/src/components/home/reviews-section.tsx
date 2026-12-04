
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Quote, Star } from 'lucide-react';
import { SectionHeader } from '@/components/celestial/section-header';
import { cn } from '@/lib/utils';

const reviews = [
  {
    name: 'Ananya Sharma',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&h=100&auto=format&fit=crop',
    hint: 'woman portrait',
    rating: 5,
    review: 'The guidance I received was life-changing. My astrologer was patient, insightful, and incredibly accurate. I feel so much more confident about my future.'
  },
  {
    name: 'Vikram Singh',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&h=100&auto=format&fit=crop',
    hint: 'man portrait',
    rating: 5,
    review: 'A fantastic platform with genuine astrologers. The app is easy to use, and the live sessions are a great way to learn. Highly recommended!'
  },
  {
    name: 'Priya Mehta',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=100&h=100&auto=format&fit=crop',
    hint: 'woman portrait smiling',
    rating: 4,
    review: 'I bought a 7-chakra bracelet from the Astro Shop, and the quality is amazing. I felt a positive shift in my energy almost immediately. Great product!'
  },
];

export function ReviewsSection() {
  return (
    <section className="bg-muted/50 py-10 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeader
          eyebrow="Testimonials"
          title={<>What our <span className="text-gold">customers</span> say</>}
          subtitle="Real stories from our satisfied users."
        />
        <div className="rail -mx-4 px-4 pb-2 [grid-auto-columns:85%] sm:[grid-auto-columns:60%] md:mx-0 md:grid-flow-row md:grid-cols-3 md:gap-6 md:px-0">
          {reviews.map((review, index) => (
            <figure key={index} className="m3-card flex h-full flex-col p-5 md:p-6">
              <Quote className="h-8 w-8 text-primary" aria-hidden="true" />
              <div className="mt-3 flex items-center gap-0.5" aria-label={`Rated ${review.rating} out of 5`}>
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn('h-4 w-4', i < review.rating ? 'fill-primary text-primary' : 'text-muted-foreground/40')}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <blockquote className="mt-3 flex-grow text-[0.95rem] leading-relaxed text-foreground/85">
                &ldquo;{review.review}&rdquo;
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t pt-4">
                <Avatar className="h-11 w-11 ring-2 ring-primary ring-offset-2 ring-offset-card">
                  <AvatarImage src={review.avatar} alt={review.name} data-ai-hint={review.hint} />
                  <AvatarFallback>{review.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <p className="font-semibold">{review.name}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
