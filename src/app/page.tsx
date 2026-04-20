import AuthButton from '@/components/auth-button';
import { Logo } from '@/components/logo';

export default function Home() {
  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center justify-between p-4 border-b">
        <Logo />
        <AuthButton />
      </header>
      <div className="flex flex-col items-center justify-center flex-1 p-4 sm:p-6 md:p-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight">Quick-Care AI</h1>
          <p className="text-muted-foreground mt-2">
            Your personal AI health assistant to provide preliminary information.
          </p>
        </div>
      </div>
    </div>
  );
}
