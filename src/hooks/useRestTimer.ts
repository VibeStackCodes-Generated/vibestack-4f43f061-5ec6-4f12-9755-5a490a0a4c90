import { useState, useRef, useCallback, useEffect } from 'react';

export function useRestTimer(initialDuration = 90) {
  const [duration, setDuration] = useState(initialDuration);
  const [timeLeft, setTimeLeft] = useState(initialDuration);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const start = useCallback(() => {
    if (timeLeft <= 0) return;
    setIsRunning(true);
    setIsFinished(false);
  }, [timeLeft]);

  const pause = useCallback(() => {
    setIsRunning(false);
    clearTimer();
  }, [clearTimer]);

  const reset = useCallback(() => {
    clearTimer();
    setIsRunning(false);
    setIsFinished(false);
    setTimeLeft(duration);
  }, [clearTimer, duration]);

  const changeDuration = useCallback((newDuration: number) => {
    clearTimer();
    setDuration(newDuration);
    setTimeLeft(newDuration);
    setIsRunning(false);
    setIsFinished(false);
  }, [clearTimer]);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            setIsFinished(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearTimer();
  }, [isRunning, clearTimer]);

  const progress = duration > 0 ? ((duration - timeLeft) / duration) * 100 : 0;

  return {
    timeLeft,
    isRunning,
    isFinished,
    duration,
    progress,
    start,
    pause,
    reset,
    changeDuration,
  };
}
