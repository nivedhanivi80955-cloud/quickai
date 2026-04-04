import { getWorkspaces } from '@/lib/data/workspaces';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, LayoutDashboard } from 'lucide-react';
import Link from 'next/link';

export default async function Home() {
  const workspaces = await getWorkspaces();

  return (
    <div className="p-4 sm:p-6 md:p-8 h-full">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <LayoutDashboard className="w-6 h-6" />
          <span>Workspaces</span>
        </h1>
        <Link href="/new" passHref>
          <Button>
            <Plus className="mr-2 h-4 w-4" /> New Project
          </Button>
        </Link>
      </div>

      {workspaces.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center py-20 border-2 border-dashed rounded-lg h-[calc(100%-100px)]">
          <h2 className="text-xl font-medium text-muted-foreground">No projects yet</h2>
          <p className="text-muted-foreground mt-2 mb-6 max-w-sm">
            Get started by creating a new project. Let AI help you brainstorm ideas.
          </p>
          <Link href="/new" passHref>
            <Button>
              <Plus className="mr-2 h-4 w-4" /> Create Project
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {workspaces.map((workspace) => (
            <Link href={`/workspace/${workspace.id}`} key={workspace.id} className="block">
              <Card className="h-full hover:border-primary transition-colors flex flex-col">
                <CardHeader>
                  <CardTitle>{workspace.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription className="line-clamp-3">{workspace.goal}</CardDescription>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
