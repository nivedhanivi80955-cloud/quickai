'use client';

import AuthButton from '@/components/auth-button';
import { Logo } from '@/components/logo';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center justify-between p-4 border-b">
        <Logo />
        <AuthButton />
      </header>
      <div className="flex flex-col items-center justify-center flex-1 p-4 text-center">
        <h1 className="text-4xl font-bold tracking-tight">Quick-Care AI</h1>
        <p className="text-muted-foreground mt-2 mb-6">
          Your personal AI health assistant to provide preliminary information.
        </p>
        <div className="flex gap-4">
          <Button asChild>
            <Link href="/application">Application</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/dashboard">Dashboard</Link>
          </Button>
          <Button asChild>
            <Link href="/chatbot">Dr. AI Chatbot</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
