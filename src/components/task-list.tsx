import type { Task } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TaskCard } from './task-card';

interface TaskListProps {
  title: string;
  tasks: Task[];
}

export function TaskList({ title, tasks }: TaskListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {tasks.length > 0 ? (
          <div className="space-y-4">
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            No tasks in this list.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
