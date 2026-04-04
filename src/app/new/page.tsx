import NewWorkspaceForm from '@/components/new-workspace-form';

export default function NewWorkspacePage() {
  return (
    <div className="container mx-auto max-w-2xl py-12 px-4">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold">Start a New Case</h1>
        <p className="text-muted-foreground mt-2">
          Describe the symptoms or health concern and our AI will provide some preliminary information.
        </p>
      </div>
      <NewWorkspaceForm />
    </div>
  );
}
