import type { Project } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface ProjectBadgeProps {
  project: Project;
  className?: string;
}

export function ProjectBadge({ project, className }: ProjectBadgeProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <span className={cn('h-2 w-2 rounded-full', project.color)} />
      <span className="text-sm">{project.name}</span>
    </div>
  );
}
