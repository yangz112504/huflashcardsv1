import { useState } from "react";
import BottomNav from "@/components/BottomNav";
import FlashcardScreen from "@/components/FlashcardScreen";
import FlashcardScreenAlt from "@/components/FlashcardScreenAlt";
import FlashcardScreenGuided from "@/components/FlashcardScreenGuided";
import CategoriesScreen from "@/components/CategoriesScreen";
import CategoriesScreenGuided from "@/components/CategoriesScreenGuided";
import ProgressScreen from "@/components/ProgressScreen";
import ProgressScreenGuided from "@/components/ProgressScreenGuided";
import { categories } from "@/data/flashcards";
import { useProgress } from "@/hooks/useProgress";

type Tab = "cards" | "categories" | "progress";
type Variation = "A" | "B" | "C";

export default function Index() {
  const [tab, setTab] = useState<Tab>("cards");
  const [categoryId, setCategoryId] = useState(categories[0].id);
  const [variation, setVariation] = useState<Variation>("C");
  const { progress, recordReview } = useProgress();

  const category = categories.find((c) => c.id === categoryId) ?? categories[0];

  const handleCategorySelect = (id: string) => {
    setCategoryId(id);
    setTab("cards");
  };

  const cycleVariation = () =>
    setVariation((v) => (v === "A" ? "B" : v === "B" ? "C" : "A"));

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto bg-background pb-16">
      {/* Variation toggle */}
      <div className="flex justify-end px-6 pt-3">
        <button
          onClick={cycleVariation}
          className="text-xs text-muted-foreground/60 px-2 py-1 rounded-md bg-secondary"
        >
          Layout {variation}
        </button>
      </div>

      {tab === "cards" && (
        <>
          {variation === "A" && (
            <FlashcardScreen
              cards={category.cards}
              categoryName={category.name}
              onReview={recordReview}
            />
          )}
          {variation === "B" && (
            <FlashcardScreenAlt
              cards={category.cards}
              categoryName={category.name}
              onReview={recordReview}
            />
          )}
          {variation === "C" && (
            <FlashcardScreenGuided
              cards={category.cards}
              categoryName={category.name}
              onReview={recordReview}
            />
          )}
        </>
      )}

      {tab === "categories" && (
        variation === "C" ? (
          <CategoriesScreenGuided onSelect={handleCategorySelect} />
        ) : (
          <CategoriesScreen onSelect={handleCategorySelect} />
        )
      )}

      {tab === "progress" && (
        variation === "C" ? (
          <ProgressScreenGuided
            reviewedToday={progress.reviewedToday}
            streak={progress.streak}
            totalLearned={progress.totalLearned}
          />
        ) : (
          <ProgressScreen
            reviewedToday={progress.reviewedToday}
            streak={progress.streak}
            totalLearned={progress.totalLearned}
          />
        )
      )}

      <BottomNav active={tab} onChange={setTab} />
    </div>
  );
}
