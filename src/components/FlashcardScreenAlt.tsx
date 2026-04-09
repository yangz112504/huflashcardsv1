import { useState, useCallback, useEffect } from "react";
import FlashCard from "./FlashCard";
import { type Flashcard } from "@/data/flashcards";

interface Props {
  cards: Flashcard[];
  categoryName: string;
  onReview: () => void;
}

export default function FlashcardScreenAlt({ cards, categoryName, onReview }: Props) {
  const [index, setIndex] = useState(0);

  useEffect(() => setIndex(0), [cards]);

  const handleKnow = useCallback(() => {
    onReview();
    if (index < cards.length - 1) setIndex((i) => i + 1);
  }, [index, cards.length, onReview]);

  const handleStillLearning = useCallback(() => {
    if (index < cards.length - 1) setIndex((i) => i + 1);
  }, [index, cards.length]);
  const card = cards[index];
  if (!card) return null;

  return (
    <div className="flex flex-col items-center flex-1 px-4 pt-4 pb-4">
      {/* Progress dots */}
      <div className="flex gap-1.5 mb-6">
        {cards.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? "w-6 bg-primary" : "w-1.5 bg-border"
            }`}
          />
        ))}
      </div>

      {/* Card */}
      <div className="w-full max-w-md flex-1 flex items-start justify-center pt-4">
        <FlashCard
          key={card.id}
          hungarian={card.hungarian}
          english={card.english}
          pronunciation={card.pronunciation}
        />
      </div>

      {/* Pronunciation always visible */}
      {card.pronunciation && (
        <p className="text-sm text-muted-foreground mt-4">/{card.pronunciation}/</p>
      )}

      {/* Action buttons */}
      <div className="flex gap-3 w-full max-w-md mt-6">
        <button
          onClick={handleStillLearning}
          className="flex-1 h-14 rounded-xl bg-secondary text-foreground font-medium text-base transition-colors active:bg-secondary/80"
        >
          Still learning
        </button>
        <button
          onClick={handleKnow}
          className="flex-1 h-14 rounded-xl bg-primary text-primary-foreground font-medium text-base transition-colors active:bg-primary/80"
        >
          Know it ✓
        </button>
      </div>

      <p className="text-xs text-muted-foreground/50 mt-3">
        {categoryName} · {index + 1} of {cards.length}
      </p>
    </div>
  );
}
