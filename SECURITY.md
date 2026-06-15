# Security Policy

## Supported Versions

This is a test automation framework. Security patches are applied to the latest version on the `main` branch.

| Version | Supported |
|---------|-----------|
| Latest (`main`) | ✅ |
| Older commits | ❌ |

## Reporting a Vulnerability

If you discover a security vulnerability in this repository, please **do not** open a public GitHub issue.

Instead, report it privately by:

1. Navigating to the **Security** tab of this repository on GitHub.
2. Clicking **"Report a vulnerability"** to open a private advisory.
3. Providing a clear description, reproduction steps, and potential impact.

You can expect an initial response within **72 hours** and a resolution or status update within **7 days**.

## Security Best Practices for Contributors

- **Never commit real credentials.** Copy `.env.example` to `.env` and keep `.env` out of version control (it is already listed in `.gitignore`).
- **Use GitHub Secrets** for all sensitive values in CI/CD (`TEST_BASE_URL`, `STUDENT_EMAIL`, `STUDENT_PASSWORD`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`).
- **Keep dependencies up to date.** Dependabot is configured to open pull requests for outdated npm packages automatically.
- **Run `npm audit`** before opening a pull request to check for known vulnerabilities in dependencies.
- **Do not hard-code secrets** in test data files, page objects, or configuration files.

## Dependency Security

Automated dependency updates are managed by [Dependabot](.github/dependabot.yml). Security advisories for npm packages are monitored continuously through GitHub's built-in dependency graph and advisory database.

To manually audit dependencies:

```bash
cd browser-testing-playwright
npm audit
npm audit fix   # auto-fix non-breaking patches
```
