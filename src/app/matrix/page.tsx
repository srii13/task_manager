'use client';

import { PageHeader } from '@/components/page-header';
import { useTasks } from '@/context/task-context';
import { MatrixQuadrant } from '@/components/matrix/matrix-quadrant';

export default function MatrixPage() {
  const { tasks } = useTasks();

  const doTasks = tasks.filter(
    (task) => !task.completed && task.isUrgent && task.isImportant
  );
  const decideTasks = tasks.filter(
    (task) => !task.completed && !task.isUrgent && task.isImportant
  );
  const delegateTasks = tasks.filter(
    (task) => !task.completed && task.isUrgent && !task.isImportant
  );
  const deleteTasks = tasks.filter(
    (task) => !task.completed && !task.isUrgent && !task.isImportant
  );

  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Eisenhower Matrix" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <MatrixQuadrant
          title="Urgent & Important"
          description="Do these tasks first."
          tasks={doTasks}
          borderColor="border-red-500"
        />
        <MatrixQuadrant
          title="Important, Not Urgent"
          description="Schedule these tasks."
          tasks={decideTasks}
          borderColor="border-blue-500"
        />
        <MatrixQuadrant
          title="Urgent, Not Important"
          description="Delegate these tasks."
          tasks={delegateTasks}
          borderColor="border-yellow-500"
        />
        <MatrixQuadrant
          title="Not Urgent, Not Important"
          description="Eliminate these tasks."
          tasks={deleteTasks}
          borderColor="border-green-500"
        />
      </div>
    </div>
  );
}
