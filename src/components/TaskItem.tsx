"use client"

import type { Task } from '@/types';
import { getIcon } from '@/components/icons';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import React from 'react';

interface TaskItemProps {
  task: Task;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  onDragStart: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragEnd: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragOver: (e: React.DragEvent<HTMLDivElement>) => void;
  onDrop: (e: React.DragEvent<HTMLDivElement>) => void;
}

export function TaskItem({ task, toggleTask, deleteTask, ...dragProps }: TaskItemProps) {
  const Icon = getIcon(task.icon);

  return (
    <div
      draggable
      {...dragProps}
      className={cn(
        "group flex items-center gap-4 p-3 rounded-lg bg-card-foreground/5 hover:bg-card-foreground/10 transition-all duration-300 cursor-grab active:cursor-grabbing",
        task.completed && "bg-green-500/10"
      )}
    >
      <Checkbox
        id={`task-${task.id}`}
        checked={task.completed}
        onCheckedChange={() => toggleTask(task.id)}
        className="border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
      />
      <Icon className={cn("h-5 w-5 shrink-0 glow-icon text-primary", task.completed && "opacity-50")} />
      <label
        htmlFor={`task-${task.id}`}
        className={cn(
          "flex-grow text-sm transition-all duration-300",
          task.completed && "line-through text-muted-foreground"
        )}
      >
        {task.text}
      </label>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => deleteTask(task.id)}
        className="h-7 w-7 rounded-full opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:bg-destructive/20 hover:text-destructive"
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  );
}
