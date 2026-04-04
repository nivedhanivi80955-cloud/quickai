'use client';
import { useState, useTransition } from 'react';
import { updateNotesAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { LoadingSpinner } from './ui/loading-spinner';

export default function NotesEditor({
  workspaceId,
  initialNotes,
}: {
  workspaceId: string;
  initialNotes: string;
}) {
  const [notes, setNotes] = useState(initialNotes);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleSave = () => {
    startTransition(async () => {
      const result = await updateNotesAction(workspaceId, notes);
      if (result.success) {
        toast({
          title: 'Success',
          description: result.message,
        });
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.message,
        });
      }
    });
  };

  return (
    <div className="space-y-4">
      <Textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Start writing your notes..."
        rows={10}
        className="text-base"
      />
      <Button onClick={handleSave} disabled={isPending || notes === initialNotes}>
        {isPending ? (
          <>
            <LoadingSpinner className="mr-2 h-4 w-4" />
            Saving...
          </>
        ) : (
          'Save Notes'
        )}
      </Button>
    </div>
  );
}
