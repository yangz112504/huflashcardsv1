import { Flame, BookOpen, Trophy } from "lucide-react";

interface Props {
  reviewedToday: number;
  streak: number;
  totalLearned: number;
}

export default function ProgressScreen({ reviewedToday, streak, totalLearned }: Props) {
  const stats = [
    { icon: BookOpen, label: "Reviewed today", value: reviewedToday, color: "text-primary" },
    { icon: Flame, label: "Day streak", value: streak, color: "text-orange-500" },
    { icon: Trophy, label: "Total learned", value: totalLearned, color: "text-amber-500" },
  ];

  return (
    <div className="flex flex-col flex-1 px-6 pt-6 pb-4">
      <h1 className="text-2xl font-bold text-foreground mb-1">Progress</h1>
      <p className="text-sm text-muted-foreground mb-6">Keep it up — every card counts</p>

      <div className="flex flex-col gap-4">
        {stats.map(({ icon: Icon, label, value, color }) => (
          <div
            key={label}
            className="flex items-center gap-4 p-5 rounded-xl bg-card border border-border shadow-sm"
          >
            <div className={`${color}`}>
              <Icon size={28} />
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-bold text-foreground">{value}</span>
              <span className="text-sm text-muted-foreground">{label}</span>
            </div>
          </div>
        ))}
      </div>

      {streak > 0 && (
        <p className="text-center text-sm text-muted-foreground mt-8">
          🔥 {streak} day{streak !== 1 ? "s" : ""} in a row — nice!
        </p>
      )}
    </div>
  );
}
