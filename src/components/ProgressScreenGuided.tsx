import { Flame, BookOpen, Trophy, TrendingUp } from "lucide-react";

interface Props {
  reviewedToday: number;
  streak: number;
  totalLearned: number;
}

export default function ProgressScreenGuided({ reviewedToday, streak, totalLearned }: Props) {
  const dailyGoal = 20;
  const goalProgress = Math.min((reviewedToday / dailyGoal) * 100, 100);

  return (
    <div className="flex flex-col flex-1 px-6 pt-6 pb-4">
      <h1 className="text-2xl font-bold text-foreground mb-1">Your Progress</h1>
      <p className="text-sm text-muted-foreground mb-6">
        {reviewedToday === 0
          ? "Start a session to begin tracking"
          : "Great work — keep going!"}
      </p>

      {/* Daily goal ring */}
      <div className="flex items-center gap-5 p-5 rounded-xl bg-card border border-border shadow-sm mb-4">
        <div className="relative w-16 h-16 flex-shrink-0">
          <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
            <circle
              cx="32" cy="32" r="28"
              fill="none"
              stroke="hsl(var(--secondary))"
              strokeWidth="5"
            />
            <circle
              cx="32" cy="32" r="28"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={`${goalProgress * 1.76} 176`}
              className="transition-all duration-700"
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-foreground">
            {reviewedToday}
          </span>
        </div>
        <div className="flex flex-col">
          <span className="font-semibold text-foreground">Daily Goal</span>
          <span className="text-xs text-muted-foreground">
            {reviewedToday}/{dailyGoal} cards reviewed
          </span>
          {goalProgress >= 100 && (
            <span className="text-xs text-[hsl(var(--success))] font-medium mt-1">
              🎉 Goal reached!
            </span>
          )}
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col items-center p-4 rounded-xl bg-card border border-border shadow-sm">
          <Flame size={24} className="text-[hsl(var(--warning))] mb-2" />
          <span className="text-2xl font-bold text-foreground">{streak}</span>
          <span className="text-xs text-muted-foreground">Day streak</span>
        </div>
        <div className="flex flex-col items-center p-4 rounded-xl bg-card border border-border shadow-sm">
          <Trophy size={24} className="text-[hsl(var(--warning))] mb-2" />
          <span className="text-2xl font-bold text-foreground">{totalLearned}</span>
          <span className="text-xs text-muted-foreground">Total reviewed</span>
        </div>
      </div>

      {/* Color legend */}
      <div className="mt-6 p-4 rounded-xl bg-secondary/50 border border-border">
        <p className="text-xs font-semibold text-foreground mb-2 flex items-center gap-1.5">
          <TrendingUp size={14} /> Card confidence colors
        </p>
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[hsl(var(--info))]" />
            <span className="text-xs text-muted-foreground">Blue — New card, not yet studied</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[hsl(var(--warning))]" />
            <span className="text-xs text-muted-foreground">Amber — Still learning</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[hsl(var(--success))]" />
            <span className="text-xs text-muted-foreground">Green — You know this one</span>
          </div>
        </div>
      </div>

      {streak > 0 && (
        <p className="text-center text-sm text-muted-foreground mt-6">
          🔥 {streak} day{streak !== 1 ? "s" : ""} in a row — impressive!
        </p>
      )}
    </div>
  );
}
