import { useState, useEffect, useCallback } from "react";

interface Progress {
  reviewedToday: number;
  streak: number;
  totalLearned: number;
  lastDate: string;
}

const STORAGE_KEY = "hungarian-flashcards-progress";

const getToday = () => new Date().toISOString().slice(0, 10);

const loadProgress = (): Progress => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw) as Progress;
      const today = getToday();
      if (p.lastDate !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const wasYesterday = p.lastDate === yesterday.toISOString().slice(0, 10);
        return {
          reviewedToday: 0,
          streak: wasYesterday ? p.streak : 0,
          totalLearned: p.totalLearned,
          lastDate: p.lastDate,
        };
      }
      return p;
    }
  } catch {}
  return { reviewedToday: 0, streak: 0, totalLearned: 0, lastDate: "" };
};

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(loadProgress);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const recordReview = useCallback(() => {
    setProgress((prev) => {
      const today = getToday();
      const isNewDay = prev.lastDate !== today;
      return {
        reviewedToday: isNewDay ? 1 : prev.reviewedToday + 1,
        streak: isNewDay ? prev.streak + 1 : prev.streak,
        totalLearned: prev.totalLearned + 1,
        lastDate: today,
      };
    });
  }, []);

  return { progress, recordReview };
}
