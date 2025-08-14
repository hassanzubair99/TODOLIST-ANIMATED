"use client"

import React, { useState } from 'react';
import type { Task } from '@/types';
import { TaskItem } from './TaskItem';
import { ScrollArea } from '@/components/ui/scroll-area';
import { AnimatePresence, motion } from 'framer-motion';

interface TaskListProps {
  tasks: Task[];
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  reorderTasks: (draggedId: string, targetId: string) => void;
  playAlarm: () => void;
}

export function TaskList({ tasks, toggleTask, deleteTask, reorderTasks, playAlarm }: TaskListProps) {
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
          <AnimatePresence>
            {tasks.map((task, index) => (
              <motion.div
                key={task.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1], delay: index * 0.05 }}
                className="origin-bottom"
              >
                <TaskItem
                  task={task}
                  toggleTask={toggleTask}
                  deleteTask={deleteTask}
                  playAlarm={playAlarm}
                  onDragStart={(e) => handleDragStart(e, task.id)}
                  onDragEnd={handleDragEnd}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, task.id)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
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
