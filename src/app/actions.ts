'use server';

import { allocateResources } from '@/ai/flows/resource-allocation';
import { z } from 'zod';

const allocationSchema = z.object({
  projects: z.string().min(1, { message: 'Projects information is required.' }),
  availableResources: z
    .string()
    .min(1, { message: 'Available resources information is required.' }),
});

type AllocationState = {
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
  prevState: AllocationState,
  formData: FormData
): Promise<AllocationState> {
  const validatedFields = allocationSchema.safeParse({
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

const bookingSchema = z.object({
  fullName: z.string().min(2, { message: 'Full name is required.' }),
  email: z.string().email({ message: 'Invalid email address.' }),
  phone: z.string().optional(),
  service: z.string().min(1, { message: 'Please select a service.' }),
  projectAddress: z.string().min(5, { message: 'Project address is required.' }),
  projectType: z.enum(['New Construction', 'Renovation', 'Repair', 'Other']),
  description: z
    .string()
    .min(10, { message: 'Please provide a brief description.' }),
  startDate: z.string().optional(),
  budget: z.string().optional(),
});

type BookingState = {
  message?: string | null;
  errors?: {
    fullName?: string[];
    email?: string[];
    phone?: string[];
    service?: string[];
    projectAddress?: string[];
    projectType?: string[];
    description?: string[];
    startDate?: string[];
    budget?: string[];
  };
};

export async function handleBooking(
  prevState: BookingState,
  formData: FormData
): Promise<BookingState> {
  const validatedFields = bookingSchema.safeParse({
    fullName: formData.get('fullName'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    service: formData.get('service'),
    projectAddress: formData.get('projectAddress'),
    projectType: formData.get('projectType'),
    description: formData.get('description'),
    startDate: formData.get('startDate'),
    budget: formData.get('budget'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing Fields. Failed to submit booking.',
    };
  }

  const data = validatedFields.data;

  // Here you would typically save the data to a database (e.g., Firestore)
  // and send a notification (e.g., email) to your team.
  console.log('New Booking Request:', data);
  
  // For now, we'll just return a success message.
  return { message: `Thank you, ${data.fullName}! Your consultation request for "${data.service}" has been received. We will contact you shortly.` };
}
