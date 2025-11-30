import { Task } from '@/lib/types';
import { cn } from '@/lib/utils';
import { TaskCard } from '@/components/task-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface MatrixQuadrantProps {
  title: string;
  description: string;
  tasks: Task[];
  borderColor: string;
}

export function MatrixQuadrant({ title, description, tasks, borderColor }: MatrixQuadrantProps) {
  return (
    <Card className={cn('border-t-4', borderColor)}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {tasks.length > 0 ? (
          tasks.map((task) => <TaskCard key={task.id} task={task} />)
        ) : (
          <div className="flex items-center justify-center h-24 border-2 border-dashed rounded-lg">
            <p className="text-sm text-muted-foreground">No tasks here.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
