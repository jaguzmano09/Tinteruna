# Platform progress

Last updated on December 8, 2026. This is the current working record for Tinteruna. Update it with each completed increment, including changes, evidence, open work and publication status. New agents should read the [launch roadmap](launch-roadmap.md) after this page.

## Current state

Tinteruna is a private reading journal with a Spanish interface, editorial typography and a mobile-first direction. The initial launch market is Colombia. Adults have guided self-registration; ages 15–17 have an assisted contact route whose authorization and verification require operational review.

| Area | Implemented | Verification and remaining work |
| --- | --- | --- |
| Public welcome and identity | Illustrated story, interactive temporary journal preview, shared literary typography and route-specific magical-realism scenes | New original scenes now distinguish welcome, access, library, discovery, reading, mail and help/privacy surfaces. Anonymous local routes checked at 320, 390, 768 and 1440 px; no horizontal overflow or failed images. Axe reported zero violations on five checked pages; physical-device and authenticated review remain open. |
| Access | Guided registration, confirmation renewal, recovery, password update, server-owned cookies, signed shared attempt limits and Turnstile protection | CAPTCHA is enabled in production and Supabase rejects synthetic Auth requests with missing or invalid tokens. The widget renders on login, recovery, confirmation and adult registration; the owner confirmed the login challenge works. Automated valid-token/replay checks and an independently verified real-user sign-in remain unverified. Mail links and production callback allowlist still need release checks. |
| Library | Dashboard before the catalog, annual goals, current-reading continuation, filters, detail and inline notes; completion suggests the current year | Real Supabase persistence/reload, goal acknowledgement and completion-to-goal checks passed. Explicit historical/undated choices passed in actual-component fixtures. Physical-device review remains open. |
| Discovery and addition | Google Books search/edition comparison and manual metadata entry, with the shared personal-note/save journey | Live Google Books search passed in the original audit; new manual creation, decimal score and export passed against real Supabase through the local production build. |
| Privacy controls | Private JSON export, public Spanish privacy/terms/help pages and private server contact configuration | Public privacy/help/confirmation/login routes returned 200; configured operator name/email presence was verified without exposing values. Conditional CAPTCHA processing copy is published with the challenge flow. |
| Launch preparation | Data-flow inventory, notices, separate registration controls, assisted contact path and documented request handling | Legal/operational review, verified adolescent authorization, durable acceptance evidence, retention/backups, closure and provider evidence remain open. |
| Repository | English documentation grouped by purpose, shared agent instructions and ignored local tool state | Public repository links, environment-file ignore rules and documentation navigation are reviewed; personal/private values are not stored in versioned setup files. Previously published Git history retains historical identities and was not rewritten. |
| Production origin | Tinteruna is canonical; the legacy production hostname redirects with HTTP 308 | Published in Vercel project-level routing. Passed 22 live HTTP assertions, including paths, queries, anonymous access boundaries and no loops. Authenticated migration remains untested. |

## Publication status

The production deployment at source commit `f93ce5a` was reported READY on the canonical `tinteruna.vercel.app` origin with `TINTERUNA_CAPTCHA_ENABLED=true`. Cloudflare's managed widget matches the privately configured site key, and the owner enabled Turnstile in Supabase Auth. Live synthetic Auth calls without a token and with an invalid token returned `captcha_failed`; the owner later confirmed the login challenge works. Automated valid-token/replay checks and an independently verified real-user sign-in remain unverified. No new paid product or plan was activated.

## Change record

### December 8, 2026 — Mobile home-screen identity

- Added a 180 px Apple touch icon and versioned 192/512 px Android home-screen icons derived from the current Tinteruna book-and-butterfly mark. A web manifest now names Tinteruna, supplies the brand colors and points to those mobile icons. The existing SVG browser icon and in-app wordmark continue to share the same mark.
- Verification: the three PNG sizes and formats were inspected, the 512 px composition was viewed, `npm run typecheck`, `npm run build` and `git diff --check` passed. The build generated `/apple-icon.png` and `/manifest.webmanifest`. Production and physical-device cache refresh were not checked. Existing pinned iOS/Android shortcuts may need to be removed and added again after deployment to replace an OS-cached icon. Pushed to `origin/main`.
- Commit: `fix(brand): publish mobile home-screen icons`.

### December 8, 2026 — Open-source documentation and agent onboarding

- Reconciled the README with the current production CAPTCHA state and all seven database migrations. Rewrote the priority roadmap to distinguish implemented code from pending authenticated, accessibility, operational and legal acceptance.
- Added contributor and security-reporting guides. The README and documentation index now state that all tracked documentation is public, identify safe local configuration boundaries, and make the missing copyright-holder license decision explicit. No license was invented or added, so open-source reuse rights are not yet granted. Broadened `.gitignore` to exclude environment files while retaining `.env.example`.
- Removed the current Vercel deployment identifier from active status and abuse-control guidance. Historical progress remains a factual public change record; prior published history was not rewritten.
- Verification: reviewed the documentation changes and `git diff --check` passed. Application tests/build were not run because this increment changes documentation only. No production, authenticated, or external-provider setting was changed. License selection, private vulnerability-reporting availability, legal review and launch acceptance remain open.
- Commit: `docs(repo): prepare public contribution and onboarding guides`.

### December 8, 2026 — Clear library loading and reduced motion

- Began priority 4 with a route loading state for the protected library, book detail, addition and data pages. It announces progress through a status message and uses decorative responsive placeholders hidden from assistive technology. Book cards retain their hover/focus border and shadow feedback while movement is limited to users who have not requested reduced motion.
- Verification: `npm run typecheck`, `npm run build` and `git diff --check` passed. No new behavior test was added for the route convention and CSS change. Authenticated navigation timing, screen-reader announcement, contrast, text zoom, keyboard and physical-device checks remain for acceptance. Pushed to `origin/main`.
- Commit: `feat(a11y): clarify library loading and respect reduced motion`.

### December 8, 2026 — Editorial paths through the library

- Finished the initial priority 3 discovery paths with three optional catalog routes: completed books with written memories, pending books on a named shelf, and abandoned books. Each path appears only when it has matching records, explains its selection, and resets other filters when chosen. A pressed state and result count identify the active path; the controls are native buttons in a horizontally scrollable mobile row.
- Verification: `npm run typecheck`, `npm run build`, all 62 tests and `git diff --check` passed. The new test covers path membership and exclusions. Authenticated keyboard, screen-reader, mobile visual and real saved-record checks remain for acceptance. No migration or external service was needed. Pushed to `origin/main`.
- Commit: `feat(discovery): add library reading paths`.

### December 8, 2026 — Check selected editions before saving

- The existing selected-edition preview now checks whether the authenticated owner has already saved the same Google Books edition. If so, it presents a direct link to the existing record and blocks a redundant save. Readers can still change their selection. The database unique index continues to handle concurrent writes, and the existing recoverable duplicate error remains as a fallback.
- The preflight queries only the signed-in owner's matching provider ID and returns only the saved record ID. Manual records are not equated by title because different editions can share a title.
- Verification: `npm run typecheck`, `npm run build`, all 61 tests and `git diff --check` passed. The new action test covers owner and edition filters and invalid IDs. Authenticated browser, mobile and concurrent-save acceptance remain pending; no migration or provider change was needed. Pushed to `origin/main`.
- Commit: `feat(discovery): identify saved editions in preview`.

### December 8, 2026 — Private discovery from pending books

- Began roadmap priority 3 with a compact library section that suggests up to three pending books. It explains each suggestion from a highly rated completed book's author or personal shelf; otherwise it offers an older pending book. The calculation uses the signed-in reader's existing library in memory and makes no third-party recommendation request.
- Verification: `npm run typecheck`, `npm run build`, all 60 tests and `git diff --check` passed. The new test checks ranking, reasons and exclusion of completed and in-progress titles. Authenticated visual, keyboard and mobile checks remain pending. Import preview and deduplication are the next discovery work; no migration or paid service was used. Pushed to `origin/main`.
- Commit: `feat(discovery): suggest private pending reads`.

### December 8, 2026 — Always-editable page totals

- The saved-book detail now keeps its total-page field available for pending and completed books as well as reading and abandoned books. The current-page field remains limited to reading and abandoned states.
- A separate owner-scoped action changes only the total for non-reading books. It rejects a total below an already stored page marker and permits clearing an unknown or obsolete total. Reading-state saves can also clear the total without erasing the current-page marker.
- Verification: `npm run typecheck`, `npm run build`, all 59 tests and `git diff --check` passed. The regression test covers a completed book's total update, invalid lower total and clearing. Authenticated browser, mobile and production checks remain pending; no migration was needed. Pushed to `origin/main`.
- Commit: `fix(reading): keep page totals editable`.

### December 8, 2026 — Repair zero-page reading records

- Google Books page counts of zero now enter the library as unknown; positive counts still populate the book automatically.
- The inline reading marker lets the reader enter or correct a total page count without opening the book editor. Existing zero totals are normalized to unknown when the marker is saved, so the database constraint no longer blocks progress. The server validates both values and saves them together.
- Verification: `npm run typecheck`, `npm run build`, all 58 tests and the zero-total regression test passed. Authenticated browser and production checks remain pending. No database migration was needed; production deployment was not checked. The commit was pushed to `origin/main`.
- Commit: `fix(reading): repair zero-page progress`.

### December 8, 2026 — Lighter reading detail and annual return

- Replaced the saved-book metadata disclosure with the three optional reflection questions. Choosing one opens the private memory editor with that question in the draft; the reader may ignore or remove it. Core metadata remains in the book header, and editable metadata remains in the facts editor.
- Moved the optional page marker out of "Editar ficha" into a compact control on the saved-book page for reading and abandoned states. Completed books show no page-marker control; existing stored progress is preserved. A dedicated owner-scoped action validates integer range, known page count and reading state, and updates only `paginas_leidas`. Removed the unused legacy single-note action.
- Combined the selected-year memory review, the separate return card and the voluntary return ritual into one dashboard section. It features one private memory and a link; other memories from the selected year remain in an optional disclosure. When the selected year has no memory, a clearly labelled memory from another year may be offered. The separate return component and its obsolete styles were removed.
- Verification: `npm run typecheck`, `npm run build`, all 57 tests, `git diff --check` and the Impeccable mechanical detector (zero findings) passed. The new server-action test covers owner and state filters, clearing, bounds and refusal of completed-book progress. Authenticated browser interaction, small-screen layout, screen-reader and physical-device checks remain for the later acceptance review. No database or provider change was needed; no Vercel deployment was explicitly checked.
- Commits `423e733` (`feat(reading): save page markers independently`) and `be9d098` (`feat(ui): simplify reading return and progress`), plus this documentation update, were pushed to `origin/main`.


### December 8, 2026 — Separate book facts from reading memories

- Corrected the detail grid so dated moments and the main reading-memory section share one content column in that order. On a completed book, "Lo que dejó esta lectura" now appears below "Instantes entre páginas" instead of wrapping into another grid cell.
- Limited "Editar ficha" to state, page progress, rating, reading date, format, provenance, shelf and cover. The main opinion, memorable scene, saved lines and character now have one inline editor in the reading-memory section. "Más detalles de esta historia" is a disclosure on the saved-book page. Existing memory values are displayed and are not migrated or rewritten.
- Split the server update payloads: a book-facts save excludes all memory columns, while memory saves compare the previously viewed values before updating only the four memory columns. A conflict keeps the reader's draft in place. Added a regression check that the facts payload omits memories.
- New-book creation now offers a touch-friendly 0–10 rating slider, exact tenth adjustment, live score feedback and a clear option to leave or return to an unrated book. The stored score and its existing server validation are unchanged.
- Verification: `npm run typecheck`, `npm run build`, all 55 tests, `git diff --check` and the Impeccable mechanical detector (zero findings) passed. Authenticated save/reload, browser layout at mobile widths, screen-reader and physical-device checks remain for the later acceptance review. No database or provider change was required. The commits were pushed to `origin/main`; no Vercel deployment was explicitly checked.
- Commits: `b936ab6` (`fix(reading): separate book facts from memories`) and `f3b9f51` (`feat(ui): focus the book page on reading memories`), plus this documentation update on `main`.


### December 8, 2026 — Optional reading progress and dated moments

- Began roadmap priority 2 with an optional page marker on each book, shown in its detail and the current-reading dashboard card. Values are limited to 0–1,000,000 and cannot exceed the book's known page count. Existing books keep a null marker.
- Added private `momentos_lectura` records for dated impressions during or after reading. Moments are separate from the editable opinion, scene and quotations. Changing a book's status or editing its main memory does not rewrite earlier moments. Readers may remove their own moments; deleting a book cascades to its moments. The authenticated JSON export now includes all owner-scoped moments.
- Applied `reading_record` and `reading_record_permissions` migrations to the connected Supabase project. Read-only SQL confirmed the page column and constraint, enabled RLS, three owner policies, authenticated select/insert/delete, no authenticated update and no anonymous select. No existing private content was queried or changed.
- Verification: `npm run typecheck`, `npm run build`, all 54 tests and `git diff --check` passed. The export test covers owner scoping and pagination for moments. Authenticated save/reload/delete/export, cross-account probing, keyboard interaction and physical-mobile review remain pending for the later acceptance pass. No production deployment was explicitly initiated or checked.
- Simplified the book editor after owner feedback: reading state/progress and the personal opinion are now the visible path; optional metadata and supporting memories sit under a named disclosure. A cancel action at the form end discards the draft and returns keyboard focus to the edit control. The back control attempts a safe same-origin library return, with `/biblioteca` as its fallback. The build passed after this refinement; the Impeccable detector found one existing 2 px side accent, which was reduced to 1 px. Real browser behavior remains part of the later acceptance review.
- Commits on `main`: `a8ecc4e` (`feat(db): store private dated reading moments`), `db601c4` (`feat(reading): validate progress and export moments`) and `ff666ed` (`feat(reading): simplify book editor and capture moments`). These and this documentation increment were pushed to `origin/main`. A new Vercel deployment was not checked.


### December 8, 2026 — Voluntary reading ritual

- Added a collapsed, user-opened reflection in the yearly review when that year has at least one completed book with a memory. It links to a saved reading; it sends no reminder, tracks no streak and stores no additional data.
- Verification: `npm run build` (including TypeScript) and `git diff --check` passed. The priority-1 feature set is implemented in code, while authenticated acceptance and mobile visual review remain with the owner. Commit `13251ce` (`feat(reading): add voluntary yearly reflection`) was pushed to `origin/main`; no Vercel deployment was explicitly initiated or checked.

### December 8, 2026 — Intentional personal shelves

- Added optional `estanteria_personal` to owner-scoped book records, with an 80-character database and server-validation limit. Existing books remain unassigned. Applied the equivalent migration to the connected Supabase project and confirmed the column, length constraint and RLS are active.
- Book editing now accepts a reader-chosen shelf name. The saved-book card and detail display it, and the library filters by the exact saved name. The empty filter value prevents a shelf literally named "Todas" from colliding with the all-shelves option. Owner-scoped export selects the new field with the rest of each book.
- Verification: `npm run typecheck`, `npm run build` and `git diff --check` passed; read-only SQL confirmed the live schema. Authenticated save/reload, export download and mobile visual checks remain with the owner. Priority 1 still has optional gentle rituals to define and implement; no reminders were enabled. Commits `3eff92c` and `226f6e0` were pushed to `origin/main`; no Vercel deployment was explicitly initiated or checked.

### December 8, 2026 — Yearly memory review

- Extended the selected-year dashboard with a private list of up to three completed books that have an opinion, scene or saved line. The list changes with the year selector and links to each book; years with completed books but no memories receive a gentle invitation. The existing owner-scoped library query supplies the data, with no new collection or notifications.
- Verification: `npm run build` (including TypeScript) and `git diff --check` passed. Authenticated rendering and mobile visual review remain for the owner to check later. Roadmap priority 1 is still in progress: intentional shelves and optional gentle rituals remain open. Commit `51b2b54` (`feat(reading): revisit memories in yearly review`) was pushed to `origin/main`; no Vercel deployment was explicitly initiated or checked.

### December 8, 2026 — Memory verification and first return surface

- Read-only Supabase inspection confirmed the scene-length constraint and RLS on `public.libros`. The provider table summary had an outdated row estimate; the actual table count is nonzero. No private book content or account identifiers were printed or changed.
- Reviewed the authenticated export implementation: it calls the owner-scoped `obtenerLibros()`, which selects every book field, including `escena_memorable`. A browser download still needs a signed-in check. Corrected pending-book empty copy and filtered blank saved-quote lines.
- Began roadmap priority 1 with a private "memory to revisit" panel in the library. It selects a completed book with an existing memory, shows a short excerpt and links back to its detail; it stays absent when there is no eligible book. It uses only the already loaded, owner-scoped book list and creates no notification or new tracking.
- Verification: `npm run build` (including TypeScript) passed for the initial component; `npm run typecheck` and `git diff --check` passed after the final copy correction. Authenticated save/reload/export, real-device visual review and the remaining priority-1 features are still open. Commit `eacbd07` (`feat(reading): surface a private memory to revisit`) was pushed to `origin/main`; no Vercel deployment was explicitly initiated or checked.

### December 8, 2026 — Separate book memories and launch handoff

- Added an optional `escena_memorable` field to private book records through migration `202612080001_reading_scene.sql`. Applied equivalent DDL to the connected Biblioteca_personal Supabase project and confirmed the column exists. Existing opinion and quotation fields stay intact; no old notes were rewritten.
- The book edit view now separates the reader's opinion, memorable scene and lines to preserve. Quotes render as individual lines. A book with no memories receives an invitation to add them even if it was saved long ago. Server validation limits the new scene to 4,000 characters; the existing book owner RLS remains in force.
- Added [launch roadmap](launch-roadmap.md) with the five agreed priorities, acceptance evidence, privacy boundaries and handoff links. Audited versioned Markdown files and retained the current indexed project, operations, quality, security and legal records because none was clearly redundant or disposable.
- Verification: `npm run typecheck`, `npm run build` and `git diff --check` passed; the Supabase column was observed via read-only SQL. The export endpoint calls `obtenerLibros()`, which selects all book fields, but an authenticated download was not checked. Authenticated save/reload and mobile review remain open. Commits `b85cb7f` and `1748599` were pushed to `origin/main`; no Vercel deployment was explicitly initiated or checked.

### December 6, 2026 — Guided reading memories

- Made the personal impression the leading prompt in the saved-book memory and edit form. Added three optional, short questions about a memorable moment, where the reader was, and what they would tell their past self. Selecting a question appends it to the existing private note draft without replacing written text; the current note persistence and concurrency guard remain in use. Pending books receive copy about why they were saved rather than implying they were finished.
- Clarified the edit form's purpose and marked character/quote fields as optional. The impression field now precedes those supporting memories. Added responsive prompt controls styled as part of the journal sheet.
- Verification: `npm run build` (including TypeScript) passed; `npm run typecheck` and `git diff --check` passed after the final copy adjustment. No database migration or new data collection was needed. Authenticated interaction and physical-device visual review remain open. Commit `ee131f3` (`feat(reading): guide personal book memories`) was pushed to `origin/main`; no Vercel deployment was explicitly initiated or checked.

### December 6, 2026 — Distinct reading-state emblems

- Replaced the universal butterfly on saved-book status labels with state-specific symbols: magnifying glass for pending, butterfly for in progress, ice/snowflake for completed, and magnet for abandoned books that may be revisited. Status text remains beside each decorative icon. Ratings of 8/10 or higher receive a gold sparkle cue; numeric text and accessible rating labels remain.
- Verification: `npm run build` (including TypeScript) and `git diff --check` passed. Authenticated book cards and physical-device rendering remain unreviewed. No private values were added. Commit `8209394` (`feat(ui): distinguish reading states on book cards`) was pushed to `origin/main`.

### December 6, 2026 — Reading rhythm card refinement

- Reshaped the dashboard reading card as a small journal spread: stronger heading hierarchy, contextual overline, visible goal percentage, start/goal track labels, more spacious goal panel and quieter illustrated details. Mobile metrics use two columns with the final metric spanning the width to keep numbers readable.
- Preserved goal editing, loading, error, no-goal, completed-goal and next-book flows. The progress component retains its accessible value text; decorative images and icons remain outside the reading order.
- Verification: `npm run build` (including TypeScript) and `git diff --check` passed. No authenticated visual review with real books or physical-device check was available. No private values were added. Commit `0118f4d` (`feat(ui): refine reading rhythm card`) was pushed to `origin/main`; no Vercel deployment was explicitly initiated or checked.

### December 6, 2026 — Book cards and journal emblem

- Replaced the initial-and-book mark with a compact open-journal emblem carrying a gold river and small wing motif. Updated the shared wordmark and application icon together.
- Refined saved-book tiles with a catalog imprint, framed cover, clearer paper caption, status label and separated score. The card remains a single link and preserves the original cover image and reading data.
- Verification: `npm run build` (including TypeScript) and `git diff --check` passed. The shared wordmark compiles on public and protected routes; authenticated cards and physical mobile rendering still need visual review with real books. No private configuration was added. Commit `55805c0` (`feat(brand): renew book cards and journal emblem`) was pushed to `origin/main`; no Vercel deployment was explicitly initiated or checked.

### December 6, 2026 — Illustrated protected workspace

- Extended existing local scenes into the library heading, dashboard surface, discovery page and individual book pages. Each book selects one of four scene variants from its stable identifier, so the artwork stays consistent across reloads. Layered paper gradients keep text, forms and controls legible over the illustrations.
- Refined the main desktop and mobile navigation with a subtle illustrated header, clearer selected states and a search icon/label for book discovery. Added magnet, magnifying-glass and alchemy motifs to relevant headings. Gave dashboard goal/metric panels, saved-book tiles and discovery result cards more distinct paper treatments.
- Verification: `npm run typecheck`, `npm run build` and `git diff --check` passed. The protected routes compiled, but no authenticated browser or physical-device visual review was available for this increment; contrast and interaction on real data remain to be checked. No private values were added to versionable files. Commit `7edf370` (`feat(ui): extend illustrated scenes across reading workspace`) was pushed to `origin/main`; no Vercel deployment was performed.

### December 6, 2026 — Magical-realism scenes and responsive identity

- Added a locally served, optimized WebP scene collection for welcome, login, registration, recovery, confirmation, library, discovery, book detail, privacy/help and reading milestones. Kept the previous `reading-river.webp` source asset unchanged. Added an alpha-preserving yellow butterfly mark for primary actions and active reading states; book tiles have paper-like captions, and the welcome feature scenes use individual motifs.
- Expanded the visual vocabulary beyond butterflies with a paper boat carrying a book, a magnet drawing back forgotten objects, fallen yellow petals, an ice block in an ordinary town square, a flowering blank journal and a letter crossing a desk as a stream. Two brief attributed excerpts from *Cien años de soledad* connect the welcome and empty-library scenes. The design references are recorded in [frontend design decisions](../design/frontend-skills.md); publication rights for the excerpts remain open for legal review.
- Reordered the mobile welcome hero so its purpose and primary action precede the illustration. Login and registration now show their own scene at mobile and desktop sizes; recovery, confirmation and password update use separate scene treatments. The add-book screen, library state, book detail, privacy, terms, help and data pages each receive contextual artwork with long-form text kept legible.
- Verification: 54 tests passed; `npm run typecheck`, `npm run build` and `git diff --check` passed. Browser checks covered nine public routes at 320 and 390 px with zero horizontal overflow or failed images; the same routes had zero overflow at 768 and 1440 px. `/biblioteca` redirected an anonymous visitor to `/login`. Screenshots reviewed the welcome, login, registration and privacy layouts on mobile/desktop. Axe reported zero violations on welcome, login, registration, privacy and help; contrast checks for image-backed areas were marked incomplete and manually reviewed against the screenshots. No signed-in library view, production deployment or physical-device test is claimed.
- Repository/privacy: new artwork is same-origin and contains no personal configuration. Operator contact values remain in private runtime configuration and were not copied into documentation, assets or screenshots in the repository.
- Published directly from `main` to `origin/main` in commits `8fefdc9` (`feat(brand): add magical realism scene collection`) and `ed1ade2` (`feat(ui): weave literary motifs through responsive screens`). GitHub accepted the push and reported that the repository has moved to `https://github.com/jaguzmano09/Tinteruna.git`; update the local `origin` URL when convenient. No Vercel deployment or production configuration was changed.

### December 7, 2026 — CAPTCHA enabled on production

- Set `TINTERUNA_CAPTCHA_ENABLED=true` for Vercel production. Vercel marked the deployment READY and assigned the canonical alias `tinteruna.vercel.app` at source commit `f93ce5a`.
- Verified the exact public site key and private local secret match the existing Cloudflare `Tinteruna` managed widget; its allowed domains include the canonical host. The secret was compared in memory and never printed. The owner confirmed Supabase Auth CAPTCHA was configured.
- Anonymous production Auth requests for a reserved `.invalid` email, first without a token and then with an invalid token, both returned HTTP 400 `captcha_failed`. No user credentials, real account, confirmation or recovery email was used or changed.
- The production login displayed the Cloudflare challenge. The automated browser click entered Cloudflare's retry/error state, so no valid challenge token was obtained. Registration (after selecting the adult path), recovery and confirmation pages also rendered the widget. A valid-token login and replay rejection still need a real interactive verification; no claim of successful sign-in is made.
- Production activation uses the existing Free Cloudflare/Supabase/Vercel configuration. No paid product, custom WAF, or domain change was introduced.

### December 7, 2026 — Supabase CLI installed for project use

- Confirmed the Supabase CLI was absent globally and from project dependencies. Installed the officially supported npm development dependency `supabase` and locked it in `package-lock.json`; the global npm install route is not supported by Supabase.
- Verified `npx supabase --version` returns `3.5.0`; npm reported zero known vulnerabilities. The CLI has no `auth` subcommand for changing CAPTCHA settings, so this installation does not configure or alter the remote project. The Supabase Dashboard remains the required path for Auth CAPTCHA configuration.
- No login, project link, migration, provider setting or account data was changed. Commit and publication status are recorded with this increment.

### December 7, 2026 — Production widget and deployment matched

- Listed Cloudflare Turnstile widgets through the connected account and resolved the local public site key to the existing `Tinteruna` managed widget. Its configured domains include `tinteruna.vercel.app`, `localhost` and `127.0.0.1`; no widget or secret was changed.
- Vercel reports production deployment commit `741009c` as READY. The production environment has `TURNSTILE_SITE_KEY` and the shared rate-limit settings; `TINTERUNA_CAPTCHA_ENABLED` is absent, so the challenge remains disabled. The Supabase dashboard opened without an authenticated session, and Supabase Auth CAPTCHA settings were not changed.
- The ignored `.env.local` contains both Turnstile settings. A prior invalid-token Siteverify probe accepted the configured secret, but no genuine challenge, provider enforcement or replay behavior has been verified.
- Pushed state is synchronized with `origin/main`. The application and documentation are published; activating the final provider setting and coordinating the CAPTCHA flag remain outstanding.

### December 7, 2026 — Turnstile activation readiness rechecked

- Rechecked the ignored local environment without printing values: both Turnstile variables are present in `.env.local`; `.envlocal` is not the configured filename. The earlier Siteverify probe used a deliberately invalid token and confirmed Cloudflare accepted the configured secret, but did not validate a real challenge, site-key pairing or allowed hostname.
- Revalidated the implementation with all 54 tests passing, `npm run typecheck` passing and `npm run build` passing. `git diff --check` is clean. No application or provider enforcement setting changed in this check.
- Real activation remains gated on confirming the widget allows `tinteruna.vercel.app` and saving its secret in Supabase Auth's CAPTCHA setting. Supabase Management credentials are not configured locally, and Cloudflare's widget API remains unavailable through the current MCP approval policy. The public site key is already provisioned in Vercel production; no CAPTCHA flag was enabled, so access remains unchanged.
- No real challenge or replay test has been claimed. This verification record is local on `main`; publication remains with the owner.

### December 6, 2026 — Turnstile credentials received

- Confirmed both Turnstile settings load from ignored `.env.local`, without printing values. The official Siteverify endpoint rejected a deliberately invalid token with `invalid-input-response`, without `invalid-input-secret`; this validates the secret probe, not the widget/domain pairing or a real challenge.
- Provisioned the public site key in Vercel's production environment. The secret was not copied into the web deployment, and no CAPTCHA flag or Supabase Auth setting was enabled. Actual widget/domain validation, coordinated deployment/provider enablement and real-token/replay checks remain pending. No Supabase Management token is configured locally.
- Documentation commit: `docs(auth): record private Turnstile credential verification`.

### December 6, 2026 — Turnstile activation access check

- Resumed the owner's authorized Free-only activation after the Cloudflare MCP was loaded. Account discovery succeeded, but the widget-list operation returned `MCP tool call requires approval, but approval policy is never`. No widget inventory or creation could be completed through this connection; the result does not establish whether a widget already exists.
- Vercel reported a READY production deployment and production variables for the shared limiter and its signing key. No Turnstile site-key or CAPTCHA-enable variables were listed. This confirms configuration presence, not the effective value or a live rate-limit test. Supabase project metadata remained reachable; Auth CAPTCHA settings and actual provider enforcement were not changed or independently verified.
- The repository was clean on `main` and synchronized with its local `origin/main` tracking ref. No production configuration, paid services, application code or database records were modified in this increment. CAPTCHA remains unverified and must not be enabled in Supabase until the widget, production web configuration and coordinated release can be checked together.
- Documentation commit: `docs(security): record Turnstile activation access block`.

### November 15, 2026 — Free-only release handoff

- Recorded the owner's no-cost requirement across [authentication operations](../operations/auth-abuse.md), [backups](../operations/backups.md), setup and the security roadmap. Current limits use existing Postgres; paid WAF/storage/PITR remain future migration options requiring a separate decision, with no automatic upgrade on quota exhaustion.
- Confirmed prior published public routes and runtime contact presence without printing personal values. New web changes are committed locally. Current applied database/key configuration is separately identified so source publication is not confused with production CAPTCHA enforcement.
- Verification: 54 passing regression tests, TypeScript, production build and anonymous smoke; real anonymous RPC/signature/replay tests and local actual-login throttling; four-width actual-component browser fixtures with zero axe/detector findings and a synthetic visual review. No existing account was modified or read, and no account/email was created during the new limiter tests. Exact synthetic buckets/nonces and temporary cleanup files were removed.
- Final documentation checks passed 62 local links across 16 Markdown files. Exposure checks covered 127 versionable files, 49 built client resources and seven configured private values, with zero matches/signature findings; private values were omitted from output.
- Implementation commits: `2abde93` database quotas; `06bc23c` operations; `7edcdd9` access guards; `6216a7e` Turnstile-ready UI. Documentation commit: `docs(security): record free-only abuse protection rollout`. Real Turnstile activation remains a required follow-up after loading the authenticated Cloudflare MCP and obtaining the separate provider configuration access.

### November 15, 2026 — Turnstile-ready access forms

- Integrated pinned `@marsidev/react-turnstile` 1.6.3 into the existing login, adult signup, recovery and confirmation-renewal forms. The compact Spanish challenge fits 320 px, uses existing shadcn feedback/retry controls, and preserves Tinteruna typography/colors and entered credentials. Tokens remain in memory and reset after every request; expiry, timeout, unsupported browser, script failure and retry are covered. Switching age paths invalidates the previous challenge.
- Server-rendered pages provide only the public site key/requirement, with confirmation rendered dynamically. Disabled protection loads no Cloudflare script; required missing configuration blocks submission. Conditional public privacy copy describes Cloudflare processing and pseudonymous attempt counters without claiming real protection is already active.
- Applied official shadcn, responsive, Impeccable, React, Supabase and browser-testing guidance. Installed the official Cloudflare Turnstile skill at pinned revision `cbf893b954222276bf1af57e5f23379231e0efb9`; registered its MCP and completed OAuth at the owner's explicit request. The current session cannot invoke the newly registered server until Codex reloads. Actual widget creation, Supabase provider enforcement and real-token/replay acceptance remain pending, not silently bypassed or certified by fixtures.
- Verification: 54 tests, TypeScript/build/smoke; browser checks of actual components with fixture provider/script boundaries at 320/390/768/1440 px, zero axe findings and zero scoped detector findings. Visually checked the synthetic mobile signup. Live limiter/login checks are separate evidence; no real CAPTCHA token, account creation or email-delivery claim is made. Access-action commit: `7edcdd9`.
- Commit: `feat(auth): add resilient Turnstile access challenges`. Local on `main`; no paid product, DNS change, new branch or web deployment was introduced.

### November 15, 2026 — Guarded access actions and provider token forwarding

- Applied shared pre-auth checks to login, adult signup, recovery and confirmation resend before their provider operations. Explicit enabled infrastructure/configuration failures deny requests; account-independent mail feedback and fixed callback destinations remain intact. Password changes still require their existing verified session.
- Added private feature configuration and optional CAPTCHA parameters to the existing action contracts. Supported tokens are forwarded once to Supabase Auth for provider verification, without a duplicate local Siteverify redemption. Required missing/oversized tokens and public production test keys are rejected; only the public site key can reach client props.
- Action/guard tests verify denials stop provider calls, all four operations forward tokens, private diagnostics/identifiers stay out of public results, configuration errors fail closed and disabled flags preserve staged rollout. The actual local production login with real Supabase denied the sixth synthetic failed attempt and preserved input; no account or email was created and exact test counters/nonces were removed.
- Verification passed the full 54-test working tree, TypeScript/build/smoke and the live limiter checks. Backend migration commit: `2abde93`; operations documentation: `06bc23c`. Commit: `feat(auth): guard access requests before provider calls`. Local on `main`; production web enforcement awaits publication, and real CAPTCHA activation is still pending.

### November 15, 2026 — Free shared authentication quotas

- Implemented and applied additive migration `20261116025030_auth_abuse_limits.sql`: private configuration, expiring quota/nonces and a signed pre-auth RPC. No existing accounts, library rows, policies or roles were rewritten. The generated local migration filename was aligned with the provider's applied migration version. Existing-data/privilege changes still require the separate backup gate.
- Web-generated HMAC proofs bind action, pseudonymous IP/account identifiers, timestamp and one-use nonce. Only trusted Vercel ingress is accepted outside localhost; mapped IPv4 and IPv6 /64 normalize. Atomic IP/pair/recipient windows prevent arbitrary anonymous bucket writes, replay and a permanent cross-IP account login lockout. See [authentication operations](../operations/auth-abuse.md) for thresholds and limitations.
- Isolated PostgreSQL tests cover signature tampering, expiry/replay, direct table/helper denial, window reset, mail budgets and IP caps. Live anonymous RPC checks allowed five attempts, rejected the sixth, allowed another IP and rejected replay/forgery. Synthetic quota rows/nonces were removed. Post-migration advisors include intentional private-table/no-policy and signed pre-auth EXECUTE findings; older unrelated findings remain open.
- Matched signing configuration saved in ignored local settings and encrypted Vercel production variables, with the limiter flag prepared for the next web release. No service-role key, paid store or WAF subscription was introduced. Full working-tree verification passed 54 tests, TypeScript/build/smoke and fixture browser checks; web publication is still pending.
- Commit: `feat(security): add signed authentication attempt quotas`. Local on `main`; the new database objects are active, while user-facing enforcement awaits the web commits.

### November 15, 2026 — Backup access verification and safe inventory tooling

- Confirmed through connected organization metadata that the project is on Supabase Free. The provider documents daily recoverable backups for eligible paid plans and external dumps for Free; no paid service or add-on was activated. The backup dashboard required sign-in, and the connector has no backup inventory operation. No direct Postgres/Management/Turnstile credentials were available locally. Existing authorization does not provide those missing credentials.
- Added `npm run security:backups`, a read-only Management inventory command with a fixed HTTPS host, project validation, redirect denial, timeout and allowlisted/redacted output. The actual run reports `blocked / missing_management_token`; tests ensure private provider errors/signed links cannot be emitted. The command does not create copies, modify schedules or certify restoration.
- Documented the exact activation gate in [backup operations](../operations/backups.md): private connection, defined private destination/retention, encryption/key custody, scheduled execution and isolated restoration. No production database migration, encrypted backup, automatic copy job or restore was performed. CAPTCHA/shared login limits and the remaining roadmap are still pending.
- Verification: 45 tests passed; TypeScript/build/smoke passed for this working tree. Documentation checks passed 50 local links across 15 Markdown files; exposure checks covered 120 versionable files and 49 built client files with zero findings. Cookie implementation commit: `f1b1115`. Tooling/documentation commit: `chore(backup): add safe provider inventory checks`. Both local on `main`, without push/deployment.

### November 15, 2026 — Server-owned session-cookie hardening

- Implemented one shared cookie policy for the server client and proxy: HttpOnly, Secure for validated HTTPS origins, SameSite=Lax, root path and host-only scope. Local HTTP remains limited to localhost/127.0.0.1. Preserved SDK cookie names, PKCE, chunking, refresh and deletion semantics; no browser token client/storage was introduced.
- Added installed-SDK regression coverage for remote HTTPS/local development, invalid origins, PKCE exchange, session chunks, user retrieval, refresh and removal. A local production build over temporary HTTPS with an isolated real Supabase account verified actual flags, no JavaScript token access, reload/export, forced proxy renewal, logout cookie removal and anonymous denial. Invalid recovery links remain safe; real email delivery/link consumption is still unverified.
- The account and all its records/sessions were removed; follow-up counts were zero with the original two accounts retained. Temporary credentials/TLS keys and test browsers/servers were removed/closed. Build/TypeScript and smoke passed after retrying the blocked font network download and rerunning smoke after the successful build. The complete suite, including backup-readiness tests, passed 45 tests.
- Applied Supabase, Vercel environment, agent-browser and webapp-testing guidance. See [session operations](../operations/session-security.md) for rollout and verification limits. Existing browser cookies acquire new flags when rewritten by login/refresh; no production web publication was performed.
- Commit: `fix(auth): harden server-owned session cookies`. Local on `main`; database/provider security configuration remains unchanged.

### November 14, 2026 — Sixteen-control security assessment and roadmap

- Checked the owner's sixteen security requirements against source, live Supabase schema/policies/grants/functions/advisors, Vercel's active firewall and anonymous production HTTP responses. Recorded the [assessment and ordered roadmap](../security/hardening-roadmap.md), separating implemented controls, missing application integration and unverified provider operations.
- Confirmed forced owner-only RLS on books/goals, no anonymous application-table grants, no app-role schema creation/private-schema access, no public views/Storage buckets and no app admin/debug route found. Checked live app responses have no cross-origin allow headers and preserve existing security headers/anonymous denial. The CSP remains partial. Default SSR cookies lack an explicit hardened application policy; CAPTCHA and a shared login limiter are absent from source. Vercel has no custom firewall configuration; provider Auth limits and actual backup history remain unverified.
- Re-read security advisories: mutable timestamp-trigger search path, excessive client EXECUTE on a privileged event-trigger helper, intentional guarded quota RPCs, deliberately policy-free private quota tables and disabled leaked-password protection. The event-trigger helper's RPC exploitability was not demonstrated; the roadmap requires staged permission review rather than claiming an admin takeover.
- Verification: all 41 tests passed; the npm audit returned zero known vulnerabilities after retrying a sandbox network failure. Final exposure checks covered 115 versionable files/49 built client files with no configured private values or secret signatures found; documentation checks passed 42 local links across 13 Markdown files. No existing accounts/content/hashes were read, no application/provider/database behavior was changed and no brute-force/load test was run. Only documentation is changed in this increment; no application rebuild is needed.
- Commit: `docs(security): assess sixteen controls and prioritize hardening`. Local on `main`, not pushed. Implementation starts with session hardening, a recoverable backup gate before database changes, privileged-function review and coordinated bot/attempt protection; full CSP/live acceptance follows.

### November 14, 2026 — Remediation evidence and release handoff

- Updated the [original review](../qa/first-reader-review-2026-11-14.md#implementation-follow-up) with a correction/evidence matrix for all eight findings, preserving the original production observations. Updated setup, operations, legal-draft status, design provenance and the privacy baseline follow-up.
- Final verification: 41 passing tests, production build/TypeScript, anonymous smoke checks, four-width actual-UI browser checks, zero axe findings and zero scoped detector findings. Repository/client exposure checks covered 114 versionable files and 49 built client files without matching configured operator values or credential signatures. Documentation checks passed 36 local links across 12 Markdown files and confirmed current Next.js agent rules/private-file ignores.
- Implementation commits: `a55b5e9` manual books/completion; `9f937d1` goal acknowledgement; `1679d05` public notices/contact; `e6d13c6` guided registration/access validation; `4d9b61b` recovery/confirmation renewal. Documentation commit: `docs(qa): record remediation evidence and release checks`.
- No web push/deployment was performed. Five production environment settings and mail-function version 13 are saved/active as described above. Production contact, exact recovery callback allowlist and actual mail-link flows remain release acceptance tasks; physical-device and broader legal/security launch work remain open. No existing user data or password was changed, and all isolated QA data/credentials were removed.

### November 14, 2026 — Recovery and confirmation renewal

- Addressed ISSUE-003 and ISSUE-004 with visible login/registration entries, `/recuperar`, `/confirmar` and `/actualizar-clave`. Conditional email feedback, a 60-second UI cooldown, expired-link guidance and fixed callback routing preserve account privacy. Arbitrary return destinations are ignored.
- The email hook adds the trusted recovery-flow enum only to actual recovery emails. Published `send-auth-email` version 13, preserving its existing signature authentication and secret configuration. The web changes remain local until application publication; production redirect-allowlist and actual delivery/link consumption still need release verification.
- The local production build with an isolated real Supabase account passed password update, session closure and sign-in with the new password. That journey exposed and fixed a success-state issue caused by session revalidation after sign-out. This is authenticated password-change evidence, not evidence of an inbox recovery link.
- Verification passed all 41 tests, build/TypeScript and anonymous smoke checks. Browser tests covered recovery/resend request feedback/cooldowns, expired reset access and mobile layouts without axe findings. Existing accounts were untouched and all temporary data was removed.
- Commit: `feat(auth): add recovery and confirmation renewal`. Application changes local on `main`; the backward-compatible mail hook update is active.

### November 14, 2026 — Guided registration and access-action safeguards

- Resolved ISSUE-002's missing age guidance and completed ISSUE-001's separate unchecked terms/data controls using the reviewed official shadcn Checkbox. Adults can self-register only with complete operator settings and a matching notice version; ages 15–17 receive the assisted route and under-15 registration is unavailable. Credentials are not requested in those youth paths.
- Server validation repeats the eligibility/acceptance checks and writes a versioned receipt to user metadata. That editable metadata is not an immutable authorization record or proof of age. Automated guardian verification and provider-level signup enforcement remain launch work.
- Added server-side recovery/resend/password-update actions for the following access increment. They use fixed destinations, conditional non-enumerating email feedback and a verified session before password mutation.
- Verification: 41 tests passed, including missing consent, youth self-registration, absent operator settings, trusted email destinations and password/session checks. Actual-component browser checks verified the three age paths, two independent controls, disabled submission and confirmation at four widths, with no axe findings. The final mobile consent labels were visually checked after fixing inline wrapping.
- Commit: `feat(auth): guide registration and validate access requests`. Local on `main`; application publication and assisted-process review remain pending.

### November 14, 2026 — Public notices and private operator configuration

- Added Spanish `/privacidad`, `/terminos` and `/ayuda` pages and links from the welcome, access shell and protected data page, addressing ISSUE-001's missing information and ISSUE-007's missing contact path. Dynamic server rendering loads contact values from private settings; no personal values are embedded in versioned source or client bundles.
- Upserted the five encrypted production operator settings in Vercel. They require a subsequent application deployment to take effect. Added the `server-only` import boundary; missing settings show unavailable guidance.
- Applied shadcn, frontend-design, responsive-design and Impeccable guidance while preserving the existing identity. Browser/axe checks passed at 320/390/768/1440 px using fictional operator details. The mechanical scan returned zero findings; repository/client exposure checks found no configured private values. The dependency audit reported zero vulnerabilities.
- Commit: `feat(privacy): add public notices and support access`. Local on `main`; runtime settings are saved, while application publication and operational/legal review remain pending.

### November 14, 2026 — Persistent goal-save feedback

- Resolved ISSUE-006 by keeping the goal acknowledgement when server revalidation supplies updated goal props. Switching years or reopening the editor clears the old acknowledgement.
- Verification: the complete regression suite and build passed. The isolated real-account browser journey saved a goal, observed the acknowledgement after the server refresh and confirmed persisted reading progress after a full reload. No fixture-only persistence claim is used for this check.
- Commit: `fix(dashboard): preserve the goal save acknowledgement`. Local on `main`; application publication remains pending.

### November 14, 2026 — Manual books and dated completion

- Resolved ISSUE-005's completion guidance and ISSUE-008's catalog fallback. Marking an undated book completed suggests the current browser year and explains its annual-goal effect. Explicit historical years remain intact; deliberately clearing the year remains possible with a warning. Pending/abandoned books still do not advance goals.
- Added manual title/author/pages/ISBN entry alongside discovery and reused the existing personal-reading/note/save journey. The server validates metadata, forces a null provider ID and derives ownership from the verified session. The existing schema supports this without a migration.
- Verification: the 41-test suite, production build and TypeScript passed. Actual-component browser checks covered manual creation, historical/undated choices and four widths. A local production build using an isolated real Supabase account verified manual creation, completion, decimal score, reload, annual progress and owner JSON export. The account and all its books/goals/sessions were removed; the two original accounts were unchanged.
- Commit: `feat(books): support manual additions and dated completion`. Local on `main`; application publication remains pending.

### November 14, 2026 — Live first-reader walkthrough

- Completed an unfamiliar-reader walkthrough against the published platform, using the agent-browser exploratory-testing skill and an independently driven Chrome check for download/layout evidence. The [production review](../qa/first-reader-review-2026-11-14.md) records eight open findings: five high and three medium, with reproduction steps, expected improvements and local screenshot references.
- The owner authorized arranging test access. Existing accounts were not marked as test accounts and no reusable credentials were available, so a dedicated confirmed QA account was administratively provisioned. Existing users, passwords and personal records were not modified. Normal browser login was used; administrative provisioning does not verify public signup or email delivery.
- Live passes included Google Books search/selection, creation with a note, note editing and full reload, completed state and decimal score, goal persistence, filters/reset, JSON download, canceled/confirmed deletion, sign-out and signed-out library denial. The export matched only the isolated account and its one book/goal.
- Confirmed a core motivation gap: marking a book read without a reading year leaves annual progress unchanged without warning. Supplying the year restored the correct completed-book count, pages, score and goal progress. The arithmetic itself passed.
- Also recorded missing pre-registration notices/age guidance, password recovery, confirmation-resend guidance, deployed support/privacy contact, stable goal-save acknowledgement and manual-add coverage after no provider results.
- Four live authenticated views at 320/390/768/1440 px had no horizontal overflow or axe findings, and captured page exceptions were empty. Real phones, screen readers, email delivery and exhaustive cross-account/concurrency checks were outside this review. A canceled agent-browser download was contrasted with a successful independent browser download and excluded as a tool issue. Video was unavailable because ffmpeg was absent.
- Deleted the test book through the UI and removed the marked temporary account. Follow-up checks confirmed zero remaining QA accounts, books, goals or sessions, with the original account total restored. Removed temporary credentials/session/export files, deleted the dedicated credential profile and closed review browsers. Evidence is kept in the ignored `.local-reviews/` directory; the versioned report contains no real private values.
- This increment records findings and acceptance evidence; it does not change application behavior, provider settings, schema or deployments. Commit messages: `docs(qa): record the live first-reader review` and `docs(project): record authenticated acceptance results`.

### November 14, 2026 — Reading progress before the catalog

- Moved the dashboard from the end of the mobile catalog/narrow desktop sidebar to a full-width section before the books. A compact library heading leaves room for the annual goal, current-reading action and selected-year metrics.
- Added contextual encouragement grounded in actual completed readings, with clear no-goal and achieved/exceeded states. The next-reading action prefers a current book, then a pending book, then discovery, without automatically modifying any book.
- Installed and applied the official shadcn skill at the owner's request. Integrated reviewed source components with Tinteruna semantic colors, 48 px used controls, visible focus and reduced-motion behavior. Source provenance and MIT attribution are in [design decisions](../design/frontend-skills.md).
- Added goal-load retry, preserved edits on save errors, cancellation with focus restoration and protection against outdated year responses. Existing authenticated server actions, ownership checks and completed-only statistics remain unchanged.
- Verification passed 36 regression tests, TypeScript, production build and anonymous smoke checks. The dependency audit reported zero vulnerabilities. Browser checks of actual components with fixture boundaries covered 320/360/390/768/1024/1440 px, loading/save failures and retry, cancellation, out-of-order loads, empty libraries, absent/achieved/exceeded goals, long content, large values, zero scores, broken covers, short viewports and reduced motion. Axe and the scoped mechanical design detector returned zero findings. Live authenticated persistence remains unverified.
- No provider, database, production-routing or deployment changes are part of this increment. The earlier live canonical-domain redirect remains independent of these local changes.
- Commit sequence: `feat(ui): integrate branded shadcn reading controls`; `feat(dashboard): put reading progress before the catalog`; `docs(dashboard): record the mobile reading experience`.

### November 14, 2026 — One public Tinteruna origin

- Confirmed that `tinteruna.vercel.app` and `personal-biblioteca.vercel.app` are domains of the same project and production deployment. Both previously served the application independently, allowing separate browser sessions per origin. The callback already used the Tinteruna origin.
- Published **Canonical Tinteruna origin**, a narrowly scoped Vercel project-level 308 redirect from the legacy hostname to Tinteruna. Staged and reviewed the one-rule diff before promotion. Kept preview hosts, deployment protection, application code, provider settings and database unchanged.
- Passed 22 public HTTP assertions covering root/access/library/asset/callback routes, exact path and query preservation (including encoded and repeated parameters), HEAD/POST redirect responses on an inert path, no legacy session cookies, no redirect loops and preserved anonymous library/export denial on the primary origin.
- Recorded the configuration, verification procedure, browser-session transition and rollback in [deployment operations](../operations/deployment.md). Actual confirmation delivery and authenticated session migration were not exercised.
- Applied the Vercel domain, CLI and routing guidance; reviewed the existing Supabase callback boundary. No additional dependency or skill installation was required.
- Documentation commit: `docs(hosting): record the canonical Tinteruna origin`.

### November 10, 2026 — Public welcome and platform identity

- Replaced the anonymous root redirect with a public introduction, Tinteruna's reading-journal story, an interactive preview, real feature explanations and questions. Signed-in readers still enter their library.
- Added original magical-realism artwork: an open book becomes an Andean landscape and an ink river. Applied the identity across access, the library, empty states, notes, addition, errors and data controls.
- Reworked mobile and desktop navigation, current-reading continuation, labelled search and filters, password visibility, submission feedback and focused registration confirmation.
- Preserved existing book actions, decimal scores, note conflict handling, secure covers, session/ownership checks and private JSON export. No database migration, new product dependency or provider configuration change was introduced.
- Kept the public preview temporary and local to page memory. No save request, storage write or personal contact value is part of this welcome.
- Consulted Skill Issue again and installed reviewed, pinned Impeccable and community XSS guidance. Reused frontend, responsive and testing skills. See [design decisions and artwork prompt](../design/frontend-skills.md) for provenance and the reusable contract.
- Verification: 36 regression tests, TypeScript and production build, anonymous smoke checks, and browser checks of production public pages plus actual private components with fixture action boundaries. Four widths (360, 390, 768 and 1440 px), all reading states, filter/reset/sort, annual goals, note failure/retry, registration confirmation, literal markup rendering and preview privacy were checked. Axe reported zero findings in the checked views. Real account creation, authenticated persistence and export remain unverified against a live service.
- Exposure checks covered 86 versionable files and 43 built client resources, with no configured operator values or matching credential patterns found. Real private values were omitted from output. New commits use a project identity and a reserved `.invalid` email through per-command Git configuration; personal Git settings are unchanged. Existing historical exposure remains documented in the privacy readiness assessment; this increment does not rewrite history.
- Commit sequence: `feat(design): establish the illustrated Tinteruna identity`; `feat(home): introduce a public reading journal welcome`; `feat(auth): carry the literary identity through account access`; `feat(library): unify the private reading experience`; `docs(design): record identity decisions and verification`.

### November 10, 2026 — Repository documentation and privacy review

- Organized documentation under `project`, `operations`, `design`, `security` and `legal`, with a shared index.
- Retained root agent entry points and added the workflow for maintaining this progress record.
- Translated the email guide and internal legal drafts into English and repaired document references.
- Moved the original untracked handoff into the project documentation and marked it as historical context.
- Updated the main README to reflect the private export and current configuration.
- Reviewed versioned files and reachable Git history for configured operator values and credential patterns. Recorded historical contact/author exposure in [privacy readiness](../security/privacy-readiness.md).
- Removed local Supabase CLI state from version control while preserving local files and adding an ignore rule. Commit `b3742bd`, `chore(privacy): exclude local Supabase CLI metadata`.
- Documentation commit message, `docs(repo): organize English guides and platform progress`.
- Verification checked 24 local links across 11 Markdown files, the shared agent entry points and the installed Next.js managed block. The repository review covered versionable files and locally reachable Git history, with real values omitted from its output. Ignored operator configuration and local Supabase state were confirmed. Application behavior is covered by the previous increment's checks.

### November 10, 2026 — Mobile discovery, addition and private export

| Commit | Change |
| --- | --- |
| `f07ea73` | `feat(search): refine mobile edition discovery` |
| `b566493` | `feat(books): preserve notes through mobile book creation` |
| `99c8f1b` | `feat(privacy): add private account export and server contact settings` |
| `6475c3e` | `docs(launch): record skills and Colombia privacy readiness` |

Installed and applied the reviewed frontend-design, responsive-design and webapp-testing skills. Search sends confirmed queries to Google Books, presents edition metadata and preserves results when switching back from the form. Addition supports optional notes, decimal scores, manual cover URLs, duplicate-submit prevention and confirmation. The protected data page exports books, private writing, goals and account identity through owner-scoped server reads.

Verification passed 36 tests, TypeScript, the production build, anonymous smoke checks and a dependency audit with zero reported vulnerabilities. Playwright checked actual components in an isolated harness with fixture provider/save responses. Separate anonymous browser checks used the production build. Read-only Supabase inspection confirmed owner-scoped table policies and reviewed security advisories. The [readiness assessment](../security/privacy-readiness.md) records the scope and limitations.

## Next work

1. Complete the authenticated acceptance journeys for memories, page progress, discovery, goals, export and deletion; verify cross-account isolation with dedicated accounts.
2. Finish accessibility and physical-device acceptance for core keyboard/screen-reader journeys, contrast, zoom, reduced motion, touch and slow network.
3. Complete Colombia legal/operational review, assisted adolescent authorization, rights/closure handling, retention and tested backup/restore.
4. Confirm real confirmation/recovery email flows, valid CAPTCHA and replay behavior, plus remaining provider/security findings before broadening registration.
5. Have the copyright holder choose a license and contribution-rights terms before describing the repository as open source or accepting reusable contributions.
