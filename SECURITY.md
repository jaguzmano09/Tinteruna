# Security policy

## Reporting a vulnerability

Please do not disclose a suspected vulnerability in a public issue, discussion or pull request. Use GitHub's private vulnerability reporting for this repository when it is enabled. Otherwise, use the security or privacy contact published on Tinteruna's official `/ayuda` page and include only the details needed to investigate.

Do not include passwords, access tokens, private reading records or another person's personal information in a report. If a secret may have been exposed, revoke or rotate it with the provider first; removing it from the latest commit does not remove it from Git history or existing clones.

The maintainers will acknowledge reports when practical, assess affected releases and coordinate a fix and disclosure with the reporter. No response-time guarantee or bug-bounty program is currently established.

## Supported versions

Security fixes are intended for the current `main` branch. No older release or deployment is currently covered by a published support window. Self-hosters are responsible for reviewing provider settings, applying migrations safely and keeping dependencies and secrets current.

## Security boundaries

Tinteruna stores private reading journals. Do not send real user records, production credentials or private provider configuration when reproducing an issue. See the [security and privacy documentation](docs/README.md) for the source-level architecture and operational gates. Those documents do not replace a review of the settings in an individual deployment.
