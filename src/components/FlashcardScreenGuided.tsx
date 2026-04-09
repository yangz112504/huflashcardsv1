import { useState, useCallback, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import FlashCardGuided from "./FlashCardGuided";
import { type Flashcard } from "@/data/flashcards";

interface Props {
  cards: Flashcard[];
  categoryName: string;
  onReview: () => void;
}

type Confidence = "new" | "learning" | "known";

export default function FlashcardScreenGuided({ cards, categoryName, onReview }: Props) {
  const [index, setIndex] = useState(0);
  const [confidenceMap, setConfidenceMap] = useState<Record<string, Confidence>>({});
  const [showSwipeHint, setShowSwipeHint] = useState(true);
  const [offset, setOffset] = useState(0);
  const [swiping, setSwiping] = useState(false);
  const touchStart = useRef(0);

  useEffect(() => setIndex(0), [cards]);

  // Dismiss swipe hint after first navigation
  const dismissHint = () => {
    if (showSwipeHint) setShowSwipeHint(false);
  };

  const go = useCallback(
    (dir: 1 | -1) => {
      const next = index + dir;
      if (next < 0 || next >= cards.length) return;
      setIndex(next);
      dismissHint();
      if (dir === 1) onReview();
    },
    [index, cards.length, onReview, showSwipeHint]
  );

  // Keyboard arrows
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  });

  // Touch swipe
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

  const markConfidence = (level: Confidence) => {
    const card = cards[index];
    if (!card) return;
    setConfidenceMap((prev) => ({ ...prev, [card.id]: level }));
    if (level === "known") onReview();
    // Auto-advance after marking
    if (index < cards.length - 1) {
      setTimeout(() => setIndex((i) => i + 1), 300);
    }
  };

  const card = cards[index];
  if (!card) return null;

  const confidence = confidenceMap[card.id] || "new";
  const knownCount = Object.values(confidenceMap).filter((c) => c === "known").length;
  const learningCount = Object.values(confidenceMap).filter((c) => c === "learning").length;

  return (
    <div className="flex flex-col items-center flex-1 px-4 pt-3 pb-4">
      {/* Header */}
      <div className="w-full flex items-center justify-between mb-2">
        <span className="text-sm font-semibold text-foreground">{categoryName}</span>
        <span className="text-sm font-medium text-muted-foreground">
          {index + 1} of {cards.length}
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full h-1.5 bg-secondary rounded-full mb-4 overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-300"
          style={{ width: `${((index + 1) / cards.length) * 100}%` }}
        />
      </div>

      {/* Mini stats */}
      <div className="flex gap-4 mb-4">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[hsl(var(--success))]" />
          <span className="text-xs text-muted-foreground">{knownCount} known</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[hsl(var(--warning))]" />
          <span className="text-xs text-muted-foreground">{learningCount} learning</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[hsl(var(--info))]" />
          <span className="text-xs text-muted-foreground">
            {cards.length - knownCount - learningCount} new
          </span>
        </div>
      </div>

      {/* Card area */}
      <div
        className="w-full max-w-sm flex-1 flex items-center justify-center relative"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="w-full transition-transform"
          style={{
            transform: swiping
              ? `translateX(${offset}px) rotate(${offset * 0.02}deg)`
              : undefined,
          }}
        >
          <FlashCardGuided
            key={card.id}
            hungarian={card.hungarian}
            english={card.english}
            pronunciation={card.pronunciation}
            confidence={confidence}
            showHints={index === 0}
          />
        </div>

        {/* Swipe hint overlay */}
        {showSwipeHint && index === 0 && (
          <div className="absolute -bottom-1 inset-x-0 flex justify-center">
            <span className="text-xs text-muted-foreground/60 bg-secondary/80 px-3 py-1 rounded-full flex items-center gap-2">
              <ChevronLeft size={12} /> swipe or use arrow keys <ChevronRight size={12} />
            </span>
          </div>
        )}
      </div>

      {/* Confidence buttons */}
      <div className="flex gap-2 w-full max-w-sm mt-5">
        <button
          onClick={() => markConfidence("new")}
          className="flex-1 h-12 rounded-xl bg-secondary text-muted-foreground font-medium text-sm transition-all active:scale-95 flex items-center justify-center gap-1.5"
        >
          <RotateCcw size={14} />
          Again
        </button>
        <button
          onClick={() => markConfidence("learning")}
          className="flex-1 h-12 rounded-xl bg-[hsl(var(--warning)/0.15)] text-foreground font-medium text-sm transition-all active:scale-95 border border-[hsl(var(--warning)/0.3)]"
        >
          Almost
        </button>
        <button
          onClick={() => markConfidence("known")}
          className="flex-1 h-12 rounded-xl bg-[hsl(var(--success)/0.15)] text-foreground font-medium text-sm transition-all active:scale-95 border border-[hsl(var(--success)/0.3)]"
        >
          Got it ✓
        </button>
      </div>

      {/* Keyboard shortcut hint */}
      <p className="text-[10px] text-muted-foreground/40 mt-2">
        ← → to navigate · space to flip
      </p>

      {/* Nav arrows */}
      <div className="flex items-center gap-8 mt-3">
        <button
          onClick={() => go(-1)}
          disabled={index === 0}
          className="h-11 w-11 rounded-full flex items-center justify-center bg-secondary text-foreground disabled:opacity-30 transition-opacity"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          onClick={() => go(1)}
          disabled={index === cards.length - 1}
          className="h-11 w-11 rounded-full flex items-center justify-center bg-secondary text-foreground disabled:opacity-30 transition-opacity"
        >
          <ChevronRight size={22} />
        </button>
      </div>
    </div>
  );
}
