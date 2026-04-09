
# Hungarian Flashcards — Mobile Learning App

## Overview
A minimalist, mobile-first flashcard app for American students at AIT Budapest to practice Hungarian during commutes. Designed for one-handed use, quick sessions, and calm aesthetics.

## Design System
- **Colors**: Warm white background (`#FAFAF8`), deep charcoal text (`#1A1A2E`), single accent color — soft blue (`#4A90D9`) for interactive elements
- **Typography**: Clean sans-serif, large card text (24-28px), generous line height
- **Spacing**: Ample whitespace, large tap targets (min 48px), rounded cards with subtle shadows
- **Animations**: Smooth card flip (CSS 3D transform), horizontal swipe transitions, gentle fade-ins

## Screens

### 1. Flashcard Screen (Main — Variation A)
- Large centered card (80% width) with rounded corners and soft shadow
- Hungarian word prominently displayed; tap to flip with 3D animation
- English translation on back, with optional small pronunciation hint below
- Left/right swipe to navigate cards; subtle slide animation
- Top: category name + card counter (e.g., "3/20")
- Bottom: navigation bar

### 2. Flashcard Screen (Variation B)
- Full-width card extending edge-to-edge with more padding
- Word positioned higher on card; pronunciation hint always visible below card (not on flip)
- "Know it" / "Still learning" buttons below card instead of pure swipe
- Minimal progress dots at top

### 3. Categories Screen
- Clean list with category name, icon, and card count
- Categories: Basics, Food, Transportation, Daily Phrases
- Tap to start session immediately
- Subtle hover/press state animation

### 4. Progress Screen
- Three simple stat cards stacked vertically:
  - Cards reviewed today (number)
  - Current streak (days)
  - Total cards learned
- Minimal, no charts — just clean typography with numbers
- Encouraging but understated copy

### 5. Bottom Navigation
- Three tabs: Cards, Categories, Progress
- Simple icons with labels, active state highlighted with accent color
- Fixed at bottom, thumb-reachable

## Technical Approach
- Mobile-first responsive layout (optimized for 375-414px width)
- React components with local state (no backend needed initially)
- Hardcoded Hungarian flashcard data organized by category
- CSS 3D transforms for card flip, touch/swipe handling for navigation
- `localStorage` for persisting progress/streak data
- No login required

## File Structure
- `src/pages/Index.tsx` — App shell with bottom nav and tab routing
- `src/components/FlashcardScreen.tsx` — Variation A (default)
- `src/components/FlashcardScreenAlt.tsx` — Variation B
- `src/components/CategoriesScreen.tsx`
- `src/components/ProgressScreen.tsx`
- `src/components/FlashCard.tsx` — Reusable flip card component
- `src/components/BottomNav.tsx`
- `src/data/flashcards.ts` — Hungarian word data by category
- `src/hooks/useProgress.ts` — localStorage-based progress tracking
