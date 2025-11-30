'use client';

import { useTasks } from '@/context/task-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  isToday,
  isPast,
  isThisWeek,
  startOfToday,
} from 'date-fns';
import { CalendarCheck, AlertTriangle, CheckCircle } from 'lucide-react';

export function QuickStats() {
  const { tasks } = useTasks();
  const today = startOfToday();

  const tasksDueToday = tasks.filter(
    (task) => !task.completed && isToday(new Date(task.dueDate))
  ).length;

  const overdueTasks = tasks.filter(
    (task) => !task.completed && isPast(new Date(task.dueDate)) && !isToday(new Date(task.dueDate))
  ).length;

  const completedThisWeek = tasks.filter(
    (task) =>
      task.completed && isThisWeek(new Date(task.dueDate), { weekStartsOn: 1 })
  ).length;

  const stats = [
    {
      title: 'Tasks for Today',
      value: tasksDueToday,
      icon: CalendarCheck,
      color: 'text-blue-500',
    },
    {
      title: 'Overdue Tasks',
      value: overdueTasks,
      icon: AlertTriangle,
      color: 'text-red-500',
    },
    {
      title: 'Completed This Week',
      value: completedThisWeek,
      icon: CheckCircle,
      color: 'text-green-500',
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 text-muted-foreground ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
