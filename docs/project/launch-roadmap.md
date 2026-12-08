# Launch roadmap

Read [progress](progress.md) for evidence and publication status before starting. The initial market is Colombia. Keep the reading journal private by default, avoid paid provider features without an explicit decision, and preserve existing user records.

## Current status

The book-memory work is implemented: readers can keep an opinion, a memorable scene, saved quotations and dated reading moments. The detail page presents these as private memories and lets readers update them separately from book facts. Existing records are preserved; there is no automatic conversion of older free-form notes. Authenticated acceptance for every memory journey and physical-device review still need evidence.

The recent implementation increments below are on `main` and recorded in [progress](progress.md). A successful build or a local browser check is not proof of production acceptance. The current project has a production CAPTCHA configuration; replay handling and broader launch controls retain separate verification gates.

## Ordered priorities and remaining acceptance

| Priority | Outcome | Acceptance evidence |
| --- | --- | --- |
| 1. Return feels personal | **Implemented in code.** Private yearly memory review, personal shelves and optional, non-streak reflection. | Confirm the authenticated return journey, export and deletion with an isolated account. Keep reminders opt-in. |
| 2. Reading record | **Implemented in code.** Editable page totals/progress, dated private moments, opinion, memorable scene and quotations. | Confirm save/reload/export/delete and conflict handling in an authenticated session. Preserve existing user notes. |
| 3. Discovery | **Implemented in code.** Explainable private suggestions, selected-edition duplicate check and three editorial library paths. | Confirm results against real saved records and review keyboard, screen-reader and mobile behavior. |
| 4. Everyday accessibility | **First slice implemented.** Library loading has an announced status and decorative placeholders; card movement respects reduced-motion settings. | Review core keyboard and screen-reader journeys, contrast, text zoom, slow network, touch and physical devices. |
| 5. Colombia launch trust | **Partially implemented.** Guided access, CAPTCHA/attempt controls, privacy notices, export and operator contact configuration exist. | Complete legal/operational review, adolescent authorization process, retention, account closure, backup/restore drill, valid CAPTCHA/replay evidence and real confirmation/recovery email checks. No adolescent self-registration should be treated as approved based on interface code alone. |
| 6. Open-source readiness | **Contributor and security documentation are in place; the license is pending.** | The copyright holder must choose and publish a license before the project can grant open-source reuse rights. Keep credentials, user data, private contact values and provider access in ignored or private settings. |

Implement each row in small commits on `main`. Update [progress](progress.md) with actual verification, unresolved work and publication state. The [first-reader review](../qa/first-reader-review-2026-11-14.md), [security roadmap](../security/hardening-roadmap.md) and [deployment guide](../operations/deployment.md) contain earlier evidence and operational gates. Do not infer production acceptance from a successful build.
