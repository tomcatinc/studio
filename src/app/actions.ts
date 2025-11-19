'use server';

import { allocateResources } from '@/ai/flows/resource-allocation';
import { z } from 'zod';

const schema = z.object({
  projects: z.string().min(1, { message: 'Projects information is required.' }),
  availableResources: z
    .string()
    .min(1, { message: 'Available resources information is required.' }),
});

type State = {
  message?: string | null;
  allocationPlan?: {
    projectId: string;
    allocatedResources: string;
    justification: string;
  }[];
  errors?: {
    projects?: string[];
    availableResources?: string[];
  };
};

export async function handleResourceAllocation(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = schema.safeParse({
    projects: formData.get('projects'),
    availableResources: formData.get('availableResources'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing Fields. Failed to Allocate Resources.',
    };
  }

  const { projects, availableResources } = validatedFields.data;

  try {
    const projectArray = projects.split('\n').map((p) => {
      const parts = p.split(';');
      return {
        projectId: parts[0] || '',
        resourceRequirements: parts[1] || '',
        deadline: parts[2] || '',
        priority: (parts[3] as 'High' | 'Medium' | 'Low') || 'Medium',
      };
    });

    const result = await allocateResources({
      projects: projectArray,
      availableResources: availableResources,
    });

    if (result && result.allocationPlan) {
      return {
        message: 'Resources allocated successfully.',
        allocationPlan: result.allocationPlan,
      };
    } else {
      return { message: 'Failed to generate allocation plan.' };
    }
  } catch (error) {
    console.error(error);
    return { message: 'An unexpected error occurred.' };
  }
}
