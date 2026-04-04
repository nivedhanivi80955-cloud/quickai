import { getCaseById } from '@/lib/data/workspaces';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import NotesEditor from '@/components/notes-editor';
import { Lightbulb, Beaker, HeartPulse, Book, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default async function WorkspacePage({ params }: { params: { id: string } }) {
  const caseData = await getCaseById(params.id);

  if (!caseData) {
    notFound();
  }

  const sections = [
    { title: 'Possible Conditions', icon: Lightbulb, data: caseData.possibleConditions },
    { title: 'Recommended Tests', icon: Beaker, data: caseData.recommendedTests },
    { title: 'Lifestyle Suggestions', icon: HeartPulse, data: caseData.lifestyleSuggestions },
  ];

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold">{caseData.name}</h1>
        <p className="text-lg text-muted-foreground mt-2">{caseData.goal}</p>
      </div>

      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Disclaimer</AlertTitle>
        <AlertDescription>
          The information provided by the AI is for informational purposes only and does not constitute medical advice. Always consult with a qualified healthcare professional for any health concerns or before making any decisions related to your health.
        </AlertDescription>
      </Alert>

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
                <span>Private Notes</span>
              </CardTitle>
              <CardDescription>Add your own notes and observations here. This is not shared.</CardDescription>
            </CardHeader>
            <CardContent>
              <NotesEditor workspaceId={caseData.id} initialNotes={caseData.notes || ''} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
