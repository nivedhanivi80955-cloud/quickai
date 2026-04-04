import { getCases } from '@/lib/data/workspaces';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, LayoutDashboard } from 'lucide-react';
import Link from 'next/link';

export default async function Home() {
  const cases = await getCases();

  return (
    <div className="p-4 sm:p-6 md:p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight">Quick-Care AI</h1>
        <p className="text-muted-foreground mt-2">
          Your personal AI health assistant to provide preliminary information.
        </p>
      </div>

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <LayoutDashboard className="w-6 h-6" />
          <span>Your Cases</span>
        </h2>
        <Link href="/new" passHref>
          <Button>
            <Plus className="mr-2 h-4 w-4" /> New Case
          </Button>
        </Link>
      </div>

      {cases.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center py-20 border-2 border-dashed rounded-lg">
          <h3 className="text-xl font-medium text-muted-foreground">No cases yet</h3>
          <p className="text-muted-foreground mt-2 mb-6 max-w-sm">
            Get started by creating a new case. Let AI provide some preliminary information.
          </p>
          <Link href="/new" passHref>
            <Button>
              <Plus className="mr-2 h-4 w-4" /> Create Case
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {cases.map((caseItem) => (
            <Link href={`/workspace/${caseItem.id}`} key={caseItem.id} className="block">
              <Card className="h-full hover:border-primary transition-colors flex flex-col">
                <CardHeader>
                  <CardTitle>{caseItem.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription className="line-clamp-3">{caseItem.goal}</CardDescription>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
