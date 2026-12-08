# Launch roadmap

Read [progress](progress.md) for evidence and publication status before starting. The initial market is Colombia. Keep the reading journal private by default, avoid paid provider features without an explicit decision, and preserve existing user records.

## Current starting point: finish the book memory

The book record now has three separate private memories: `resumen_analisis` for the reader's personal opinion, `escena_memorable` for the scene that stayed with them, and `citas_destacadas` for memorable lines. The scene column is optional; old books retain their existing values. The detail view invites owners of empty historical records to add memories. Check the real authenticated save, reload, export and mobile flows before treating this milestone as accepted. Do not convert old free-form notes automatically.

## Ordered work after the book memory

| Priority | Outcome | Acceptance evidence |
| --- | --- | --- |
| 1. Return feels personal | Private reading capsule, yearly review, optional gentle rituals and intentional shelves | A reader can revisit dated memories and export/delete them; reminders require opt-in; no streak penalties. |
| 2. Reading record | Clear states, optional progress, memories during and after reading | Page marker and dated private moments are implemented; authenticated save/revisit/export, keyboard and mobile acceptance remain pending. Status changes must not rewrite older moments. |
| 3. Discovery | Useful filters, explainable library-based suggestions, editorial paths and previewed import | Private pending-book suggestions explain their source. Selected Google Books editions are previewed and checked against the owner's existing provider IDs before saving, backed by a database unique index. Three editorial catalog paths are implemented. Authenticated keyboard/mobile and real saved-record acceptance remain. |
| 4. Everyday accessibility | Keyboard, screen reader, contrast, reduced motion, text sizing, clear loading and error states | Library route loading now has a status message and decorative placeholders; book-card movement respects reduced-motion preference. Core journeys still need manual and automated checks at 320–1440 px, with slow-network, text zoom and touch checks. |
| 5. Colombia launch trust | Registration, recovery, export, closure, backup/restore and adolescent operating rules | End-to-end evidence for real users, verified recovery/restore and legal review; no claim of teen self-registration before authorization is operational. |

Implement each row in small commits on `main`. Update [progress](progress.md) with actual verification, unresolved work and publication state. The [first-reader review](../qa/first-reader-review-2026-11-14.md), [security roadmap](../security/hardening-roadmap.md) and [deployment guide](../operations/deployment.md) contain earlier evidence and operational gates. Do not infer production acceptance from a successful build.
