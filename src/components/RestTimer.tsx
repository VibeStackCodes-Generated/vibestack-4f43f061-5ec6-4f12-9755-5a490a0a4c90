import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, Timer, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useRestTimer } from '@/hooks/useRestTimer';
import { cn } from '@/lib/utils';

const presets = [
  { label: '30s', value: 30 },
  { label: '60s', value: 60 },
  { label: '90s', value: 90 },
  { label: '2 min', value: 120 },
  { label: '3 min', value: 180 },
  { label: '5 min', value: 300 },
];

export function RestTimer() {
  const { timeLeft, isRunning, isFinished, duration, progress, start, pause, reset, changeDuration } = useRestTimer(90);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const displayTime = `${minutes}:${seconds.toString().padStart(2, '0')}`;

  const circumference = 2 * Math.PI * 54;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <Card className="p-4 sm:p-5 border-border/50 bg-secondary/40">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Timer className="w-4 h-4 text-blue-400" />
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Rest Timer</h2>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="h-7 text-xs text-muted-foreground hover:text-foreground gap-1">
              {presets.find(p => p.value === duration)?.label || `${duration}s`}
              <ChevronDown className="w-3 h-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-card border-border">
            {presets.map((preset) => (
              <DropdownMenuItem
                key={preset.value}
                onClick={() => changeDuration(preset.value)}
                className={cn(
                  'cursor-pointer',
                  duration === preset.value && 'text-blue-400 font-semibold'
                )}
              >
                {preset.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex flex-col items-center">
        <div className="relative w-32 h-32 sm:w-36 sm:h-36 mb-4">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="currentColor"
              strokeWidth="6"
              className="text-secondary"
            />
            <motion.circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="currentColor"
              strokeWidth="6"
              strokeLinecap="round"
              className={cn(
                isFinished ? 'text-amber-400' : 'text-blue-500'
              )}
              style={{
                strokeDasharray: circumference,
                strokeDashoffset: strokeDashoffset,
              }}
              initial={false}
              animate={{ strokeDashoffset }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={cn(
              'text-3xl sm:text-4xl font-mono font-bold tracking-tight',
              isFinished ? 'text-amber-400 timer-pulse' : isRunning ? 'text-blue-400' : 'text-foreground'
            )}>
              {displayTime}
            </span>
            <span className="text-[10px] text-muted-foreground mt-0.5">
              {isFinished ? 'Time\'s up!' : isRunning ? 'Resting...' : 'Ready'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            className="w-10 h-10 rounded-full border-border hover:border-blue-500/50 hover:bg-blue-500/10"
            onClick={reset}
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
          <Button
            size="lg"
            className={cn(
              'w-20 h-10 rounded-full font-semibold text-sm transition-all duration-200',
              isRunning
                ? 'bg-amber-500 hover:bg-amber-600 text-black'
                : 'bg-blue-500 hover:bg-blue-600 text-white'
            )}
            onClick={isRunning ? pause : start}
          >
            {isRunning ? (
              <><Pause className="w-4 h-4 mr-1" /> Pause</>
            ) : (
              <><Play className="w-4 h-4 mr-1" /> Start</>
            )}
          </Button>
        </div>
      </div>
    </Card>
  );
}
