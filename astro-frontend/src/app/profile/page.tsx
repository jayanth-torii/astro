import { getUserAction, getUserInteractionsAction } from '@/actions/auth';
import { redirect } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { User, Wallet, Star, History, Sparkles, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default async function ProfilePage() {
  const user = await getUserAction();
  if (!user) {
    redirect('/login');
  }

  const interactions = await getUserInteractionsAction();

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Hero Section */}
      <div className="relative bg-[#042338] text-white py-16 px-4 md:px-8 shadow-xl overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-50"></div>
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl opacity-50"></div>
        </div>
        
        <div className="container mx-auto max-w-5xl relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-primary to-blue-400 p-1 flex-shrink-0 shadow-xl shadow-primary/20">
            <div className="w-full h-full bg-[#042338] rounded-full flex items-center justify-center border-4 border-[#042338]">
              <User size={48} className="text-white opacity-80" />
            </div>
          </div>
          
          <div className="text-center md:text-left flex-1">
            <h1 className="text-4xl font-bold font-headline mb-2">{user.name}</h1>
            <p className="text-blue-200 text-lg">{user.email}</p>
            <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-4">
              <div className="flex items-center gap-3 bg-white/10 px-5 py-3 rounded-full backdrop-blur-md border border-white/10 shadow-inner">
                <Wallet size={20} className="text-green-400" />
                <span className="font-semibold text-lg">₹{user.walletBalance || 0}</span>
              </div>
              <div className="flex items-center gap-3 bg-white/10 px-5 py-3 rounded-full backdrop-blur-md border border-white/10 shadow-inner">
                <Star size={20} className="text-yellow-400" />
                <span className="font-semibold text-lg">{user.karmaPoints || 0} Karma</span>
              </div>
            </div>
          </div>
          
          <div className="mt-6 md:mt-0">
            <Link href="/wallet">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-6 shadow-lg shadow-primary/25 transition-all hover:scale-105 text-lg font-medium">
                Add Funds
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto max-w-5xl px-4 mt-16">
        <h2 className="text-3xl font-bold font-headline mb-8 flex items-center gap-3 text-primary">
          <History className="text-primary w-8 h-8" /> Your Cosmic Journey
        </h2>
        
        {interactions.length === 0 ? (
          <Card className="border-dashed border-2 bg-muted/20">
            <CardContent className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Sparkles size={40} className="text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-3">No interactions yet</h3>
              <p className="text-muted-foreground mb-8 max-w-md text-lg">
                You haven't consulted the stars or our AI tools yet. Start your journey of self-discovery today!
              </p>
              <Link href="/tools">
                <Button size="lg" className="rounded-full px-8">Explore Tools</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {interactions.map((interaction: any) => (
              <Card key={interaction._id} className="hover:shadow-2xl transition-all duration-300 border-primary/10 hover:border-primary/40 group overflow-hidden bg-gradient-to-b from-card to-muted/20">
                <CardHeader className="pb-4 border-b border-border/50 bg-muted/30">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl font-bold capitalize flex items-center gap-3 text-foreground/90">
                        <div className="p-2 bg-primary/10 rounded-full">
                          <Bot size={20} className="text-primary" />
                        </div>
                        {interaction.toolName.replace(/-/g, ' ')}
                      </CardTitle>
                      <CardDescription className="mt-2 text-sm ml-11">
                        {new Date(interaction.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="bg-card/50 rounded-xl p-5 max-h-64 overflow-y-auto text-sm text-foreground/80 leading-relaxed whitespace-pre-wrap border border-border/50 shadow-inner">
                    {(() => {
                       try {
                         const parsed = JSON.parse(interaction.response);
                         if (typeof parsed === 'string') return parsed;
                         if (parsed.markdown) return parsed.markdown;
                         if (parsed.traits) return `Traits:\n${parsed.traits.join('\n')}\n\nCareer:\n${parsed.career || ''}`;
                         return JSON.stringify(parsed, null, 2);
                       } catch (e) {
                         return interaction.response;
                       }
                    })()}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
