export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: number;
  weight: number;
  unit: string;
  muscleGroup: string;
  completed: boolean;
}

export interface PersonalRecord {
  id: string;
  exercise: string;
  weight: number;
  unit: string;
  date: string;
  icon: string;
}

export interface WeekDay {
  day: string;
  date: number;
  month: string;
  fullDate: string;
  hasWorkout: boolean;
  isToday: boolean;
  isRest: boolean;
  workoutType?: string;
}

export const todaysExercises: Exercise[] = [
  {
    id: 'ex-1',
    name: 'Barbell Bench Press',
    sets: 4,
    reps: 8,
    weight: 185,
    unit: 'lbs',
    muscleGroup: 'Chest',
    completed: false,
  },
  {
    id: 'ex-2',
    name: 'Incline Dumbbell Press',
    sets: 3,
    reps: 10,
    weight: 65,
    unit: 'lbs',
    muscleGroup: 'Upper Chest',
    completed: false,
  },
  {
    id: 'ex-3',
    name: 'Cable Flyes',
    sets: 3,
    reps: 12,
    weight: 30,
    unit: 'lbs',
    muscleGroup: 'Chest',
    completed: false,
  },
  {
    id: 'ex-4',
    name: 'Overhead Tricep Extension',
    sets: 3,
    reps: 12,
    weight: 45,
    unit: 'lbs',
    muscleGroup: 'Triceps',
    completed: false,
  },
  {
    id: 'ex-5',
    name: 'Tricep Rope Pushdown',
    sets: 3,
    reps: 15,
    weight: 40,
    unit: 'lbs',
    muscleGroup: 'Triceps',
    completed: false,
  },
];

export const personalRecords: PersonalRecord[] = [
  {
    id: 'pr-1',
    exercise: 'Bench Press',
    weight: 275,
    unit: 'lbs',
    date: 'Mar 10, 2026',
    icon: 'bench',
  },
  {
    id: 'pr-2',
    exercise: 'Deadlift',
    weight: 455,
    unit: 'lbs',
    date: 'Feb 22, 2026',
    icon: 'deadlift',
  },
  {
    id: 'pr-3',
    exercise: 'Squat',
    weight: 365,
    unit: 'lbs',
    date: 'Mar 3, 2026',
    icon: 'squat',
  },
  {
    id: 'pr-4',
    exercise: 'OHP',
    weight: 165,
    unit: 'lbs',
    date: 'Jan 28, 2026',
    icon: 'ohp',
  },
];

export function getWeekDays(): WeekDay[] {
  const today = new Date();
  const dayOfWeek = today.getDay();
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((dayOfWeek + 6) % 7));

  const workoutDays = [0, 1, 2, 4, 5]; // Mon, Tue, Wed, Fri, Sat (indices from Monday)
  const workoutTypes = ['Push', 'Pull', 'Legs', 'Upper', 'Lower'];
  const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + i);
    const isToday = date.toDateString() === today.toDateString();
    const hasWorkout = workoutDays.includes(i);
    const workoutTypeIndex = workoutDays.indexOf(i);

    return {
      day: dayNames[i],
      date: date.getDate(),
      month: monthNames[date.getMonth()],
      fullDate: date.toISOString().split('T')[0],
      hasWorkout,
      isToday,
      isRest: !hasWorkout,
      workoutType: hasWorkout ? workoutTypes[workoutTypeIndex] : undefined,
    };
  });
}
