import { motion } from 'framer-motion';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { Exercise } from '@/lib/workout-data';

interface ExerciseCardProps {
  exercise: Exercise;
  index: number;
  onToggle: (id: string) => void;
}

export function ExerciseCard({ exercise, index, onToggle }: ExerciseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.08, duration: 0.35 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onToggle(exercise.id)}
      className={cn(
        'flex items-center gap-3 sm:gap-4 p-3.5 sm:p-4 rounded-xl border cursor-pointer transition-all duration-300 group',
        exercise.completed
          ? 'bg-blue-500/10 border-blue-500/30'
          : 'bg-secondary/40 border-border hover:border-blue-500/30 hover:bg-secondary/70'
      )}
    >
      <div className="flex-shrink-0" onClick={(e) => e.stopPropagation()}>
        <Checkbox
          checked={exercise.completed}
          onCheckedChange={() => onToggle(exercise.id)}
          className={cn(
            'w-6 h-6 rounded-md border-2 transition-all duration-200',
            exercise.completed
              ? 'border-blue-500 bg-blue-500 data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500'
              : 'border-slate-700 group-hover:border-blue-500/50'
          )}
        />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h3 className={cn(
            'text-sm sm:text-base font-semibold truncate transition-all duration-200',
            exercise.completed ? 'text-blue-400 line-through opacity-70' : 'text-foreground'
          )}>
            {exercise.name}
          </h3>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="secondary" className="text-[10px] sm:text-xs font-medium bg-secondary/80 text-muted-foreground px-2 py-0.5">
            {exercise.muscleGroup}
          </Badge>
          <span className={cn(
            'text-xs sm:text-sm font-mono transition-colors',
            exercise.completed ? 'text-blue-400/60' : 'text-muted-foreground'
          )}>
            {exercise.sets} × {exercise.reps}
          </span>
        </div>
      </div>

      <div className={cn(
        'flex-shrink-0 text-right transition-all duration-200',
        exercise.completed ? 'opacity-60' : ''
      )}>
        <span className="text-lg sm:text-xl font-bold text-foreground">{exercise.weight}</span>
        <span className="text-xs text-muted-foreground ml-0.5">{exercise.unit}</span>
      </div>
    </motion.div>
  );
}
