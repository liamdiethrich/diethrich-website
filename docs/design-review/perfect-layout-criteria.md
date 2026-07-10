# Perfect Layout Criteria — Liam Diethrich Portfolio

This standard is tailored to a premium composer portfolio. A technical pass is necessary but not sufficient. The site reaches 100 only when every page feels authored, editorially useful, visually composed, and complete at mobile, tablet, desktop, and wide-desktop sizes.

## 1. First-Viewport Composition

- The first viewport must establish identity, purpose, and a clear next action or continuation.
- A title-only masthead is a failure. Secondary mastheads must include useful context such as an eyebrow, concise introduction, credentials, section navigation, or project metadata.
- No unexplained blank band may exceed 64px on mobile or 96px on desktop. Immersive media, centered error states, and deliberate framing around a focal object are exceptions only when they visibly strengthen the composition.
- The transition out of the home hero must reveal the next section’s purpose, not an unlabelled field of background color.

## 2. Editorial Density and Page Completeness

- Every route must answer: what is this page, why does it matter, and what should the visitor do next?
- Portfolio indexes require section framing and recording or project context near the work.
- Project detail pages require a project description, production note, playable media, a route back to the index, and a continuation path to adjacent work.
- About must communicate training, disciplines, working perspective, and a clear contact path; a generic single-paragraph biography is insufficient.
- Contact must request useful briefing information without repeating the same service list or instruction.
- Short pages must resolve intentionally into the footer; long pages must maintain section rhythm without dead intervals.

## 3. Typography and Language

- Display serif, condensed labels, and body sans-serif must each have a distinct job.
- Hero-scale type is reserved for identity or true page propositions. Card and utility type must remain proportionate to its container.
- Body text must remain readable at 390px without forced narrow columns, orphaned controls, or excessive line length on wide screens.
- Copy must be specific, concise, and supported by known site facts. Unsupported superlatives, repetitive service descriptions, filler, scaffold language, and vague phrases such as “unique and innovative” block 100.
- Labels, titles, capitalization, punctuation, and calls to action must use a consistent editorial voice.
- Every route must expose an accurate, route-specific browser title and description.

## 4. Grid, Alignment, and Rhythm

- Header, mastheads, section introductions, cards, forms, and footer must share the same horizontal gutter system.
- Repeated cards must hold stable columns and visual weight despite different title or caption lengths.
- Section spacing must establish a clear rhythm; padding may not be used to disguise missing content.
- No horizontal overflow, clipped text, accidental implicit grid columns, or unexplained alignment drift is permitted at 390x844, 768x1024, 1440x1000, or 1920x1080.

## 5. Media and Interaction Integrity

- Every image must load after entering the viewport; lazy-loading below the fold is expected and is not a failure until the asset is brought into view.
- Video posters, audio covers, logos, and the icon route must render with correct framing and no exposed alt-text fallback.
- Buttons require a minimum 44px touch box. Range controls require at least a 32px interactive box even when the visual track is intentionally thin.
- Audio, video, form, menu, and anchor states must remain keyboard-labelled, focus-visible, and usable on mobile.
- Reduced-motion preferences must disable nonessential transitions and smooth scrolling.

## 6. Page-Family Art Direction

- Home is cinematic and identity-led.
- Music is editorial and media-dense, with distinct film, interactive, and listening sections.
- Project pages foreground one work while retaining context and onward navigation.
- About balances portrait, narrative, credentials, and approach.
- Contact is operational, calm, and briefing-focused.
- Not-found is concise, branded, and gives two useful recovery paths.

## 7. Evidence Required for 100

- Clean lint, typecheck, and production build.
- Browser review of every route and anchor state at four viewport classes.
- Loaded-asset verification after relevant media enters the viewport.
- Mobile menu and invalid-contact-form interaction checks.
- Zero browser warnings or errors during the final sweep.
- Direct verification of the deployed Vercel commit and the public production URL.
