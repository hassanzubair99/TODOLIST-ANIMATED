"use client"

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { taskIcons, defaultIcon } from '@/components/icons';
import { Plus } from 'lucide-react';

interface AddTaskFormProps {
  addTask: (text: string, icon: string) => void;
}

export function AddTaskForm({ addTask }: AddTaskFormProps) {
  const [text, setText] = useState('');
  const [icon, setIcon] = useState(defaultIcon);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      addTask(text.trim(), icon);
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <div className="flex-grow">
        <Input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a new task..."
          className="bg-white/20 placeholder:text-black/50"
        />
      </div>
      <Select value={icon} onValueChange={setIcon}>
        <SelectTrigger className="w-[120px] bg-white/20">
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
    </form>
  );
}
