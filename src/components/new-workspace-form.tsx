'use client';
import { useFormState, useFormStatus } from 'react-dom';
import { createCaseAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

const initialState = {
  message: null,
  errors: {},
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <LoadingSpinner className="mr-2 h-4 w-4" />
          Analyzing...
        </>
      ) : (
        'Analyze Symptoms'
      )}
    </Button>
  );
}

export default function NewWorkspaceForm() {
  const [state, dispatch] = useFormState(createCaseAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state?.message) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <form action={dispatch}>
      <Card>
        <CardHeader>
          <CardTitle>Case Details</CardTitle>
          <CardDescription>
            Provide a name for this case and a description of the symptoms. This information is for informational purposes only and is not medical advice.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Case Name</Label>
            <Input id="name" name="name" placeholder="e.g., John Doe - Annual Checkup" aria-required="true" />
            {state.errors?.name && (
              <p className="text-sm font-medium text-destructive">{state.errors.name[0]}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="goal">Symptoms / Health Concern</Label>
            <Textarea
              id="goal"
              name="goal"
              placeholder="e.g., 'Persistent cough for 2 weeks, occasional fever, and fatigue.'"
              rows={4}
              aria-required="true"
            />
            {state.errors?.goal && (
              <p className="text-sm font-medium text-destructive">{state.errors.goal[0]}</p>
            )}
          </div>
        </CardContent>
        <CardFooter>
          <SubmitButton />
        </CardFooter>
      </Card>
    </form>
  );
}
