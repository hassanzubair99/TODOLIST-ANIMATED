"use client";

import React, { useRef, useMemo, useCallback, useEffect } from 'react';
import { useTasks } from '@/hooks/use-tasks';
import { AddTaskForm } from '@/components/AddTaskForm';
import { TaskList } from '@/components/TaskList';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { BlockTower } from '@/components/BlockTower';
import Iridescence from '@/components/Iridescence';
import { motion } from 'framer-motion';

export default function TaskCraft() {
  const { tasks, addTask, toggleTask, deleteTask, reorderTasks, isInitialized } = useTasks();
  const perspectiveWrapperRef = useRef<HTMLDivElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
  }, []);

  const playAlarm = useCallback(() => {
    if (!audioContextRef.current) return;
    const oscillator = audioContextRef.current.createOscillator();
    const gainNode = audioContextRef.current.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContextRef.current.destination);
    
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(440, audioContextRef.current.currentTime);
    gainNode.gain.setValueAtTime(0.5, audioContextRef.current.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioContextRef.current.currentTime + 1);
    
    oscillator.start(audioContextRef.current.currentTime);
    oscillator.stop(audioContextRef.current.currentTime + 1);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { current } = perspectiveWrapperRef;
    if (!current) return;

    const { clientX, clientY, currentTarget } = e;
    const { width, height, left, top } = currentTarget.getBoundingClientRect();
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;

    current.style.setProperty('--rotate-x', `${-y * 15}deg`);
    current.style.setProperty('--rotate-y', `${x * 15}deg`);
    current.style.setProperty('--glow-x', `${x * 100}%`);
    current.style.setProperty('--glow-y', `${y * 100}%`);
  };

  const handleMouseLeave = () => {
    const { current } = perspectiveWrapperRef;
    if (!current) return;
    current.style.setProperty('--rotate-x', '0deg');
    current.style.setProperty('--rotate-y', '0deg');
  };

  const completionPercentage = useMemo(() => {
    if (tasks.length === 0) return 0;
    const completedTasks = tasks.filter(task => task.completed).length;
    return (completedTasks / tasks.length) * 100;
  }, [tasks]);

  return (
    <main className="min-h-screen w-full bg-background text-foreground font-body overflow-hidden relative">
      <div className="absolute inset-0 z-0">
        <Iridescence mouseReact={false} />
      </div>
      <div className="container mx-auto p-4 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative z-10">
        <div className="h-[400px] md:h-[600px] w-full relative">
          <BlockTower tasks={tasks} toggleTask={toggleTask} />
        </div>
        
        <div 
          className="relative"
          style={{ perspective: '2000px' }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <motion.div
            ref={perspectiveWrapperRef}
            className="transition-transform duration-100 ease-out"
            style={{ transform: 'rotateX(var(--rotate-x, 0)) rotateY(var(--rotate-y, 0))' }}
             animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
          >
             <Card className="bg-white/10 backdrop-blur-md border-white/20 shadow-2xl shadow-black/50 overflow-hidden relative">
               <div
                  className="pointer-events-none absolute inset-0 opacity-20 transition-opacity duration-300"
                  style={{
                    background: 'radial-gradient(circle at var(--glow-x, 50%) var(--glow-y, 50%), hsl(var(--primary) / 0.25), transparent 40%)',
                  }}
                />
              <CardHeader>
                <CardTitle className="text-3xl font-headline tracking-wider text-black">TaskCraft 3D</CardTitle>
                <p className="text-black/70">The next dimension of productivity.</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <AddTaskForm addTask={addTask} />
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm text-black/70">
                    <span>Progress</span>
                    <span>{Math.round(completionPercentage)}%</span>
                  </div>
                  <Progress value={completionPercentage} className="h-3" />
                </div>
                {isInitialized ? (
                  <TaskList tasks={tasks} toggleTask={toggleTask} deleteTask={deleteTask} reorderTasks={reorderTasks} playAlarm={playAlarm} />
                ) : (
                  <div className="text-center p-8">Loading tasks...</div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
