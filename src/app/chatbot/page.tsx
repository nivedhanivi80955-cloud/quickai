'use client';

import { useState, useRef, useEffect } from 'react';
import { useUser } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Send, Bot, User as UserIcon } from 'lucide-react';
import Link from 'next/link';
import { Logo } from '@/components/logo';
import AuthButton from '@/components/auth-button';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { continueChat } from '@/ai/flows/chat';
import { ChatMessage } from '@/ai/schemas';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export default function ChatbotPage() {
  const { user, isUserLoading } = useUser();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', content: input };
    const newMessages: ChatMessage[] = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const response = await continueChat({ messages: newMessages });
      const aiMessage: ChatMessage = { role: 'model', content: response.message };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("Error getting AI response:", error);
      const errorMessage: ChatMessage = {
        role: 'model',
        content: 'Sorry, I encountered an error. Please try again.',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/">
              <ArrowLeft />
              <span className="sr-only">Back</span>
            </Link>
          </Button>
          <Logo />
        </div>
        <AuthButton />
      </header>
      <div className="flex-1 flex flex-col overflow-hidden">
        <div ref={scrollAreaRef} className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((message, index) => (
            <div
              key={index}
              className={cn('flex items-start gap-4', {
                'justify-end': message.role === 'user',
              })}
            >
              {message.role === 'model' && (
                <Avatar className="h-8 w-8">
                  <AvatarFallback>
                    <Bot />
                  </AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  'max-w-md lg:max-w-2xl p-3 rounded-lg whitespace-pre-wrap',
                  {
                    'bg-primary text-primary-foreground': message.role === 'user',
                    'bg-muted': message.role === 'model',
                  }
                )}
              >
                {message.content}
              </div>
              {message.role === 'user' && (
                <Avatar className="h-8 w-8">
                  <AvatarFallback>
                    <UserIcon />
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start gap-4">
               <Avatar className="h-8 w-8">
                  <AvatarFallback>
                    <Bot />
                  </AvatarFallback>
                </Avatar>
              <div className="bg-muted p-3 rounded-lg">
                <LoadingSpinner className="h-5 w-5" />
              </div>
            </div>
          )}
        </div>
        <div className="p-4 border-t bg-background">
          <form onSubmit={handleSendMessage} className="flex items-center gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={user ? "Ask Dr. AI a question..." : "Please log in to chat"}
              disabled={isLoading || isUserLoading || !user}
            />
            <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
              <Send />
              <span className="sr-only">Send</span>
            </Button>
          </form>
          {!user && !isUserLoading && (
            <p className="text-sm text-center text-muted-foreground mt-2">
              Please log in to start a conversation with Dr. AI.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
