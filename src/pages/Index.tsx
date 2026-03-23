import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Dumbbell, Zap } from 'lucide-react';
import { toast } from 'sonner';
import { WeeklyCalendar } from '@/components/WeeklyCalendar';
import { WorkoutProgress } from '@/components/WorkoutProgress';
import { ExerciseCard } from '@/components/ExerciseCard';
import { PersonalRecords } from '@/components/PersonalRecords';
import { RestTimer } from '@/components/RestTimer';
import { todaysExercises as initialExercises, personalRecords } from '@/lib/workout-data';
import type { Exercise } from '@/lib/workout-data';

export default function Index() {
  const [exercises, setExercises] = useState<Exercise[]>(initialExercises);

  const completedCount = exercises.filter((e) => e.completed).length;

  const handleToggle = useCallback((id: string) => {
    setExercises((prev) => {
      const updated = prev.map((ex) =>
        ex.id === id ? { ...ex, completed: !ex.completed } : ex
      );
      const exercise = prev.find((ex) => ex.id === id);
      if (exercise) {
        if (!exercise.completed) {
          const newCompleted = updated.filter((e) => e.completed).length;
          if (newCompleted === updated.length) {
            toast.success('Workout complete! 🔥', {
              description: 'All exercises finished. Great session!',
            });
          } else {
            toast.success(`${exercise.name} ✓`, {
              description: `${exercise.sets} × ${exercise.reps} @ ${exercise.weight} ${exercise.unit}`,
            });
          }
        }
      }
      return updated;
    });
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <Dumbbell className="w-4.5 h-4.5 text-blue-400" />
            </div>
            <div>
              <h1 className="text-base font-bold text-foreground leading-tight">IronLog</h1>
              <p className="text-[10px] text-muted-foreground leading-tight">Push Day — Chest & Triceps</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 bg-blue-500/10 px-2.5 py-1.5 rounded-full">
            <Zap className="w-3.5 h-3.5 text-blue-400" />
            <span className="text-xs font-semibold text-blue-400">Day 47</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-lg mx-auto px-4 py-5 space-y-6 pb-20">
        {/* Weekly Calendar Strip */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <WeeklyCalendar />
        </motion.section>

        {/* Progress Bar */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <WorkoutProgress completed={completedCount} total={exercises.length} />
        </motion.section>

        {/* Today's Exercises */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
              Today's Exercises
            </h2>
            <span className="text-xs text-muted-foreground">
              {completedCount} of {exercises.length} done
            </span>
          </div>
          <div className="space-y-2.5">
            {exercises.map((exercise, i) => (
              <ExerciseCard
                key={exercise.id}
                exercise={exercise}
                index={i}
                onToggle={handleToggle}
              />
            ))}
          </div>
        </motion.section>

        {/* Rest Timer */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <RestTimer />
        </motion.section>

        {/* Personal Records */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
        >
          <PersonalRecords records={personalRecords} />
        </motion.section>
      </main>
    </div>
  );
}
