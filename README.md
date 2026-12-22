# SauceDemo UI tests

Playwright + TypeScript tests for https://www.saucedemo.com/.

## Setup

Requires Node.js 18 or newer.

    npm ci
    npx playwright install chromium
    cp .env.example .env

Open `.env` and set `SAUCE_PASSWORD` to the password shown on the site's login page.

## Run

| Command | What it does |
|---|---|
| `npm test` | All tests, headless |
| `npm run test:headed` | With a visible browser |
| `npm run test:ui` | Playwright UI mode |
| `npm run test:smoke` | Tests tagged `@smoke` |
| `npm run report` | Opens the last HTML report |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint: no hard waits, no missing `await`, no locators in specs |

## Structure

    src/config      environment settings
    src/pages       page objects
    src/components  shared page parts (header)
    src/fixtures    injects page objects into tests
    src/data        test data
    tests           specs and the login setup

## Design

- **Page objects with fixtures:** tests state behaviour, locators stay in one place.
- **Locators:** `data-test` attributes first, then accessible roles.
- **Waits:** Playwright auto-waiting and retrying assertions, no fixed sleeps.
- **Login:** `auth.setup.ts` signs in once and the other tests reuse the session.
- **Config:** URL and password come from `.env`, which is not committed.
- **Reporting:** HTML and JUnit reports; trace, screenshot and video kept on failure.

## CI

GitHub Actions runs lint, the type check and all tests on every push, and keeps the HTML report.
It needs a repository secret named `SAUCE_PASSWORD` (Settings > Secrets and variables > Actions).

## Coverage

The full test case list is in [docs/TEST_CASES.md](docs/TEST_CASES.md).

Login and logout, product listing and sorting, cart, and checkout including required fields.
