'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import type { Task, Project } from '@/lib/types';
import { TASKS, PROJECTS } from '@/lib/data';

interface TaskContextType {
  tasks: Task[];
  projects: Project[];
  addTask: (task: Task) => void;
  toggleTaskCompletion: (taskId: string) => void;
  updateTaskMatrix: (
    taskId: string,
    isUrgent: boolean,
    isImportant: boolean
  ) => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [tasks, setTasks] = useState<Task[]>(TASKS);
  const [projects] = useState<Project[]>(PROJECTS);

  const addTask = useCallback((task: Task) => {
    setTasks((prevTasks) => [task, ...prevTasks]);
  }, []);

  const toggleTaskCompletion = useCallback((taskId: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  }, []);

  const updateTaskMatrix = useCallback(
    (taskId: string, isUrgent: boolean, isImportant: boolean) => {
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === taskId ? { ...task, isUrgent, isImportant } : task
        )
      );
    },
    []
  );

  return (
    <TaskContext.Provider
      value={{ tasks, projects, addTask, toggleTaskCompletion, updateTaskMatrix }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};
