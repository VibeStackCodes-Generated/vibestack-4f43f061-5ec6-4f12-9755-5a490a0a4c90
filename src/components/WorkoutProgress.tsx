import { motion } from 'framer-motion';
import { Dumbbell, Flame } from 'lucide-react';

interface WorkoutProgressProps {
  completed: number;
  total: number;
}

export function WorkoutProgress({ completed, total }: WorkoutProgressProps) {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  const isComplete = completed === total && total > 0;

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          {isComplete ? (
            <Flame className="w-5 h-5 text-amber-400" />
          ) : (
            <Dumbbell className="w-5 h-5 text-blue-400" />
          )}
          <span className="text-sm font-semibold text-foreground">
            {isComplete ? 'Workout Complete!' : 'Workout Progress'}
          </span>
        </div>
        <span className="text-sm font-bold text-blue-400">
          {completed}/{total}
        </span>
      </div>
      <div className="w-full h-3 bg-secondary rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${
            isComplete
              ? 'bg-gradient-to-r from-amber-500 to-amber-400'
              : 'bg-gradient-to-r from-blue-600 to-blue-400'
          }`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
      <p className="text-xs text-muted-foreground mt-1.5">
        {isComplete
          ? 'Great session! Time to recover. 💪'
          : `${percentage}% complete — keep pushing!`}
      </p>
    </div>
  );
}
