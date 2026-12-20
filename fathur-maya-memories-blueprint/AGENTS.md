# AGENTS.md — Engineering Standards

## Goal
Build a fast, romantic, editorial-grade personal relationship archive website for **Fathur & Maya** based on the specifications in `/docs` and the visual language in `/preview/wireframe-preview.html`.

## Architectural Rules
- **Multi-Page Architecture**: Each major feature lives on its own dedicated route/page inside `src/pages/` (`HomePage`, `TimelinePage`, `GalleryPage`, `LettersPage`, `PlacesPage`, `WishlistPage`, optional `QuizPage`), wrapped by a shared `MainLayout` so navigation and the `MiniVinylPlayer` persist seamlessly across page transitions.
- **Data-Driven First (Phase 1)**: Keep all memories, config, letters, places, songs, and wishlist items inside `src/data/` typed strictly by `src/types/memories.ts`.
- **Upgrade-Ready (Phase 2)**: Abstract data access through clean repository hooks (`useMemories`, `useLetters`, `useWishlist`) so switching from local JSON to Supabase later requires minimal UI changes.
- **Component Modularity**:
  - `src/pages/`: Route-level pages (`HomePage`, `TimelinePage`, `GalleryPage`, `LettersPage`, `PlacesPage`, `WishlistPage`, `QuizPage`).
  - `src/components/layout/`: Persistent shell (`MainLayout`, `Navbar`, `MobileBottomNav`, `Footer`).
  - `src/components/ui/`: Reusable primitives (`Button`, `Modal`, `PolaroidCard`, `SectionHeader`, `ThemeToggle`, `SafeImage`).
  - `src/components/sections/`: Feature modules (`PasscodeGate`, `HeroCounter`, `TimelineView`, `GalleryGrid`, `LettersGrid`, `PlacesMap`, `WishlistBoard`, `MiniVinylPlayer`).
- **Performance**:
  - Use `loading="lazy"` on gallery images.
  - Keep animations GPU-accelerated (`transform`, `opacity`).
  - Avoid blocking render with heavy audio files; load audio only on user interaction (respect browser autoplay policies).

## Verification Checklist Before Completing Any Milestone
- [ ] Zero TypeScript errors (`npx tsc --noEmit`).
- [ ] Production build succeeds (`npm run build`).
- [ ] Tested responsive layout at mobile (`390px`) and desktop (`1280px+`).
- [ ] Both Light (*Kertas Hangat*) and Dark (*Malam Berdua*) themes have readable contrast.
- [ ] `<meta name="robots" content="noindex, nofollow" />` is present.
