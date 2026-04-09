import { useState, useRef, useCallback, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import FlashCard from "./FlashCard";
import { type Flashcard } from "@/data/flashcards";

interface Props {
  cards: Flashcard[];
  categoryName: string;
  onReview: () => void;
}

export default function FlashcardScreen({ cards, categoryName, onReview }: Props) {
  const [index, setIndex] = useState(0);
  const [offset, setOffset] = useState(0);
  const [swiping, setSwiping] = useState(false);
  const touchStart = useRef(0);

  useEffect(() => setIndex(0), [cards]);

  const go = useCallback(
    (dir: 1 | -1) => {
      const next = index + dir;
      if (next < 0 || next >= cards.length) return;
      setIndex(next);
      onReview();
    },
    [index, cards.length, onReview]
  );

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.touches[0].clientX;
    setSwiping(true);
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    if (!swiping) return;
    setOffset(e.touches[0].clientX - touchStart.current);
  };
  const handleTouchEnd = () => {
    setSwiping(false);
    if (Math.abs(offset) > 60) go(offset < 0 ? 1 : -1);
    setOffset(0);
  };

  const card = cards[index];
  if (!card) return null;

  return (
    <div className="flex flex-col items-center flex-1 px-6 pt-6 pb-4">
      {/* Header */}
      <div className="w-full flex items-center justify-between mb-6">
        <span className="text-sm font-medium text-muted-foreground">{categoryName}</span>
        <span className="text-sm font-medium text-muted-foreground">
          {index + 1}/{cards.length}
        </span>
      </div>

      {/* Card area */}
      <div
        className="w-full max-w-sm flex-1 flex items-center justify-center"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="w-full transition-transform"
          style={{
            transform: swiping ? `translateX(${offset}px) rotate(${offset * 0.03}deg)` : undefined,
          }}
        >
          <FlashCard
            key={card.id}
            hungarian={card.hungarian}
            english={card.english}
            pronunciation={card.pronunciation}
          />
        </div>
      </div>

      {/* Nav arrows */}
      <div className="flex items-center gap-8 mt-6">
        <button
          onClick={() => go(-1)}
          disabled={index === 0}
          className="h-12 w-12 rounded-full flex items-center justify-center bg-secondary text-foreground disabled:opacity-30 transition-opacity"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={() => go(1)}
          disabled={index === cards.length - 1}
          className="h-12 w-12 rounded-full flex items-center justify-center bg-secondary text-foreground disabled:opacity-30 transition-opacity"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
}
