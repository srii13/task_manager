export type Project = {
  id: string;
  name: string;
  color: string;
};

export type Task = {
  id: string;
  name: string;
  dueDate: string; // ISO string
  priority: 'low' | 'medium' | 'high';
  project: Project;
  isUrgent: boolean;
  isImportant: boolean;
  completed: boolean;
  subtasks: { id: string; name: string; completed: boolean }[];
};
