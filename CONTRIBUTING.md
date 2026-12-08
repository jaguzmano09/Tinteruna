# Contributing to Tinteruna

Thank you for considering a contribution. Tinteruna is a Spanish-language, private-by-default reading journal. Contributions should preserve reader privacy, account isolation, mobile usability and the existing literary identity.

## Before you start

- Read the [README](README.md), [documentation index](docs/README.md) and [current roadmap](docs/project/launch-roadmap.md).
- For UI changes, preserve Spanish product copy, responsive layouts, keyboard access and reduced-motion behavior.
- For data or authentication changes, review the relevant security and operations guides. Keep authorization on the server and preserve row-level security.
- Open an issue or discussion before a large change so its impact on privacy, schema and product direction can be reviewed.

## Development

Requirements: Node.js 22.18 or newer and npm. Authenticated features need a Supabase project. Use your own development project and test accounts; never use production credentials or another person's records.

```bash
npm ci
cp .env.example .env.local
# Set only development project values in .env.local
npm run dev
```

Run the checks relevant to your change before submitting:

```bash
npm test
npm run typecheck
npm run build
npm run test:smoke
```

Do not commit `.env.local`, provider tokens, database dumps, browser sessions, private user records or generated local evidence. Do not put privileged Supabase keys in the application. Database migrations must be additive where practical, reviewed for existing data, and accompanied by ownership/RLS coverage.

## Changes and pull requests

Use a fork and a focused branch for external contributions. Keep each pull request narrow and explain:

- The user-facing or security problem addressed.
- The behavior changed and any migration or configuration required.
- The checks run and any checks that still need a real provider or device.
- Privacy, accessibility, mobile and rollback considerations where relevant.

Use clear commit messages; Conventional Commits are welcome. Do not include screenshots or logs containing real account details. Maintainers may request changes or close work that weakens authorization, exposes private data, adds paid services without a product decision, or conflicts with the roadmap.

## License status

The copyright holder has not selected a license yet. Do not assume that submitting a contribution grants general reuse rights or that the repository's public visibility permits copying its code or artwork. The project needs an explicit license and contribution-rights decision before accepting contributions under an open-source license.
