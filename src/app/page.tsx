'use client';

import { useTasks } from '@/context/task-context';
import { PageHeader } from '@/components/page-header';
import { QuickStats } from '@/components/dashboard/quick-stats';
import { TaskList } from '@/components/task-list';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TaskCard } from '@/components/task-card';
import { isToday, isFuture } from 'date-fns';

export default function DashboardPage() {
  const { tasks } = useTasks();

  const tasksDueToday = tasks.filter(
    (task) => !task.completed && isToday(new Date(task.dueDate))
  );

  const nextPriorityTask = tasks
    .filter((task) => !task.completed && isFuture(new Date(task.dueDate)))
    .sort((a, b) => {
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      }
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    })[0];

  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Dashboard" />
      <QuickStats />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <TaskList title="Due Today" tasks={tasksDueToday} />
        </div>
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Next Priority</CardTitle>
            </CardHeader>
            <CardContent>
              {nextPriorityTask ? (
                <TaskCard task={nextPriorityTask} />
              ) : (
                <p className="text-sm text-muted-foreground">
                  No upcoming tasks.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
