import { categories } from "@/data/flashcards";
import { ChevronRight, Sparkles } from "lucide-react";

interface Props {
  onSelect: (categoryId: string) => void;
}

const difficultyLabel: Record<string, { text: string; class: string }> = {
  basics: { text: "Beginner", class: "bg-[hsl(var(--success)/0.15)] text-[hsl(var(--success))]" },
  food: { text: "Beginner", class: "bg-[hsl(var(--success)/0.15)] text-[hsl(var(--success))]" },
  transport: { text: "Intermediate", class: "bg-[hsl(var(--warning)/0.15)] text-[hsl(var(--warning))]" },
  daily: { text: "Intermediate", class: "bg-[hsl(var(--warning)/0.15)] text-[hsl(var(--warning))]" },
};

export default function CategoriesScreenGuided({ onSelect }: Props) {
  return (
    <div className="flex flex-col flex-1 px-6 pt-6 pb-4">
      <div className="flex items-center gap-2 mb-1">
        <Sparkles size={20} className="text-primary" />
        <h1 className="text-2xl font-bold text-foreground">Categories</h1>
      </div>
      <p className="text-sm text-muted-foreground mb-2">Choose a topic to practice</p>
      <p className="text-xs text-muted-foreground/60 mb-6 flex items-center gap-1">
        💡 Tip: Start with Basics if you're new to Hungarian
      </p>

      <div className="flex flex-col gap-3">
        {categories.map((cat) => {
          const diff = difficultyLabel[cat.id] ?? { text: "Beginner", class: "bg-secondary text-muted-foreground" };
          return (
            <button
              key={cat.id}
              onClick={() => onSelect(cat.id)}
              className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border shadow-sm active:scale-[0.98] transition-transform group"
            >
              <span className="text-2xl">{cat.icon}</span>
              <div className="flex flex-col items-start flex-1">
                <span className="font-semibold text-foreground">{cat.name}</span>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-muted-foreground">{cat.cards.length} cards</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${diff.class}`}>
                    {diff.text}
                  </span>
                </div>
              </div>
              <ChevronRight size={18} className="text-muted-foreground/40 group-hover:text-foreground transition-colors" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
