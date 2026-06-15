# browser-testing-playwright

Playwright browser automation test suite using the Page Object Model pattern.

## Setup

```bash
npm install
npx playwright install
```

## Running Tests

```bash
npm test              # run all tests headless
npm run test:headed   # run all tests with browser visible
npm run report        # open the HTML report
```

## Structure

```
browser-testing-playwright/
├── tests/
│   ├── login.spec.ts
│   ├── search.spec.ts
│   └── checkout.spec.ts
├── pages/
│   ├── LoginPage.ts
│   └── HomePage.ts
├── test-data/
│   └── users.json
├── playwright.config.ts
├── package.json
├── .gitignore
└── README.md
```
