import { useState, useEffect, useRef } from "react";
import { Volume2 } from "lucide-react";

interface FlashCardGuidedProps {
  hungarian: string;
  english: string;
  pronunciation?: string;
  confidence?: "new" | "learning" | "known";
  onFlip?: (isFlipped: boolean) => void;
  showHints?: boolean;
}

const confidenceColors: Record<string, string> = {
  new: "border-l-4 border-l-[hsl(var(--info))]",
  learning: "border-l-4 border-l-[hsl(var(--warning))]",
  known: "border-l-4 border-l-[hsl(var(--success))]",
};

const confidenceLabels: Record<string, { text: string; dotClass: string }> = {
  new: { text: "New", dotClass: "bg-[hsl(var(--info))]" },
  learning: { text: "Learning", dotClass: "bg-[hsl(var(--warning))]" },
  known: { text: "Learned", dotClass: "bg-[hsl(var(--success))]" },
};

export default function FlashCardGuided({
  hungarian,
  english,
  pronunciation,
  confidence = "new",
  onFlip,
  showHints = true,
}: FlashCardGuidedProps) {
  const [flipped, setFlipped] = useState(false);
  const [hintsVisible, setHintsVisible] = useState(showHints);
  const cardRef = useRef<HTMLDivElement>(null);

  const toggle = () => {
    const next = !flipped;
    setFlipped(next);
    onFlip?.(next);
    if (hintsVisible) setHintsVisible(false);
  };

  // Keyboard: space to flip
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        toggle();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  });

  const speak = (e: React.MouseEvent) => {
    e.stopPropagation();
    const utterance = new SpeechSynthesisUtterance(hungarian);
    utterance.lang = "hu-HU";
    utterance.rate = 0.8;
    speechSynthesis.speak(utterance);
  };

  const conf = confidenceLabels[confidence];

  return (
    <div className="w-full flex flex-col items-center gap-3">
      {/* Confidence badge */}
      <div className="flex items-center gap-1.5">
        <span className={`w-2 h-2 rounded-full ${conf.dotClass}`} />
        <span className="text-xs text-muted-foreground font-medium">{conf.text}</span>
      </div>

      <div
        ref={cardRef}
        className="perspective w-full cursor-pointer select-none"
        onClick={toggle}
        tabIndex={0}
        role="button"
        aria-label={`Flashcard: ${hungarian}. Press space or tap to flip.`}
      >
        <div
          className={`preserve-3d relative w-full aspect-[3/4] max-h-[380px] transition-transform duration-500 ease-out ${
            flipped ? "rotate-y-180" : ""
          }`}
        >
          {/* Front */}
          <div
            className={`backface-hidden absolute inset-0 rounded-2xl bg-card shadow-lg border border-border flex flex-col items-center justify-center p-8 ${confidenceColors[confidence]}`}
          >
            <span className="text-3xl font-bold tracking-tight text-foreground leading-snug text-center">
              {hungarian}
            </span>
            {pronunciation && (
              <span className="mt-3 text-sm text-muted-foreground font-mono">
                /{pronunciation}/
              </span>
            )}

            {/* Speak button */}
            <button
              onClick={speak}
              className="mt-4 p-2 rounded-full bg-secondary text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Listen to pronunciation"
            >
              <Volume2 size={18} />
            </button>

            {/* Hint */}
            {hintsVisible && (
              <div className="absolute bottom-6 inset-x-0 flex flex-col items-center gap-1 animate-pulse">
                <span className="text-xs text-muted-foreground/70 bg-secondary/80 px-3 py-1 rounded-full">
                  tap or press space to flip
                </span>
              </div>
            )}
          </div>

          {/* Back */}
          <div
            className={`backface-hidden rotate-y-180 absolute inset-0 rounded-2xl bg-primary text-primary-foreground shadow-lg flex flex-col items-center justify-center p-8 ${confidenceColors[confidence]}`}
          >
            <span className="text-2xl font-semibold text-center leading-snug">
              {english}
            </span>
            <span className="mt-4 text-base opacity-80 font-mono">
              {hungarian}
            </span>
            {pronunciation && (
              <span className="mt-1 text-sm opacity-60">/{pronunciation}/</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
