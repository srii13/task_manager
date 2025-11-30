'use client';

import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CompletionChart } from '@/components/analytics/completion-chart';
import { ProjectDistributionChart } from '@/components/analytics/project-distribution-chart';
import { useTasks } from '@/context/task-context';
import { subDays, differenceInCalendarDays, isSameDay } from 'date-fns';
import { TrendingUp, Zap, Target } from 'lucide-react';

export default function AnalyticsPage() {
    const { tasks } = useTasks();

    const calculateStreak = () => {
        const completedDates = tasks
            .filter(t => t.completed)
            .map(t => new Date(t.dueDate))
            .sort((a, b) => b.getTime() - a.getTime());
        
        if (completedDates.length === 0) return 0;

        let streak = 0;
        let currentDate = new Date();

        if (completedDates.some(date => isSameDay(date, currentDate)) || completedDates.some(date => isSameDay(date, subDays(currentDate, 1)))) {
             streak = 1;
        } else {
            return 0;
        }
        
        let lastDate = completedDates.find(date => isSameDay(date, currentDate)) ? currentDate : subDays(currentDate, 1);
        if (!completedDates.some(date => isSameDay(date, lastDate))) return 0;

        for (let i = 0; i < completedDates.length; i++) {
            const date = completedDates[i];
            const nextDate = subDays(lastDate, 1);
            if (completedDates.some(d => isSameDay(d, nextDate))) {
                streak++;
                lastDate = nextDate;
            } else {
                break;
            }
        }
        
        return streak;
    };

    const completionStreak = calculateStreak();
    const totalCompleted = tasks.filter(t => t.completed).length;
    const focusRate = totalCompleted > 0 ? ((tasks.filter(t => t.completed && t.isImportant).length / totalCompleted) * 100).toFixed(0) : 0;


  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Analytics" />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Completion Streak</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{completionStreak} days</div>
                <p className="text-xs text-muted-foreground">Keep up the great work!</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Focus Rate</CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{focusRate}%</div>
                <p className="text-xs text-muted-foreground">Of completed tasks were important</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Completed</CardTitle>
                <Zap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">+{totalCompleted}</div>
                <p className="text-xs text-muted-foreground">Tasks since the beginning</p>
            </CardContent>
        </Card>
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
            <CompletionChart />
        </div>
        <div className="lg:col-span-2">
            <ProjectDistributionChart />
        </div>
      </div>
    </div>
  );
}
