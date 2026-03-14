# Hibu One UI Consistency Bugfix Design

## Overview

The `/hibu-one` route has three concrete UI inconsistencies relative to the homepage design system:

1. **Hero background is theme-unaware**: The hero section uses a hardcoded light-only gradient (`from-green-50 via-green-25 to-white`) with no `dark:` variants, causing the header area to appear broken in dark mode.
2. **Hardcoded color tokens in section components**: `AdCampaignsSection` and `DashboardShowcase` use `bg-white dark:bg-slate-900` instead of the design system token `bg-background`, diverging from the homepage pattern.
3. **Video cards display image thumbnails**: The `AdCampaignsSection` and `DashboardShowcase` render `<Image>` components. A `VideoPreviewCard` component exists but is unused on this route. The fix introduces a new `HibuOneVideoCard` component with a large play button, title, and mock description — replacing the image thumbnails in the relevant sections.

The fix is minimal and targeted: update Tailwind class names in the hero and two section components, and introduce one new video card component. No structural changes to `page.tsx`, `Navbar`, or `RatingBar` are required — those are already correct.

## Glossary

- **Bug_Condition (C)**: The set of inputs/states that trigger the defective rendering — specifically: (a) dark mode is active AND the hero section is rendered, (b) any theme is active AND a section uses a hardcoded color token, or (c) a video card slot is rendered using an `<Image>` thumbnail.
- **Property (P)**: The desired correct behavior — all elements use CSS-variable-based design system tokens and respond correctly to theme state; video card slots render a play button + title + description.
- **Preservation**: All existing navigation, theme persistence, mobile menu, grid layout, and page section rendering must remain unchanged.
- **`HibuOneHero`**: The hero component in `components/hibu-one/hibu-one-hero.tsx` — contains the hardcoded light-only gradient background.
- **`AdCampaignsSection`**: Component in `components/hibu-one/ad-campaigns-section.tsx` — uses `bg-white dark:bg-slate-900` and renders an `<Image>` thumbnail.
- **`DashboardShowcase`**: Component in `components/hibu-one/dashboard-showcase.tsx` — uses `bg-white dark:bg-slate-900` and renders an `<Image>` thumbnail.
- **`HibuOneVideoCard`**: New component to be created at `components/hibu-one/hibu-one-video-card.tsx` — renders a play button icon, video title, and short description using mock data.
- **`bg-background`**: Tailwind utility resolving to the CSS variable `--background`, which correctly switches between light (`hsl(220 15% 97%)`) and dark (`hsl(270 15% 8%)`) values.

## Bug Details

### Bug Condition

The bug manifests in three distinct sub-conditions, all rooted in the same class of defect: UI elements that do not respond to the global theme state or that use the wrong content pattern.

**Formal Specification:**
```
FUNCTION isBugCondition(renderContext)
  INPUT: renderContext = { route, themeState, componentName, contentType }
  OUTPUT: boolean

  IF renderContext.route = '/hibu-one' THEN
    // Sub-condition A: Hero gradient is theme-unaware
    IF renderContext.componentName = 'HibuOneHero'
       AND renderContext.themeState = 'dark'
       AND heroBackgroundClasses NOT CONTAINS 'dark:' variant
    THEN RETURN true

    // Sub-condition B: Section uses hardcoded color token
    IF renderContext.componentName IN ['AdCampaignsSection', 'DashboardShowcase']
       AND sectionBackgroundClass = 'bg-white' OR 'bg-slate-900'
       AND sectionBackgroundClass != 'bg-background'
    THEN RETURN true

    // Sub-condition C: Video card slot renders image thumbnail
    IF renderContext.componentName IN ['AdCampaignsSection', 'DashboardShowcase']
       AND renderContext.contentType = 'media-slot'
       AND renderedElement = '<Image>' (thumbnail)
       AND NOT renderedElement CONTAINS PlayIcon
    THEN RETURN true
  END IF

  RETURN false
END FUNCTION
```

### Examples

- **Sub-condition A**: User toggles to dark mode on `/hibu-one` → hero section shows a bright white/green gradient background that ignores the dark theme, creating a jarring visual inconsistency with the dark navbar above it.
- **Sub-condition B**: User views `/hibu-one` in light mode → `AdCampaignsSection` renders `bg-white` which matches, but in dark mode it falls back to `bg-slate-900` (a hardcoded value) instead of `bg-background` (`hsl(270 15% 8%)`), causing a subtle but incorrect color mismatch if the design system token changes.
- **Sub-condition C**: User views the ad campaigns or dashboard showcase sections → they see a static image thumbnail (or broken image placeholder) instead of the intended play-button-based video card layout.
- **Edge case**: User has `prefers-color-scheme: dark` system preference → `ThemeProvider` applies dark mode on first load; hero gradient is immediately wrong without any user interaction.

## Expected Behavior

### Preservation Requirements

**Unchanged Behaviors:**
- The `<RatingBar />` and `<Navbar />` components in `page.tsx` are already correctly placed and must not be modified.
- Mouse clicks on `Navbar` links must continue to work exactly as before.
- The `ThemeToggle` component's localStorage persistence (`localStorage.setItem('theme', ...)`) and `document.documentElement.classList` manipulation must remain unchanged.
- The responsive mobile hamburger menu in `Navbar` must continue to function.
- All seven page sections (hero, marketing benefits, feature panel, ad campaigns, organic marketing, dashboard showcase, final CTA) must continue to render.
- The `MarketingBenefits`, `HibuOneFeaturePanel`, `OrganicMarketingSection`, and `HibuOneFinalCTA` components already use `bg-background`/design system tokens correctly and must not be changed.
- The grid layout of video card sections must remain visually balanced.

**Scope:**
All inputs that do NOT involve the three bug sub-conditions above should be completely unaffected. This includes:
- Any page other than `/hibu-one`
- The `Navbar` and `RatingBar` components
- The `ThemeToggle` and `ThemeProvider` components
- The `MarketingBenefits`, `HibuOneFeaturePanel`, `OrganicMarketingSection`, `HibuOneFinalCTA` components

## Hypothesized Root Cause

1. **Missing dark: variants in hero gradient**: The hero background uses `bg-gradient-to-b from-green-50 via-green-25 to-white` — these are hardcoded light-mode Tailwind color classes with no `dark:` counterparts. The fix is to add `dark:from-green-950/30 dark:via-green-900/20 dark:to-background` (matching the pattern used in `HibuOneFeaturePanel`).

2. **Inconsistent background token in two section components**: `AdCampaignsSection` and `DashboardShowcase` use `bg-white dark:bg-slate-900` on their `<section>` elements. The correct token is `bg-background`, which is what `OrganicMarketingSection` and `HibuOneFeaturePanel` use. This was likely a copy-paste from an earlier version before the design system tokens were standardized.

3. **Video card content not wired up**: The `VideoPreviewCard` component exists at `components/video-preview-card.tsx` and implements the correct play-button layout, but it was never imported or used in the hibu-one route. The `AdCampaignsSection` and `DashboardShowcase` were built with `<Image>` placeholders. The fix is to create a `HibuOneVideoCard` component (scoped to the hibu-one feature) and replace the `<Image>` slots in those two sections.

## Correctness Properties

Property 1: Bug Condition - Theme-Aware Rendering on /hibu-one

_For any_ render context where `isBugCondition` returns true (dark mode active with theme-unaware hero gradient, hardcoded color token in section, or image thumbnail in video card slot), the fixed components SHALL render using CSS-variable-based design system tokens that correctly respond to the active theme state, and video card slots SHALL render a play button icon with title and description instead of an image thumbnail.

**Validates: Requirements 2.1, 2.2, 2.3, 2.4**

Property 2: Preservation - Non-Buggy Component Behavior

_For any_ render context where `isBugCondition` returns false (components not in the bug set, or inputs unrelated to theme/video card rendering), the fixed code SHALL produce exactly the same rendered output as the original code, preserving all navigation, theme persistence, mobile menu, section structure, and layout behavior.

**Validates: Requirements 3.1, 3.2, 3.3, 3.4, 3.5**

## Fix Implementation

### Changes Required

**File 1**: `components/hibu-one/hibu-one-hero.tsx`

**Specific Changes**:
1. **Add dark: variants to hero background gradient**: Replace the absolute-positioned background div's className from `bg-gradient-to-b from-green-50 via-green-25 to-white` to `bg-gradient-to-b from-green-50 via-green-25 to-white dark:from-green-950/30 dark:via-green-900/20 dark:to-background`, matching the pattern in `HibuOneFeaturePanel`.

---

**File 2**: `components/hibu-one/ad-campaigns-section.tsx`

**Specific Changes**:
1. **Replace hardcoded background token**: Change `bg-white dark:bg-slate-900` on the `<section>` element to `bg-background`.
2. **Replace `<Image>` thumbnail with `HibuOneVideoCard`**: Remove the `<Image>` import and the purple gradient media card `<motion.div>` containing `<Image>`. Replace with `<HibuOneVideoCard>` component, passing mock video data as props.

---

**File 3**: `components/hibu-one/dashboard-showcase.tsx`

**Specific Changes**:
1. **Replace hardcoded background token**: Change `bg-white dark:bg-slate-900` on the `<section>` element to `bg-background`.
2. **Replace `<Image>` thumbnail with `HibuOneVideoCard`**: Remove the `<Image>` import and the large purple gradient media card `<motion.div>` containing `<Image>`. Replace with `<HibuOneVideoCard>` component, passing mock video data as props.

---

**File 4 (new)**: `components/hibu-one/hibu-one-video-card.tsx`

**Specific Changes**:
1. **Create `HibuOneVideoCard` component**: A client component that renders a play button icon (using `lucide-react`'s `Play`), a video title, and a short description/metadata string. Uses design system tokens (`bg-card`, `text-foreground`, `text-muted-foreground`). Accepts `title`, `description`, and optional `duration` props. Supports dark/light mode via CSS variables. Maintains the existing purple gradient card aesthetic from `VideoPreviewCard` for visual consistency.

## Testing Strategy

### Validation Approach

The testing strategy follows a two-phase approach: first, surface counterexamples that demonstrate the bug on unfixed code, then verify the fix works correctly and preserves existing behavior.

### Exploratory Bug Condition Checking

**Goal**: Surface counterexamples that demonstrate the bug BEFORE implementing the fix. Confirm or refute the root cause analysis.

**Test Plan**: Write render tests that apply dark mode class to `document.documentElement` and assert that the hero background and section backgrounds use the correct CSS-variable-based classes. Also assert that video card slots render `Play` icon elements rather than `<img>` elements.

**Test Cases**:
1. **Hero dark mode test**: Render `HibuOneHero` with dark class on `<html>`, assert the background div contains `dark:from-green-950/30` (will fail on unfixed code — class is absent).
2. **AdCampaignsSection background test**: Render `AdCampaignsSection`, assert `<section>` has `bg-background` class (will fail on unfixed code — has `bg-white dark:bg-slate-900`).
3. **DashboardShowcase background test**: Render `DashboardShowcase`, assert `<section>` has `bg-background` class (will fail on unfixed code — has `bg-white dark:bg-slate-900`).
4. **Video card content test**: Render `AdCampaignsSection`, assert no `<img>` element is rendered in the media slot and a `Play` icon SVG is present (will fail on unfixed code — `<Image>` renders an `<img>`).

**Expected Counterexamples**:
- Hero background div class list does not contain any `dark:` variant
- Section `<section>` element has `bg-white` instead of `bg-background`
- Media slot renders `<img>` element instead of a play button

### Fix Checking

**Goal**: Verify that for all inputs where the bug condition holds, the fixed components produce the expected behavior.

**Pseudocode:**
```
FOR ALL renderContext WHERE isBugCondition(renderContext) DO
  result := render_fixed(renderContext)
  ASSERT result.heroBackground CONTAINS dark_variant_classes
  ASSERT result.sectionBackground = 'bg-background'
  ASSERT result.mediaSlot CONTAINS PlayIcon
  ASSERT result.mediaSlot NOT CONTAINS '<img>'
END FOR
```

### Preservation Checking

**Goal**: Verify that for all inputs where the bug condition does NOT hold, the fixed components produce the same result as the original.

**Pseudocode:**
```
FOR ALL renderContext WHERE NOT isBugCondition(renderContext) DO
  ASSERT render_original(renderContext) = render_fixed(renderContext)
END FOR
```

**Testing Approach**: Property-based testing is recommended for preservation checking because it generates many render contexts automatically (different theme states, viewport sizes, prop combinations) and catches regressions that manual tests might miss.

**Test Cases**:
1. **Navbar preservation**: Render the full page, assert all `Navbar` links are present and unchanged after fix.
2. **Section count preservation**: Render `HibuOnePage`, assert all 7 sections are rendered.
3. **Theme toggle preservation**: Simulate theme toggle, assert `localStorage.setItem` is called with correct values and `document.documentElement.classList` is updated.
4. **Mobile menu preservation**: Render `Navbar` at mobile viewport, assert hamburger button and mobile menu are present.

### Unit Tests

- Test `HibuOneVideoCard` renders `Play` icon, title, and description with provided props
- Test `HibuOneVideoCard` renders correctly in both light and dark mode (class assertions)
- Test `AdCampaignsSection` no longer renders `<img>` in media slot after fix
- Test `DashboardShowcase` no longer renders `<img>` in media slot after fix
- Test hero background div contains dark: variant classes after fix

### Property-Based Tests

- Generate random `{ title, description, duration }` prop combinations for `HibuOneVideoCard` and verify the Play icon is always rendered and title/description text is always present
- Generate random theme states (`light` | `dark`) and verify all fixed components use `bg-background` (not hardcoded colors) in their section-level className
- Generate random viewport widths and verify the video card grid layout remains balanced (no overflow, correct column count)

### Integration Tests

- Full page render of `/hibu-one` in light mode: assert hero gradient uses light classes, sections use `bg-background`, video cards show play buttons
- Full page render of `/hibu-one` in dark mode: assert hero gradient uses dark: variant classes, sections use `bg-background`, video cards show play buttons
- Theme toggle interaction: toggle from light to dark, assert hero and section backgrounds update correctly
- Mobile viewport render: assert all sections render, mobile menu is accessible, video cards stack correctly
