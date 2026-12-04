import { LoveCompatibilityForm } from '@/components/tools/love-compatibility-form';
import { FriendshipScoreForm } from '@/components/tools/friendship-score-form';
import { FlamesCalculatorForm } from '@/components/tools/flames-calculator-form';
import { CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {  Heart, Users, Flame  } from 'lucide-react';
import { ToolShell } from '@/components/tools/tool-shell';

export default function CompatibilityCalculatorsPage() {
  return (
    <ToolShell
      icon={Heart}
      title="Compatibility"
      highlight="Calculators"
      description="Explore your relationships with our fun calculators!"
      width="md"
    >
      <Tabs defaultValue="love" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="love"><Heart className="w-4 h-4 mr-2"/>Love</TabsTrigger>
          <TabsTrigger value="friendship"><Users className="w-4 h-4 mr-2"/>Friendship</TabsTrigger>
          <TabsTrigger value="flames"><Flame className="w-4 h-4 mr-2"/>FLAMES</TabsTrigger>
        </TabsList>
        <TabsContent value="love" className="mt-6">
           <CardDescription className="text-center mb-4">
              Enter two names to calculate your love compatibility score!
          </CardDescription>
          <LoveCompatibilityForm />
        </TabsContent>
        <TabsContent value="friendship" className="mt-6">
           <CardDescription className="text-center mb-4">
              Find out how strong your friendship bond is!
          </CardDescription>
          <FriendshipScoreForm />
        </TabsContent>
        <TabsContent value="flames" className="mt-6">
           <CardDescription className="text-center mb-4">
              Play the classic game to predict your relationship status.
          </CardDescription>
          <FlamesCalculatorForm />
        </TabsContent>
      </Tabs>

    </ToolShell>
  );
}
