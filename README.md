# SauceDemo UI tests

Playwright + TypeScript tests for https://www.saucedemo.com/, covering all six of its users.

## Setup

Requires Node.js 20 or newer.

    npm ci
    npx playwright install chromium
    cp .env.example .env

Open `.env` and set `SAUCE_PASSWORD` to the password shown on the site's login page.

## Run

| Command | What it does |
|---|---|
| `npm test` | All tests |
| `npm run test:standard` | `standard_user` only |
| `npm run test:locked-out` | `locked_out_user` only |
| `npm run test:problem` | `problem_user` only |
| `npm run test:performance` | `performance_glitch_user` only |
| `npm run test:error` | `error_user` only |
| `npm run test:visual` | `visual_user` only |
| `npm run test:smoke` | Tests tagged `@smoke` |
| `npm run test:headed` | All tests with a visible browser |
| `npm run test:ui` | Playwright UI mode |
| `npm run report` | Opens the last HTML report |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint: no hard waits, no missing `await`, no locators in specs |

## Test cases

[docs/TEST_CASES.md](docs/TEST_CASES.md) lists all 87 cases. Each test title starts with its case ID.

Tests for `problem_user`, `performance_glitch_user`, `error_user` and `visual_user` pass when that user's intended bugs are present.

### Known defects

These affect the normal user. Their tests describe the correct behaviour and are marked as expected failures, so the run stays green. When the site is fixed, Playwright reports the test as unexpectedly passing.

| Case | Defect |
|---|---|
| TC_STD_26 | Checkout starts with an empty cart |
| TC_STD_27 | An empty order for $0.00 can be completed |
| TC_STD_29 | First Name accepts digits, symbols and spaces only |
| TC_STD_30 | Last Name accepts digits, symbols and spaces only |
| TC_STD_32 | Postal code accepts symbols and spaces only |

The site publishes no format rules. The rules behind cases 29, 30 and 32 are our own and are written down in the test case document.

## Structure

    src/config      environment, performance limits
    src/data        users, products, checkout data, messages
    src/pages       page objects, all extending BasePage
    src/components  parts used on several pages
    src/flows       steps shared by many tests
    src/support     sessions, timing, prices, positions
    src/fixtures    gives tests their page objects and session
    tests           one folder per user
    docs            test cases

## Design

- **Page objects:** locators and actions live in `src/pages` and `src/components`. Specs contain no locators, and ESLint enforces this.
- **Users:** all tests run in one Playwright project. Each spec file names its user with `test.use({ user })`; the default is `standard_user`.
- **Sessions:** before each test, a fixture loads the user's saved session from `.auth/<user>.json` through `storageState`. It signs in only when there is no session yet, or when 2 minutes or less are left of the site's 10-minute limit. Tests that check signing in start signed out.
- **Waits:** Playwright's auto-waiting, retrying assertions and waits for a specific condition. No fixed sleeps.
- **Independence:** every test has its own browser context and builds its own cart, so tests can run alone and in any order.
- **Workers:** one worker by default.
- **Reports:** HTML and JUnit. Trace, screenshot and video are kept for failed tests.
- **Browser:** Chromium only for now.

## CI

The GitHub Actions workflow runs lint, the type check and all tests, and keeps the HTML report. It is started by hand for now, from the Actions tab. It needs a repository secret named `SAUCE_PASSWORD` (Settings > Secrets and variables > Actions).
