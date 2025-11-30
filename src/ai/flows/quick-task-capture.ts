'use server';

/**
 * @fileOverview This file defines a Genkit flow for quickly capturing tasks using natural language input.
 *
 * It includes:
 * - `quickTaskCapture`: A function that takes a natural language task description and returns a structured task object.
 * - `QuickTaskCaptureInput`: The input type for the `quickTaskCapture` function (a string).
 * - `QuickTaskCaptureOutput`: The output type, representing the structured task object.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const QuickTaskCaptureInputSchema = z
  .string()
  .describe('A natural language description of the task to be created.');
export type QuickTaskCaptureInput = z.infer<typeof QuickTaskCaptureInputSchema>;

const QuickTaskCaptureOutputSchema = z.object({
  taskName: z.string().describe('The name of the task.'),
  dueDate: z.string().optional().describe('The due date of the task (ISO format).'),
  priority: z.enum(['high', 'medium', 'low']).optional().describe('The priority of the task.'),
  project: z.string().optional().describe('The project this task belongs to.'),
});
export type QuickTaskCaptureOutput = z.infer<typeof QuickTaskCaptureOutputSchema>;

export async function quickTaskCapture(
  input: QuickTaskCaptureInput
): Promise<QuickTaskCaptureOutput> {
  return quickTaskCaptureFlow(input);
}

const quickTaskCapturePrompt = ai.definePrompt({
  name: 'quickTaskCapturePrompt',
  input: {schema: QuickTaskCaptureInputSchema},
  output: {schema: QuickTaskCaptureOutputSchema},
  prompt: `You are a task management assistant. Your job is to extract structured information from natural language task descriptions.

  Analyze the following task description and extract the task name, due date, priority, and project, if present.  If the user does not specify the project, due date, or priority, omit those fields.

  Task Description: {{{$input}}}

  Ensure that the output is valid JSON conforming to the QuickTaskCaptureOutputSchema schema.
  `,
});

const quickTaskCaptureFlow = ai.defineFlow(
  {
    name: 'quickTaskCaptureFlow',
    inputSchema: QuickTaskCaptureInputSchema,
    outputSchema: QuickTaskCaptureOutputSchema,
  },
  async input => {
    const {output} = await quickTaskCapturePrompt(input);
    return output!;
  }
);
