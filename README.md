# playwright-browser-automation-tests

Fast, reliable browser testing using Playwright and TypeScript.

## Setup

```bash
cd browser-testing-playwright
npm install
npx playwright install
```

Copy `.env.example` to `.env` and update credentials if needed:

```bash
cp .env.example .env
```

## Running Tests

| Command | Description |
|---|---|
| `npm test` | Run all tests (headless) |
| `npm run test:headed` | Run all tests with browser visible |
| `npm run report` | Open the last HTML report |

To run a specific browser only:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

## Project Structure

```
browser-testing-playwright/
├── pages/              # Page Object Model classes
│   ├── LoginPage.ts
│   ├── HomePage.ts
│   ├── CartPage.ts
│   ├── CheckoutPage.ts
│   └── ProductPage.ts
├── tests/              # Test specs
│   ├── login.spec.ts
│   ├── search.spec.ts
│   ├── checkout.spec.ts
│   ├── cart.spec.ts
│   ├── admin.spec.ts
│   └── logout.spec.ts
├── test-data/          # JSON test data
│   ├── users.json
│   └── products.json
├── utils/              # Helper utilities
│   └── helpers.ts
├── fixtures.ts         # Shared Playwright fixtures
├── global-setup.ts     # One-time auth setup
├── playwright.config.ts
└── .env.example        # Environment variable template
```

## CI/CD

Tests run automatically on every push and pull request via GitHub Actions.
The HTML report is uploaded as an artifact after each run.

