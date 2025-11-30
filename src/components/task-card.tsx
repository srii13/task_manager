'use client';

import { format, isPast, isToday } from 'date-fns';
import { Clock, MoreVertical, Flag, ArrowUp, ArrowDown } from 'lucide-react';

import type { Task } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useTasks } from '@/context/task-context';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { ProjectBadge } from './project-badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface TaskCardProps {
  task: Task;
}

const priorityIcons = {
  high: <Flag className="h-4 w-4 text-red-500" />,
  medium: <Flag className="h-4 w-4 text-yellow-500" />,
  low: <Flag className="h-4 w-4 text-green-500" />,
};

export function TaskCard({ task }: TaskCardProps) {
  const { toggleTaskCompletion, updateTaskMatrix } = useTasks();
  const dueDate = new Date(task.dueDate);
  const isOverdue = isPast(dueDate) && !isToday(dueDate);

  return (
    <Card
      className={cn(
        'transition-all hover:shadow-md',
        task.completed && 'opacity-60'
      )}
    >
      <CardContent className="p-4 flex items-start gap-4">
        <Checkbox
          id={`task-${task.id}`}
          checked={task.completed}
          onCheckedChange={() => toggleTaskCompletion(task.id)}
          className="mt-1"
          aria-label={`Mark task ${task.name} as complete`}
        />
        <div className="flex-grow">
          <p
            className={cn(
              'font-medium',
              task.completed && 'line-through text-muted-foreground'
            )}
          >
            {task.name}
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
            <div
              className={cn(
                'flex items-center gap-1',
                isOverdue && 'text-red-500'
              )}
            >
              <Clock className="h-4 w-4" />
              <span>{format(dueDate, 'MMM d')}</span>
            </div>
            <ProjectBadge project={task.project} />
          </div>
        </div>
        <div className="flex items-center gap-2">
          {priorityIcons[task.priority]}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="p-1 rounded-md hover:bg-accent">
                <MoreVertical className="h-5 w-5 text-muted-foreground" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Matrix</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuRadioGroup
                value={
                  task.isUrgent && task.isImportant
                    ? 'ui'
                    : !task.isUrgent && task.isImportant
                    ? 'nui'
                    : task.isUrgent && !task.isImportant
                    ? 'uni'
                    : 'nuni'
                }
                onValueChange={(value) => {
                  if (value === 'ui') updateTaskMatrix(task.id, true, true);
                  if (value === 'nui') updateTaskMatrix(task.id, false, true);
                  if (value === 'uni') updateTaskMatrix(task.id, true, false);
                  if (value === 'nuni') updateTaskMatrix(task.id, false, false);
                }}
              >
                <DropdownMenuRadioItem value="ui">
                  Urgent & Important
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="nui">
                  Not Urgent & Important
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="uni">
                  Urgent & Not Important
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="nuni">
                  Not Urgent & Not Important
                </DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardContent>
    </Card>
  );
}
