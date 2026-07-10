# Perfect Layout Issue Bank

Status: no internal or deployment blockers remain.

| Issue | Status | Evidence |
| --- | --- | --- |
| Home hero filled the whole first viewport, leaving no next-section content visible. | Fixed | `after-desktop-home-viewport.jpg`, `after-mobile-home-viewport.jpg` show portfolio media peeking into the first viewport. |
| Home hero headline used viewport-width font scaling. | Fixed | Replaced with explicit responsive breakpoint sizes in `app/page.tsx`. |
| Not-found page exposed placeholder copy. | Fixed | Copy now avoids scaffold language and guides users back into the site. |
| Not-found content sat high with a large empty lower half on mobile. | Fixed | State is vertically centered in the available viewport. |
| Above-fold poster images emitted Next.js priority warnings in browser evidence. | Fixed | Added poster priority support and passed it to first paint media surfaces; final warning sweep returned zero warnings. |
| Decorative logo imagery was detected beyond the right edge by element-level metrics. | Accepted non-issue | Document scroll width stayed within viewport; images are intentionally clipped inside `overflow-hidden` sections. |
| Full-page browser captures rendered blank in this environment. | Accepted evidence limitation | Replaced with viewport screenshots and raw DOM/layout metrics; normal screenshots rendered correctly. |
| Git status initially failed because of a local Git LFS clean-filter temp-file issue. | External environment note | Read-only status was collected with LFS filters disabled; not a layout blocker. |
| Completed audit was not yet visible on the public site. | Fixed | Vercel deployed commit `f4258fd`; a direct production sweep at `https://www.liamdiethrich.com` passed all 26 desktop/mobile checks. |
| Previous rubric allowed title-only mastheads and contextless empty bands. | Fixed | `perfect-layout-criteria.md` now blocks unexplained blank bands and requires useful first-viewport context; strict-v2 Music and About evidence passes. |
| Home work grid began without an editorial heading or explanation. | Fixed | Home now reveals a labelled “Selected work / Stories in sound” transition with concise context. |
| Film index lacked section framing and consistent project descriptions. | Fixed | Film, game, and additional-music sections now have purpose-specific introductions; every film card has project and production context. |
| Project pages ended after one video with no context or continuation. | Fixed | All four detail routes include a description, production note, return path, and previous/next work. |
| About was a generic single-paragraph biography. | Fixed | About now presents practice, training, perspective, approach, disciplines, portrait, resume, and contact path. |
| Contact repeated service categories without helping visitors prepare a brief. | Fixed | Contact now asks for format, scope, schedule, and useful references in a concise sequence. |
| Scrolled header used a non-generated `bg-paper/92` class and became transparent over dark anchor states. | Fixed | All nonstandard color-opacity modifiers use explicit arbitrary opacity values; computed header background is `rgba(236, 229, 218, 0.92)`. |
| Numerous intended opacity utilities did not generate, flattening the visual hierarchy. | Fixed | Color opacity tokens were normalized to valid Tailwind arbitrary values and visually re-verified. |
| Audio range controls exposed only a 2px interaction box. | Fixed | Range inputs retain a 2px visual track inside a 32px interactive area; transport buttons meet 44px. |
| Audio cards used button semantics around nested interactive controls. | Fixed | Card-level button semantics were removed; dedicated play and seek controls remain labelled and keyboard accessible. |
| Final Descent and Serpents Uncoil covers failed in the deployed image optimizer. | Fixed locally | Both JPEGs were re-encoded; local visible-asset checks pass. Production verification remains part of deployment signoff. |
| Anchor states left a strip of the previous section below the fixed header. | Fixed | Mobile and desktop section edges align within 2px of the fixed header edge. |
| Strict-v2 was not yet on the public site. | Fixed | Vercel completed commit `bb501af`; the public site passed the deployed route sweep, settled anchor/media checks, and both corrected optimizer URLs return valid JPEGs. |
