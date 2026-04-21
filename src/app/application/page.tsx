import ApplicationForm from '@/components/application-form';
import { Logo } from '@/components/logo';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import AuthButton from '@/components/auth-button';

export default function ApplicationPage() {
  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center justify-between p-4 border-b">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/">
            <ArrowLeft />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <Logo />
        <AuthButton />
      </header>
      <div className="flex-1 flex flex-col items-center justify-start p-4 sm:p-6 md:p-8 overflow-auto">
        <div className="w-full max-w-lg py-8">
          <ApplicationForm />
        </div>
      </div>
    </div>
  );
}
