'use server';

import { healthDiagnosis } from '@/ai/flows/project-idea-generation-flow';
import { createCase, updateCaseNotes } from '@/lib/data/workspaces';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const createCaseSchema = z.object({
  name: z.string().min(1, 'Case name is required.'),
  goal: z.string().min(10, 'Symptoms should be at least 10 characters.'),
});

type CreateCaseState = {
  errors?: {
    name?: string[];
    goal?: string[];
  };
  message?: string | null;
};

export async function createCaseAction(
  prevState: CreateCaseState,
  formData: FormData
): Promise<CreateCaseState> {
  const validatedFields = createCaseSchema.safeParse({
    name: formData.get('name'),
    goal: formData.get('goal'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { name, goal } = validatedFields.data;
  let newCaseId: string;

  try {
    const aiResponse = await healthDiagnosis({ symptoms: goal });

    if (!aiResponse) {
      throw new Error('AI failed to generate ideas.');
    }

    newCaseId = await createCase({
      name,
      goal,
      ...aiResponse,
    });
  } catch (error) {
    console.error(error);
    return { message: 'Failed to create case. Please try again.' };
  }

  revalidatePath('/');
  revalidatePath('/workspace');
  redirect(`/workspace/${newCaseId}`);
}

export async function updateNotesAction(workspaceId: string, notes: string) {
  try {
    await updateCaseNotes(workspaceId, notes);
    revalidatePath(`/workspace/${workspaceId}`);
    return { success: true, message: 'Notes saved successfully.' };
  } catch (error) {
    console.error(error);
    return { success: false, message: 'Failed to save notes.' };
  }
}
