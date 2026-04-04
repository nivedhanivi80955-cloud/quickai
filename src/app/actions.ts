'use server';

import { projectIdeaGeneration } from '@/ai/flows/project-idea-generation-flow';
import { createWorkspace, updateWorkspaceNotes } from '@/lib/data/workspaces';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const createWorkspaceSchema = z.object({
  name: z.string().min(1, 'Project name is required.'),
  goal: z.string().min(10, 'Project goal should be at least 10 characters.'),
});

type CreateWorkspaceState = {
  errors?: {
    name?: string[];
    goal?: string[];
  };
  message?: string | null;
};

export async function createWorkspaceAction(
  prevState: CreateWorkspaceState,
  formData: FormData
): Promise<CreateWorkspaceState> {
  const validatedFields = createWorkspaceSchema.safeParse({
    name: formData.get('name'),
    goal: formData.get('goal'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { name, goal } = validatedFields.data;
  let newWorkspaceId: string;

  try {
    const aiResponse = await projectIdeaGeneration({ prompt: goal });

    if (!aiResponse) {
      throw new Error('AI failed to generate ideas.');
    }

    newWorkspaceId = await createWorkspace({
      name,
      goal,
      ...aiResponse,
    });
  } catch (error) {
    console.error(error);
    return { message: 'Failed to create workspace. Please try again.' };
  }

  revalidatePath('/');
  revalidatePath('/workspace');
  redirect(`/workspace/${newWorkspaceId}`);
}

export async function updateNotesAction(workspaceId: string, notes: string) {
  try {
    await updateWorkspaceNotes(workspaceId, notes);
    revalidatePath(`/workspace/${workspaceId}`);
    return { success: true, message: 'Notes saved successfully.' };
  } catch (error) {
    console.error(error);
    return { success: false, message: 'Failed to save notes.' };
  }
}
