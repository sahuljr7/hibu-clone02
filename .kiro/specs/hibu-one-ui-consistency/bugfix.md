# Bugfix Requirements Document

## Introduction

The `/hibu-one` route has UI inconsistencies compared to the homepage. The header structure diverges from the homepage pattern (missing `RatingBar` + `Navbar` combination), the page lacks proper dark/light theme support across all elements, and the video cards display image thumbnails instead of a clean play-button-based layout. This spec addresses all three issues to bring the page into visual and functional consistency with the rest of the site.

## Bug Analysis

### Current Behavior (Defect)

1.1 WHEN a user visits `/hibu-one` THEN the system renders the header without the `RatingBar` component above the `Navbar`, unlike the homepage
1.2 WHEN a user toggles the theme on `/hibu-one` THEN the system does not correctly apply dark/light mode styles to all page elements (backgrounds, text, buttons, cards)
1.3 WHEN a user views the video cards on `/hibu-one` THEN the system displays image thumbnails instead of a play button icon with title and description
1.4 WHEN a user views `/hibu-one` on mobile or tablet THEN the system does not maintain consistent spacing and typography with the homepage design system

### Expected Behavior (Correct)

2.1 WHEN a user visits `/hibu-one` THEN the system SHALL render the same `RatingBar` + `Navbar` header combination used on the homepage
2.2 WHEN a user toggles the theme on `/hibu-one` THEN the system SHALL correctly apply dark and light mode styles to all page elements, following the global theme state
2.3 WHEN a user views the video cards on `/hibu-one` THEN the system SHALL display a large play button icon, video title text, and short description/metadata using mock data instead of image thumbnails
2.4 WHEN a user views `/hibu-one` on any viewport THEN the system SHALL maintain consistent spacing, typography, and layout with the homepage design system

### Unchanged Behavior (Regression Prevention)

3.1 WHEN a user navigates using the `Navbar` on `/hibu-one` THEN the system SHALL CONTINUE TO provide all navigation links and functionality present on the homepage
3.2 WHEN a user clicks the theme toggle on `/hibu-one` THEN the system SHALL CONTINUE TO persist the theme preference to `localStorage` and apply it via the `dark` class on `document.documentElement`
3.3 WHEN a user views `/hibu-one` on mobile THEN the system SHALL CONTINUE TO show the responsive mobile menu with hamburger toggle
3.4 WHEN a user interacts with the video cards THEN the system SHALL CONTINUE TO render cards in a clean, modern grid layout that is visually balanced
3.5 WHEN a user visits `/hibu-one` THEN the system SHALL CONTINUE TO render all existing page sections (hero, marketing benefits, feature panel, ad campaigns, organic marketing, dashboard showcase, final CTA)
