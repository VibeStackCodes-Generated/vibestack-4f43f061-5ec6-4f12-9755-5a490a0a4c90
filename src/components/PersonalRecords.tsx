import { motion } from 'framer-motion';
import { Trophy, TrendingUp, Target, Crown } from 'lucide-react';
import { Card } from '@/components/ui/card';
import type { PersonalRecord } from '@/lib/workout-data';

const iconMap: Record<string, React.ReactNode> = {
  bench: <TrendingUp className="w-5 h-5" />,
  deadlift: <Trophy className="w-5 h-5" />,
  squat: <Target className="w-5 h-5" />,
  ohp: <Crown className="w-5 h-5" />,
};

const colorMap: Record<string, { bg: string; text: string; glow: string }> = {
  bench: { bg: 'bg-blue-500/15', text: 'text-blue-400', glow: 'shadow-[0_0_12px_rgba(59,130,246,0.15)]' },
  deadlift: { bg: 'bg-amber-500/15', text: 'text-amber-400', glow: 'shadow-[0_0_12px_rgba(245,158,11,0.15)]' },
  squat: { bg: 'bg-green-500/15', text: 'text-green-400', glow: 'shadow-[0_0_12px_rgba(34,197,94,0.15)]' },
  ohp: { bg: 'bg-purple-500/15', text: 'text-purple-500', glow: 'shadow-[0_0_12px_rgba(168,85,247,0.15)]' },
};

interface PersonalRecordsProps {
  records: PersonalRecord[];
}

export function PersonalRecords({ records }: PersonalRecordsProps) {
  return (
    <div className="w-full">
      <div className="flex items-center gap-2 mb-3">
        <Trophy className="w-4 h-4 text-amber-400" />
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Personal Records</h2>
      </div>
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        {records.map((record, i) => {
          const colors = colorMap[record.icon] || colorMap.bench;
          return (
            <motion.div
              key={record.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1, duration: 0.35 }}
            >
              <Card className={`p-3.5 sm:p-4 border-border/50 bg-secondary/40 hover:bg-secondary/60 transition-all duration-300 ${colors.glow}`}>
                <div className="flex items-start justify-between mb-2">
                  <div className={`p-2 rounded-lg ${colors.bg}`}>
                    <span className={colors.text}>{iconMap[record.icon]}</span>
                  </div>
                </div>
                <h3 className="text-xs sm:text-sm font-semibold text-foreground mb-0.5">{record.exercise}</h3>
                <div className="flex items-baseline gap-1">
                  <span className={`text-xl sm:text-2xl font-bold ${colors.text}`}>{record.weight}</span>
                  <span className="text-xs text-muted-foreground">{record.unit}</span>
                </div>
                <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">{record.date}</p>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
