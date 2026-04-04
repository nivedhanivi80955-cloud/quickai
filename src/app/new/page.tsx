import NewWorkspaceForm from '@/components/new-workspace-form';

export default function NewWorkspacePage() {
  return (
    <div className="container mx-auto max-w-2xl py-12 px-4">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold">Create a New Project</h1>
        <p className="text-muted-foreground mt-2">
          Let's get your next idea off the ground. Describe your goal and let AI help you.
        </p>
      </div>
      <NewWorkspaceForm />
    </div>
  );
}
