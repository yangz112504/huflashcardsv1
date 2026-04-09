import { categories } from "@/data/flashcards";

interface Props {
  onSelect: (categoryId: string) => void;
}

export default function CategoriesScreen({ onSelect }: Props) {
  return (
    <div className="flex flex-col flex-1 px-6 pt-6 pb-4">
      <h1 className="text-2xl font-bold text-foreground mb-1">Categories</h1>
      <p className="text-sm text-muted-foreground mb-6">Choose a topic to practice</p>

      <div className="flex flex-col gap-3">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border shadow-sm active:scale-[0.98] transition-transform"
          >
            <span className="text-2xl">{cat.icon}</span>
            <div className="flex flex-col items-start">
              <span className="font-semibold text-foreground">{cat.name}</span>
              <span className="text-xs text-muted-foreground">{cat.cards.length} cards</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
