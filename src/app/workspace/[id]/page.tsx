import { getWorkspaceById } from '@/lib/data/workspaces';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import NotesEditor from '@/components/notes-editor';
import { Lightbulb, Wrench, Cpu, Book } from 'lucide-react';

export default async function WorkspacePage({ params }: { params: { id: string } }) {
  const workspace = await getWorkspaceById(params.id);

  if (!workspace) {
    notFound();
  }

  const sections = [
    { title: 'Project Concepts', icon: Lightbulb, data: workspace.projectConcepts },
    { title: 'Feature Suggestions', icon: Wrench, data: workspace.featureSuggestions },
    { title: 'Technology Stack', icon: Cpu, data: workspace.technologyStack },
  ];

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold">{workspace.name}</h1>
        <p className="text-lg text-muted-foreground mt-2">{workspace.goal}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="space-y-8">
          {sections.map(
            (section) =>
              section.data &&
              section.data.length > 0 && (
                <Card key={section.title}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <section.icon className="h-5 w-5" />
                      <span>{section.title}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                      {section.data.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )
          )}
        </div>
        <div className="space-y-8 lg:sticky lg:top-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Book className="h-5 w-5" />
                <span>Project Notes</span>
              </CardTitle>
              <CardDescription>Add your own notes and ideas here.</CardDescription>
            </CardHeader>
            <CardContent>
              <NotesEditor workspaceId={workspace.id} initialNotes={workspace.notes || ''} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
