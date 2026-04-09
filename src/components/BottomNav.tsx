import { Layers, Grid3X3, BarChart3 } from "lucide-react";

type Tab = "cards" | "categories" | "progress";

interface BottomNavProps {
  active: Tab;
  onChange: (tab: Tab) => void;
}

const tabs: { id: Tab; label: string; icon: typeof Layers }[] = [
  { id: "cards", label: "Cards", icon: Layers },
  { id: "categories", label: "Categories", icon: Grid3X3 },
  { id: "progress", label: "Progress", icon: BarChart3 },
];

export default function BottomNav({ active, onChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border flex justify-around items-center h-16 z-50">
      {tabs.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => onChange(id)}
          className={`flex flex-col items-center justify-center gap-0.5 flex-1 h-full transition-colors ${
            active === id ? "text-primary" : "text-muted-foreground"
          }`}
        >
          <Icon size={22} strokeWidth={active === id ? 2.5 : 1.8} />
          <span className="text-[11px] font-medium">{label}</span>
        </button>
      ))}
    </nav>
  );
}
