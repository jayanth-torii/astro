'use client';

import { useState } from 'react';
import type { Astrologer } from '@/lib/types';
import { AstrologerCard } from '@/components/astrologer-card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Check, Languages, ListFilter, Search, Users, X } from 'lucide-react';
import { PageHero } from '@/components/celestial/page-hero';
import { cn } from '@/lib/utils';

interface AstrologersClientProps {
  astrologers: Astrologer[];
}

export function AstrologersClient({ astrologers }: AstrologersClientProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('rating');
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  const allLanguages = [...new Set(astrologers.map((a) => a.language))];
  const allSkills = [...new Set(astrologers.flatMap((a) => a.skills))];

  const filteredAstrologers = astrologers
    .filter((astrologer) =>
      astrologer.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter(
      (astrologer) =>
        selectedLanguages.length === 0 ||
        selectedLanguages.includes(astrologer.language)
    )
    .filter(
      (astrologer) =>
        selectedSkills.length === 0 ||
        selectedSkills.some((skill) => astrologer.skills.includes(skill))
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'experience_high':
          return b.experience - a.experience;
        case 'experience_low':
          return a.experience - b.experience;
        case 'price_high':
          return b.price - a.price;
        case 'price_low':
          return a.price - b.price;
        case 'rating':
        default:
          return b.rating - a.rating;
      }
    });

  const toggle = (list: string[], value: string) =>
    list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

  const chipClass = (active: boolean) =>
    cn(
      'press inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-4 text-sm font-semibold transition-colors',
      active
        ? 'border-primary bg-[hsl(var(--gold-soft))] text-[hsl(var(--gold-ink))]'
        : 'bg-card text-muted-foreground hover:text-foreground'
    );

  const hasFilters = selectedLanguages.length > 0 || selectedSkills.length > 0;

  return (
    <div>
      <PageHero
        eyebrow="Talk to an expert"
        title="Connect with an"
        highlight="Astrologer"
        subtitle="Find the perfect guide for your cosmic journey."
        icon={Users}
      />

      <div className="container mx-auto px-4 pb-12 md:px-6 md:pb-20">
        <div className="glass mb-6 rounded-[28px] p-4 md:p-5">
          <div className="flex flex-col gap-3 md:flex-row">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by name..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-[220px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rating">Rating</SelectItem>
                <SelectItem value="experience_high">Experience: High to Low</SelectItem>
                <SelectItem value="experience_low">Experience: Low to High</SelectItem>
                <SelectItem value="price_high">Price: High to Low</SelectItem>
                <SelectItem value="price_low">Price: Low to High</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {allLanguages.length > 0 && (
            <div className="mt-4">
              <p className="eyebrow mb-2">
                <Languages className="h-3.5 w-3.5" aria-hidden="true" /> Language
              </p>
              <div className="rail -mx-4 px-4 md:mx-0 md:flex md:flex-wrap md:gap-2 md:px-0">
                {allLanguages.map((lang) => {
                  const active = selectedLanguages.includes(lang);
                  return (
                    <button
                      key={lang}
                      type="button"
                      aria-pressed={active}
                      className={chipClass(active)}
                      onClick={() => setSelectedLanguages(toggle(selectedLanguages, lang))}
                    >
                      {active && <Check className="h-4 w-4" aria-hidden="true" />}
                      {lang}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {allSkills.length > 0 && (
            <div className="mt-4">
              <p className="eyebrow mb-2">
                <ListFilter className="h-3.5 w-3.5" aria-hidden="true" /> Skill
              </p>
              <div className="rail -mx-4 px-4 md:mx-0 md:flex md:flex-wrap md:gap-2 md:px-0">
                {allSkills.map((skill) => {
                  const active = selectedSkills.includes(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      aria-pressed={active}
                      className={chipClass(active)}
                      onClick={() => setSelectedSkills(toggle(selectedSkills, skill))}
                    >
                      {active && <Check className="h-4 w-4" aria-hidden="true" />}
                      {skill}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {hasFilters && (
            <Button
              variant="ghost"
              className="mt-3 text-[hsl(var(--gold-ink))]"
              onClick={() => {
                setSelectedLanguages([]);
                setSelectedSkills([]);
              }}
            >
              <X className="mr-1 h-4 w-4" /> Clear filters
            </Button>
          )}
        </div>

        <p className="mb-4 text-sm text-muted-foreground">
          {filteredAstrologers.length} astrologer{filteredAstrologers.length === 1 ? '' : 's'}
        </p>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {filteredAstrologers.map((astrologer) => (
            <AstrologerCard key={astrologer.id} astrologer={astrologer} />
          ))}
        </div>
        {filteredAstrologers.length === 0 && (
          <div className="flex flex-col items-center rounded-2xl border border-dashed p-8 text-center">
            <span className="icon-tile mb-3 h-11 w-11">
              <Search className="h-6 w-6" aria-hidden="true" />
            </span>
            <p className="font-semibold">No astrologers match your criteria.</p>
            <p className="text-sm text-muted-foreground">Try adjusting your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
