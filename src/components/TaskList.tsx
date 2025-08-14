"use client"

import React, { useState } from 'react';
import type { Task } from '@/types';
import { TaskItem } from './TaskItem';
import { ScrollArea } from '@/components/ui/scroll-area';

interface TaskListProps {
  tasks: Task[];
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  reorderTasks: (draggedId: string, targetId: string) => void;
}

export function TaskList({ tasks, toggleTask, deleteTask, reorderTasks }: TaskListProps) {
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, taskId: string) => {
    setDraggedTaskId(taskId);
    e.dataTransfer.effectAllowed = 'move';
    e.currentTarget.style.opacity = '0.5';
    if (navigator.vibrate) navigator.vibrate(50);
  };

  const handleDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
    e.currentTarget.style.opacity = '1';
    setDraggedTaskId(null);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, targetTaskId: string) => {
    e.preventDefault();
    if (draggedTaskId && draggedTaskId !== targetTaskId) {
      reorderTasks(draggedTaskId, targetTaskId);
    }
  };

  return (
    <ScrollArea className="h-80 w-full pr-4">
      <div className="space-y-2">
        {tasks.length > 0 ? (
          tasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              toggleTask={toggleTask}
              deleteTask={deleteTask}
              onDragStart={(e) => handleDragStart(e, task.id)}
              onDragEnd={handleDragEnd}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, task.id)}
            />
          ))
        ) : (
          <div className="text-center py-10 text-muted-foreground">
            <p className="text-lg">Your tower is empty!</p>
            <p>Add a task to start building.</p>
          </div>
        )}
      </div>
    </ScrollArea>
  );
}
