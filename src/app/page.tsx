import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="p-4 sm:p-6 md:p-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight">Quick-Care AI</h1>
        <p className="text-muted-foreground mt-2">
          Your personal AI health assistant to provide preliminary information.
        </p>
      </div>

      <div className="flex flex-col items-center justify-center text-center py-20 border-2 border-dashed rounded-lg bg-card">
        <h3 className="text-xl font-medium">Start a new case</h3>
        <p className="text-muted-foreground mt-2 mb-6 max-w-sm">
          Get started by describing your symptoms. Let our AI provide some preliminary information and suggestions.
        </p>
        <Link href="/new" passHref>
          <Button>
            <Plus className="mr-2 h-4 w-4" /> Create New Case
          </Button>
        </Link>
      </div>
    </div>
  );
}
