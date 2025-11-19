'use server';
/**
 * @fileOverview A resource allocation assistance AI agent.
 *
 * - allocateResources - A function that handles the resource allocation process.
 * - ResourceAllocationInput - The input type for the allocateResources function.
 * - ResourceAllocationOutput - The return type for the allocateResources function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ResourceAllocationInputSchema = z.object({
  projects: z.array(
    z.object({
      projectId: z.string().describe('Unique identifier for the project'),
      resourceRequirements: z
        .string()
        .describe(
          'List of resources required for the project, including quantity and type (e.g., 2 excavators, 5 workers, 100 tons of steel)'
        ),
      deadline: z
        .string()
        .describe(
          'The deadline for the project, formatted as YYYY-MM-DD (e.g., 2024-12-31)'
        ),
      priority: z
        .enum(['High', 'Medium', 'Low'])
        .describe('The priority of the project'),
    })
  ).describe('An array of project objects, each with its resource requirements, deadline, and priority.'),
  availableResources: z
    .string()
    .describe(
      'A list of available resources, including quantity and type (e.g., 3 excavators, 10 workers, 200 tons of steel)'
    ),
});
export type ResourceAllocationInput = z.infer<typeof ResourceAllocationInputSchema>;

const ResourceAllocationOutputSchema = z.object({
  allocationPlan: z.array(
    z.object({
      projectId: z.string().describe('The ID of the project.'),
      allocatedResources: z
        .string()
        .describe(
          'Resources allocated to the project, including quantity and type (e.g., 1 excavator, 3 workers, 50 tons of steel)'
        ),
      justification: z
        .string()
        .describe(
          'Explanation for why these specific resources were allocated to this project.'
        ),
    })
  ).describe('An array of resource allocation plans for each project.'),
});
export type ResourceAllocationOutput = z.infer<typeof ResourceAllocationOutputSchema>;

export async function allocateResources(
  input: ResourceAllocationInput
): Promise<ResourceAllocationOutput> {
  return allocateResourcesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'resourceAllocationPrompt',
  input: {schema: ResourceAllocationInputSchema},
  output: {schema: ResourceAllocationOutputSchema},
  prompt: `You are an expert construction project manager.

Given the following projects with their resource requirements, deadlines, and priorities, and a list of available resources, create an allocation plan that optimizes resource utilization and minimizes potential delays. Provide a justification for each resource allocation decision.

Projects:
{{#each projects}}
  - Project ID: {{projectId}}
    - Resource Requirements: {{resourceRequirements}}
    - Deadline: {{deadline}}
    - Priority: {{priority}}
{{/each}}

Available Resources: {{availableResources}}

Allocation Plan (JSON format):
`,config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
    ],
  },
});

const allocateResourcesFlow = ai.defineFlow(
  {
    name: 'allocateResourcesFlow',
    inputSchema: ResourceAllocationInputSchema,
    outputSchema: ResourceAllocationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
