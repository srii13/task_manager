'use client';

import { Pie, PieChart, Cell } from 'recharts';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  ChartConfig
} from '@/components/ui/chart';
import { useTasks } from '@/context/task-context';
import { useMemo } from 'react';

export function ProjectDistributionChart() {
  const { tasks, projects } = useTasks();

  const chartData = useMemo(() => {
    return projects.map((project) => ({
      project: project.name,
      tasks: tasks.filter((task) => task.project.id === project.id).length,
      fill: `var(--color-${project.id})`,
    })).filter(p => p.tasks > 0);
  }, [tasks, projects]);

  const chartConfig = useMemo(() => {
    const config: ChartConfig = {};
    projects.forEach(project => {
        const colorVar = project.color.replace('bg-', 'chart-').replace('-500', '');
        let chartColor;
        switch(project.color){
            case 'bg-red-500': chartColor = 'hsl(var(--chart-1))'; break;
            case 'bg-blue-500': chartColor = 'hsl(var(--chart-2))'; break;
            case 'bg-green-500': chartColor = 'hsl(var(--chart-3))'; break;
            case 'bg-gray-500': chartColor = 'hsl(var(--chart-4))'; break;
            default: chartColor = 'hsl(var(--chart-5))';
        }
        config[project.id] = {
            label: project.name,
            color: chartColor
        }
    })
    return config;
  }, [projects])


  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Distribution</CardTitle>
        <CardDescription>
          Distribution of all tasks across projects.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="tasks"
              nameKey="project"
              innerRadius={60}
              strokeWidth={5}
            />
            <ChartLegend
              content={<ChartLegendContent nameKey="project" />}
              className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
