import { useState, useRef } from "react";

interface FlashCardProps {
  hungarian: string;
  english: string;
  pronunciation?: string;
}

export default function FlashCard({ hungarian, english, pronunciation }: FlashCardProps) {
  const [flipped, setFlipped] = useState(false);
  const touchStartX = useRef(0);

  return (
    <div
      className="perspective w-full cursor-pointer select-none"
      onClick={() => setFlipped((f) => !f)}
      onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
    >
      <div
        className={`preserve-3d relative w-full aspect-[3/4] max-h-[420px] transition-transform duration-500 ease-out ${
          flipped ? "rotate-y-180" : ""
        }`}
      >
        {/* Front */}
        <div className="backface-hidden absolute inset-0 rounded-2xl bg-card shadow-lg border border-border flex flex-col items-center justify-center p-8">
          <span className="text-3xl font-bold tracking-tight text-foreground leading-snug text-center">
            {hungarian}
          </span>
          {pronunciation && (
            <span className="mt-3 text-sm text-muted-foreground">/{pronunciation}/</span>
          )}
          <span className="mt-8 text-xs text-muted-foreground/60">tap to flip</span>
        </div>

        {/* Back */}
        <div className="backface-hidden rotate-y-180 absolute inset-0 rounded-2xl bg-primary text-primary-foreground shadow-lg flex flex-col items-center justify-center p-8">
          <span className="text-2xl font-semibold text-center leading-snug">{english}</span>
          <span className="mt-6 text-sm opacity-70">{hungarian}</span>
        </div>
      </div>
    </div>
  );
}
