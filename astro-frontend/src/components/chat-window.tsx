'use client';

import { useState, useEffect, useRef } from 'react';
import type { Astrologer, ChatMessage } from '@/lib/types';
import { chatMessages as initialMessages } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send, Phone, Video, Loader2, ArrowLeft } from 'lucide-react';import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { ScrollArea } from '@/components/ui/scroll-area';
import { chatWithAstrologer } from '@/ai/flows/chat-flow';
import { RechargeModal } from './recharge-modal';

interface ChatWindowProps {
  astrologer: Astrologer;
}

export function ChatWindow({ astrologer }: ChatWindowProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [newMessage, setNewMessage] = useState('');
    const router = useRouter();
  const [isThinking, setIsThinking] = useState(false);
  const [showRechargeModal, setShowRechargeModal] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
      if (viewport) {
        viewport.scrollTop = viewport.scrollHeight;
      }
    }
  }, [messages, isThinking]);
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();    if (newMessage.trim() === '' || isThinking) return;

    const userMessage: ChatMessage = {
      id: `msg${messages.length + 1}`,
      sender: 'user',
      text: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setNewMessage('');
    setIsThinking(true);

    try {
      const result = await chatWithAstrologer({
        astrologer,
        messages: updatedMessages,
      });

      if (result.response) {
        const astrologerResponse: ChatMessage = {
          id: `msg${updatedMessages.length + 1}`,
          sender: 'astrologer',
          text: result.response,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages(prev => [...prev, astrologerResponse]);
      }
    } catch (error) {
      console.error("Error calling chat flow:", error);
      const errorResponse: ChatMessage = {
          id: `msg${updatedMessages.length + 1}`,
          sender: 'astrologer',
          text: 'Sorry, I am having trouble connecting right now. Please try again in a moment.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, errorResponse]);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div className="flex h-full max-h-[100dvh] flex-col bg-background">
      <RechargeModal
        isOpen={showRechargeModal}
        onClose={() => setShowRechargeModal(false)}
        astrologer={astrologer}
      />
      <header className="night relative isolate z-10 flex shrink-0 items-center gap-1 overflow-hidden px-2 pb-2 pt-[max(0.5rem,env(safe-area-inset-top))] shadow-md sm:gap-2 sm:px-4">
        <div className="aurora aurora-night" />
        <Button
          variant="ghost"
          size="icon"
          className="h-11 w-11 shrink-0 rounded-full text-inherit hover:bg-white/10 hover:text-inherit"
          onClick={() => router.back()}
          aria-label="Back"
        >
          <ArrowLeft />
        </Button>
        <div className="relative shrink-0">
          <Avatar className="h-10 w-10 ring-2 ring-primary sm:h-11 sm:w-11">
            <AvatarImage src={astrologer.avatar} alt={astrologer.name} />
            <AvatarFallback>{astrologer.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[hsl(var(--night))] bg-emerald-500" aria-hidden="true" />
        </div>
        <div className="ml-2 min-w-0 flex-grow">
          <h2 className="truncate font-headline text-base font-bold leading-tight sm:text-lg">{astrologer.name}</h2>
          <div className="flex items-center gap-2 text-xs">
            <span className="font-semibold text-emerald-400">Online</span>
            <span className="opacity-50" aria-hidden="true">•</span>
            <span className="text-gold font-semibold">₹{astrologer.price}/min</span>
          </div>
        </div>
        <div className="flex shrink-0 gap-1">
          <a href="tel:8897631939">
            <Button variant="ghost" size="icon" className="h-11 w-11 rounded-full text-inherit hover:bg-white/10 hover:text-inherit" aria-label="Call">
              <Phone className="h-5 w-5" />
            </Button>
          </a>
          <a href="tel:8897631939">
            <Button variant="ghost" size="icon" className="h-11 w-11 rounded-full text-inherit hover:bg-white/10 hover:text-inherit" aria-label="Video call">
              <Video className="h-5 w-5" />
            </Button>
          </a>
        </div>
      </header>

      <ScrollArea className="chat-scroll-area relative min-h-0 flex-grow bg-muted/30 px-3 py-4 sm:px-4" ref={scrollAreaRef}>
        <div className="mx-auto max-w-3xl space-y-3">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                'flex items-end gap-2 chat-message-in',
                message.sender === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              {message.sender === 'astrologer' && (
                <Avatar className="h-8 w-8 shrink-0">
                  <AvatarImage src={astrologer.avatar} alt={astrologer.name} />
                  <AvatarFallback>{astrologer.name.charAt(0)}</AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  'max-w-[82%] rounded-2xl px-3.5 py-2.5 shadow-sm md:max-w-md',
                  message.sender === 'user'
                    ? 'rounded-br-md bg-[hsl(var(--gold-soft))] text-foreground'
                    : 'rounded-bl-md border bg-card text-card-foreground'
                )}
              >
                <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">{message.text}</p>
                <p className="mt-1 text-right text-xs text-muted-foreground">{message.timestamp}</p>
              </div>
            </div>
          ))}
          {isThinking && (
            <div className="flex items-end gap-2 justify-start chat-message-in">
              <Avatar className="h-8 w-8 shrink-0">
                <AvatarImage src={astrologer.avatar} alt={astrologer.name} />
                <AvatarFallback>{astrologer.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex items-center rounded-2xl rounded-bl-md border bg-card px-4 py-3 shadow-sm">
                  <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      <footer className="shrink-0 border-t bg-card px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-4">
        <form onSubmit={handleSendMessage} className="mx-auto flex max-w-3xl items-center gap-2">
          <Input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message..."
            autoComplete="off"
            disabled={isThinking}
            className="h-11 rounded-full bg-background px-4"
          />
          <Button type="submit" size="icon" disabled={isThinking} className="h-11 w-11 shrink-0 rounded-full">
            {isThinking ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
            <span className="sr-only">Send</span>
          </Button>
        </form>
      </footer>
    </div>
  );
}
