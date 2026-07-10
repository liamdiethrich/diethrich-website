# Perfect Layout Issue Bank

Status: no internal blockers remain.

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
