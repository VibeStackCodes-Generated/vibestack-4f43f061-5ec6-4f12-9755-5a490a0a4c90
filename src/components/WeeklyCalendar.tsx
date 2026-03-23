import { motion } from 'framer-motion';
import { getWeekDays } from '@/lib/workout-data';
import { cn } from '@/lib/utils';

export function WeeklyCalendar() {
  const weekDays = getWeekDays();

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">This Week</h2>
        <span className="text-xs text-muted-foreground">
          {weekDays[0].month} {weekDays[0].date} – {weekDays[6].month} {weekDays[6].date}
        </span>
      </div>
      <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
        {weekDays.map((day, i) => (
          <motion.div
            key={day.fullDate}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04, duration: 0.3 }}
            className={cn(
              'flex flex-col items-center py-2.5 px-1 rounded-xl transition-all duration-200',
              day.isToday
                ? 'bg-blue-500/20 ring-1 ring-blue-500/50'
                : 'bg-secondary/50 hover:bg-secondary/80'
            )}
          >
            <span className={cn(
              'text-[10px] font-medium uppercase tracking-wide mb-1',
              day.isToday ? 'text-blue-400' : 'text-muted-foreground'
            )}>
              {day.day}
            </span>
            <span className={cn(
              'text-base font-bold mb-1.5',
              day.isToday ? 'text-blue-400' : 'text-foreground'
            )}>
              {day.date}
            </span>
            {day.hasWorkout ? (
              <div className="flex flex-col items-center gap-0.5">
                <div className={cn(
                  'w-2 h-2 rounded-full',
                  day.isToday ? 'bg-blue-400 shadow-[0_0_6px_rgba(59,130,246,0.5)]' : 'bg-green-500'
                )} />
                <span className="text-[9px] text-muted-foreground font-medium">{day.workoutType}</span>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-0.5">
                <div className="w-2 h-2 rounded-full bg-slate-700" />
                <span className="text-[9px] text-muted-foreground">Rest</span>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
