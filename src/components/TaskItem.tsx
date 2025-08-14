"use client"

import React, { useState, useEffect } from 'react';
import type { Task } from '@/types';
import { getIcon } from '@/components/icons';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { X, Bell } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface TaskItemProps {
  task: Task;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  onDragStart: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragEnd: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragOver: (e: React.DragEvent<HTMLDivElement>) => void;
  onDrop: (e: React.DragEvent<HTMLDivElement>) => void;
  playAlarm: () => void;
}

const Countdown = ({ dueDate, task, playAlarm }: { dueDate: number, task: Task, playAlarm: () => void }) => {
  const { toast } = useToast();
  const [remainingTime, setRemainingTime] = useState(dueDate - Date.now());

  useEffect(() => {
    if (task.completed) return;

    const interval = setInterval(() => {
      const newRemainingTime = dueDate - Date.now();
      if (newRemainingTime <= 0) {
        clearInterval(interval);
        setRemainingTime(0);
        if (!task.completed) {
            playAlarm();
            if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
            toast({
                title: "Time's up!",
                description: `Your task "${task.text}" is due.`,
                variant: 'destructive',
            });
        }
      } else {
        setRemainingTime(newRemainingTime);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [dueDate, task, toast, playAlarm]);
  
  if (remainingTime <= 0 || task.completed) return null;

  const seconds = Math.floor((remainingTime / 1000) % 60);
  const minutes = Math.floor((remainingTime / (1000 * 60)) % 60);
  const hours = Math.floor((remainingTime / (1000 * 60 * 60)) % 24);

  return (
    <div className="text-xs text-muted-foreground flex items-center gap-1">
        <Bell className="h-3 w-3" />
        {hours > 0 && `${hours}h `}
        {minutes > 0 && `${minutes}m `}
        {seconds}s
    </div>
  );
};


export function TaskItem({ task, toggleTask, deleteTask, playAlarm, ...dragProps }: TaskItemProps) {
  const Icon = getIcon(task.icon);

  return (
    <div
      draggable
      {...dragProps}
      className={cn(
        "group flex items-center gap-4 p-3 rounded-lg bg-black/5 hover:bg-black/10 transition-all duration-300 cursor-grab active:cursor-grabbing",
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
      <div className="flex-grow">
        <label
          htmlFor={`task-${task.id}`}
          className={cn(
            "text-sm transition-all duration-300 text-black",
            task.completed && "line-through text-muted-foreground"
          )}
        >
          {task.text}
        </label>
         {task.dueDate && <Countdown dueDate={task.dueDate} task={task} playAlarm={playAlarm} />}
      </div>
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
