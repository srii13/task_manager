'use server';

import { quickTaskCapture } from '@/ai/flows/quick-task-capture';
import { PROJECTS } from '@/lib/data';
import type { Task } from '@/lib/types';

export async function createTaskFromNlp(prompt: string): Promise<{
  success: boolean;
  task?: Task;
  error?: string;
}> {
  try {
    const nlpResult = await quickTaskCapture(prompt);

    if (!nlpResult || !nlpResult.taskName) {
      throw new Error('Could not understand the task description.');
    }

    let project = PROJECTS.find(p => p.id === 'proj-inbox'); // Default to Inbox
    if (nlpResult.project) {
        const foundProject = PROJECTS.find(p => p.name.toLowerCase() === nlpResult.project?.toLowerCase());
        if (foundProject) {
            project = foundProject;
        }
    }
    if (!project) {
        project = PROJECTS.find(p => p.id === 'proj-inbox')!;
    }

    const newTask: Task = {
      id: `task-${Date.now()}`,
      name: nlpResult.taskName,
      dueDate: nlpResult.dueDate ? new Date(nlpResult.dueDate).toISOString() : new Date().toISOString(),
      priority: nlpResult.priority || 'medium',
      project: project,
      isUrgent: false,
      isImportant: false,
      completed: false,
      subtasks: [],
    };

    return { success: true, task: newTask };
  } catch (error) {
    console.error('Error in createTaskFromNlp:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'An unknown error occurred.',
    };
  }
}
