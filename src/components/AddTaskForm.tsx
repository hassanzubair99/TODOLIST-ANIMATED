"use client"

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { taskIcons, defaultIcon } from '@/components/icons';
import { Plus, Timer } from 'lucide-react';

interface AddTaskFormProps {
  addTask: (text: string, icon: string, minutes?: number) => void;
}

export function AddTaskForm({ addTask }: AddTaskFormProps) {
  const [text, setText] = useState('');
  const [icon, setIcon] = useState(defaultIcon);
  const [minutes, setMinutes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      const duration = minutes ? parseInt(minutes, 10) : undefined;
      addTask(text.trim(), icon, duration);
      setText('');
      setMinutes('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row flex-wrap items-center gap-2">
      <div className="flex-grow flex w-full sm:w-auto gap-2">
        <Input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a new task..."
          className="bg-white/20 placeholder:text-black/50 flex-grow"
        />
        <div className="relative">
           <Timer className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-black/50" />
           <Input
            type="number"
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
            placeholder="Mins"
            className="w-24 bg-white/20 placeholder:text-black/50 pl-9"
            min="0"
          />
        </div>
      </div>
      <div className="flex gap-2 w-full sm:w-auto">
         <Select value={icon} onValueChange={setIcon}>
            <SelectTrigger className="w-full sm:w-[120px] bg-white/20">
              <SelectValue placeholder="Icon" />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(taskIcons).map(([key, { icon: Icon, label }]) => (
                <SelectItem key={key} value={key}>
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4" />
                    <span>{label}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button type="submit" size="icon" className="bg-accent hover:bg-accent/80">
            <Plus className="h-5 w-5" />
          </Button>
      </div>
    </form>
  );
}
