# 🎭 Playwright Browser Automation Framework

> **"This framework can reduce manual testing time by up to 80% and integrates directly into CI/CD pipelines."**

[![Playwright Tests](https://github.com/PetreCostin/playwright-browser-automation-tests/actions/workflows/playwright.yml/badge.svg)](https://github.com/PetreCostin/playwright-browser-automation-tests/actions/workflows/playwright.yml)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Playwright](https://img.shields.io/badge/Playwright-1.60+-green?logo=playwright)](https://playwright.dev/)
[![Docker](https://img.shields.io/badge/Docker-ready-blue?logo=docker)](./browser-testing-playwright/Dockerfile)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

A **production-ready**, enterprise-grade browser test automation suite built with [Playwright](https://playwright.dev/) and TypeScript. Covers Chrome, Firefox, Safari and mobile viewports in parallel — with HTML and Allure reports, Docker support, and a zero-config GitHub Actions CI/CD pipeline.

🌐 **[Live landing page →](https://petrecostin.github.io/playwright-browser-automation-tests/)**

---

## ✨ Features

| Feature | Details |
|---|---|
| 🌐 **Cross-browser** | Chromium, Firefox, WebKit (Safari), Pixel 5, iPhone 13 |
| ⚡ **Parallel execution** | 4-shard CI pipeline · multi-worker local runs |
| 🏗️ **Page Object Model** | Clean, maintainable POM architecture |
| 🔄 **CI/CD** | GitHub Actions — runs on every push and PR |
| 📊 **Rich reports** | Playwright HTML report + Allure dashboard |
| 🎥 **Failure artifacts** | Screenshot, video and trace on every failing test |
| 🐳 **Docker** | `docker compose up` — identical env everywhere |
| 🔐 **Auth management** | Global setup saves session state; no repeated logins |
| 📦 **TypeScript** | Full type safety throughout pages, fixtures and tests |
| 🌿 **dotenv** | `.env` file loaded automatically in every run |

---

## 📐 Architecture

```
browser-testing-playwright/
├── pages/                  # Page Object Model classes
│   ├── LoginPage.ts        #   Login form interactions
│   ├── HomePage.ts         #   Search, navigation, add-to-cart
│   ├── CartPage.ts         #   Cart management and verification
│   ├── CheckoutPage.ts     #   Shipping, payment, order confirmation
│   └── ProductPage.ts      #   Product detail interactions
├── tests/                  # Test specifications (feature-grouped)
│   ├── login.spec.ts
│   ├── cart.spec.ts
│   ├── checkout.spec.ts
│   ├── search.spec.ts
│   ├── admin.spec.ts
│   └── logout.spec.ts
├── test-data/              # Centralised JSON test data
│   ├── users.json
│   └── products.json
├── utils/                  # Shared helpers and constants
│   ├── helpers.ts
│   └── constants.ts
├── fixtures.ts             # Playwright fixtures (dependency injection)
├── global-setup.ts         # One-time auth state setup
├── playwright.config.ts    # Projects, reporters, parallelism
└── Dockerfile              # Containerised test runner
```

**Data flows:**
```
.env → playwright.config.ts → global-setup.ts (auth) → fixtures.ts → tests/ → pages/
```

---

## 🚀 Installation

### Prerequisites

- Node.js 18+
- npm 9+
- (Optional) Docker and Docker Compose

### Local setup

```bash
# 1. Clone
git clone https://github.com/PetreCostin/playwright-browser-automation-tests.git
cd playwright-browser-automation-tests/browser-testing-playwright

# 2. Install dependencies and Playwright browsers
npm install
npx playwright install

# 3. Configure environment
cp .env.example .env
# Edit .env with your application's credentials
```

### Docker setup

```bash
# From the repository root
cp browser-testing-playwright/.env.example .env
# Edit .env, then:
docker compose up --build
```

Reports are written to `browser-testing-playwright/playwright-report/` and `allure-report/`.

---

## 🧪 Running Tests

| Command | Description |
|---|---|
| `npm test` | Run all tests on all browsers (headless) |
| `npm run test:headed` | Run with the browser visible |
| `npm run test:chromium` | Chromium only |
| `npm run test:firefox` | Firefox only |
| `npm run test:webkit` | WebKit / Safari only |
| `npm run test:mobile` | Mobile Chrome + Mobile Safari |
| `npm run report` | Open the last Playwright HTML report |
| `npm run report:allure` | Generate and open Allure report |

### Run a specific test file

```bash
npx playwright test tests/login.spec.ts
```

### Run with sharding (simulate CI locally)

```bash
npx playwright test --shard=1/4   # shard 1 of 4
npx playwright test --shard=2/4
```

---

## 🔄 CI/CD Pipeline

Tests run automatically on every **push** and **pull request** via GitHub Actions.

### Pipeline overview

```
Push / PR
    │
    ├─ Shard 1/4 ─┐
    ├─ Shard 2/4 ─┤  (run in parallel)
    ├─ Shard 3/4 ─┤  Chromium + Firefox + Safari per shard
    └─ Shard 4/4 ─┘
          │
    Merge Reports job
          │
    ├─ HTML report artifact (30 days)
    └─ Allure report artifact (30 days)
```

### Required GitHub Secrets

Add these under **Settings → Secrets → Actions**:

| Secret | Description |
|---|---|
| `TEST_BASE_URL` | Base URL of the application under test |
| `STUDENT_EMAIL` | Test user email |
| `STUDENT_PASSWORD` | Test user password |
| `ADMIN_EMAIL` | Admin user email |
| `ADMIN_PASSWORD` | Admin user password |

If secrets are not set, the workflow falls back to the example values from `.env.example`.

---

## 📊 Test Reports

### Playwright HTML Report

Generated automatically after every run. Open locally:

```bash
npm run report
```

Artifacts are uploaded to GitHub Actions and retained for 30 days.

### Allure Report

```bash
npm run report:allure        # generate + open
npm run report:allure:generate  # generate only
```

---

## 🐳 Docker

```bash
# Build the image
docker build -t playwright-tests ./browser-testing-playwright

# Run all tests
docker run --rm \
  -v "$(pwd)/browser-testing-playwright/playwright-report:/app/playwright-report" \
  -v "$(pwd)/browser-testing-playwright/test-results:/app/test-results" \
  playwright-tests

# Or use Compose (handles env vars and volumes automatically)
docker compose up --build
```

---

## 💼 Business Value

| Metric | Impact |
|---|---|
| Manual testing time | **−80%** with automated regression |
| CI pipeline speed | **4× faster** via parallel sharding |
| Browser coverage | **100%** — Chrome, Firefox, Safari + mobile |
| Bug escape rate | Bugs caught in CI, not production |
| Onboarding time | New engineers productive in **< 1 hour** |

This framework is ideal for:

- **SaaS companies** — protect every feature on every release
- **E-commerce platforms** — end-to-end checkout coverage
- **Web agencies** — repeatable QA across client projects
- **Startups** — professional QA without a dedicated team
- **QA consulting firms** — a reusable, extensible foundation

---

## 📄 License

[MIT](./LICENSE) — free to use, extend, and adapt.

