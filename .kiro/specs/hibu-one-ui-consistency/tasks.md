# Implementation Tasks: Hibu One UI Consistency Bugfix

## Task List

- [x] 1. Create HibuOneVideoCard component
  - [x] 1.1 Create `components/hibu-one/hibu-one-video-card.tsx` with Play icon, title, description, and optional duration props
  - [x] 1.2 Apply design system tokens (bg-card, text-foreground, text-muted-foreground, border-border) for full dark/light mode support
  - [x] 1.3 Match the purple gradient card aesthetic from the existing VideoPreviewCard for visual consistency

- [x] 2. Fix hero section dark mode gradient
  - [x] 2.1 In `components/hibu-one/hibu-one-hero.tsx`, add dark: variants to the absolute-positioned background gradient div: `dark:from-green-950/30 dark:via-green-900/20 dark:to-background`

- [x] 3. Fix AdCampaignsSection theme and video card
  - [x] 3.1 In `components/hibu-one/ad-campaigns-section.tsx`, replace `bg-white dark:bg-slate-900` on the `<section>` element with `bg-background`
  - [x] 3.2 Replace the `<Image>` thumbnail media card with `<HibuOneVideoCard>` using mock ad campaign video data
  - [x] 3.3 Remove unused `Image` import from `next/image` if no longer needed

- [x] 4. Fix DashboardShowcase theme and video card
  - [x] 4.1 In `components/hibu-one/dashboard-showcase.tsx`, replace `bg-white dark:bg-slate-900` on the `<section>` element with `bg-background`
  - [x] 4.2 Replace the `<Image>` thumbnail media card with `<HibuOneVideoCard>` using mock dashboard video data
  - [x] 4.3 Remove unused `Image` import from `next/image` if no longer needed

- [x] 5. Write exploratory tests (run on unfixed code to confirm root cause)
  - [x] 5.1 Write test asserting hero background div contains dark: variant classes (expects failure on unfixed code)
  - [x] 5.2 Write test asserting AdCampaignsSection `<section>` has `bg-background` class (expects failure on unfixed code)
  - [x] 5.3 Write test asserting DashboardShowcase `<section>` has `bg-background` class (expects failure on unfixed code)
  - [x] 5.4 Write test asserting AdCampaignsSection media slot renders Play icon and no `<img>` (expects failure on unfixed code)

- [x] 6. Write fix-checking tests (run on fixed code)
  - [x] 6.1 Test HibuOneVideoCard renders Play icon, title, and description for any valid props
  - [x] 6.2 Test HibuOneVideoCard renders correctly with dark mode class applied
  - [x] 6.3 Test AdCampaignsSection media slot renders HibuOneVideoCard (Play icon present, no img element)
  - [x] 6.4 Test DashboardShowcase media slot renders HibuOneVideoCard (Play icon present, no img element)
  - [x] 6.5 Test hero background div contains dark:from-green-950/30 class after fix

- [x] 7. Write preservation tests
  - [x] 7.1 Test full HibuOnePage renders all 7 sections (hero, marketing benefits, feature panel, ad campaigns, organic marketing, dashboard showcase, final CTA)
  - [x] 7.2 Test Navbar renders all navigation links unchanged
  - [x] 7.3 Test ThemeToggle still calls localStorage.setItem and updates document.documentElement.classList
  - [x] 7.4 Test MarketingBenefits, HibuOneFeaturePanel, OrganicMarketingSection, HibuOneFinalCTA are unmodified (snapshot or class assertion)
