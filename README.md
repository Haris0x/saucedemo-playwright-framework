# SauceDemo UI test framework

Automated UI tests for [saucedemo.com](https://www.saucedemo.com/), a practice shop with six users that each behave differently. Built with Playwright and TypeScript.

| | |
|---|---|
| **Coverage** | 87 test cases, run as 110 tests, for all six users |
| **Last full run** | 110 of 110 as expected, on 2026-12-23. See the [result](#result-of-a-full-run). |
| **Run time** | About 5 minutes with one worker, or 2 and a half with two |
| **Browser** | Chromium |

**Contents:** [Quick start](#quick-start) · [Running tests](#running-tests) · [Reports](#reports) · [Test coverage](#test-coverage) · [Known defects](#known-defects) · [Project structure](#project-structure) · [How it works](#how-it-works) · [Adding tests](#adding-tests) · [CI](#ci) · [Troubleshooting](#troubleshooting) · [Limits and next steps](#limits-and-next-steps)

## Tools

| Tool | Why it is used |
|---|---|
| [Playwright Test](https://playwright.dev/) | Waits for elements automatically, and includes the test runner, reports and traces |
| TypeScript (strict) | Catches many mistakes before a test runs |
| ESLint | Enforces the framework's own rules: no fixed waits, no locators in specs, no missing `await` |
| dotenv | Keeps the password out of the code |

## Quick start

You need [Node.js](https://nodejs.org/) 20 or newer.

```bash
git clone https://github.com/Haris0x/saucedemo-playwright-framework.git
cd saucedemo-playwright-framework
npm ci
npx playwright install chromium
cp .env.example .env
```

Open `.env` and set `SAUCE_PASSWORD` to the password shown on the site's login page. Then check that everything works:

```bash
npm run test:smoke
```

This runs 8 tests in about 15 seconds.

### Settings

| Variable | Needed | Meaning |
|---|---|---|
| `SAUCE_PASSWORD` | Yes | The password shared by all users. Git ignores `.env`. |
| `BASE_URL` | No | The site to test. The default is `https://www.saucedemo.com`. |
| `PARALLEL_WORKERS` | No | How many tests run at once. Off by default. See [Parallel runs](#parallel-runs). |

## Running tests

| Command | What it runs |
|---|---|
| `npm test` | All tests |
| `npm run test:smoke` | The most important tests, tagged `@smoke` |
| `npm run test:standard` | `standard_user` only |
| `npm run test:locked-out` | `locked_out_user` only |
| `npm run test:problem` | `problem_user` only |
| `npm run test:performance` | `performance_glitch_user` only |
| `npm run test:error` | `error_user` only |
| `npm run test:visual` | `visual_user` only |
| `npm run test:headed` | All tests, with a visible browser |
| `npm run test:ui` | Playwright's UI mode |

**One file or one case:**

```bash
npx playwright test tests/standard/checkout.spec.ts --headed
npx playwright test --grep TC_STD_23
```

**In VS Code:** install the **Playwright Test for VSCode** extension, open the **Testing** panel, and click the play button next to a file or test. Tick **Show browser** to watch it run. With that ticked, the extension always uses one worker.

### Parallel runs

Tests run one at a time unless `PARALLEL_WORKERS` is set in `.env`:

| `PARALLEL_WORKERS` | Result |
|---|---|
| Missing, empty, `0`, `1` or not a whole number | Off: one worker |
| `2` or more | On: that many workers |

- `fullyParallel: true` in `playwright.config.ts` lets tests from the same file run on different workers. It has no effect with one worker.
- Each worker signs in once and keeps its own session, such as `.auth/standard_user/worker-0.json`.
- Each `performance_glitch_user` file stays on one worker, to protect its timings.
- For a single run, `--workers=2` on the command line does the same.

**Code checks:**

| Command | What it checks |
|---|---|
| `npm run typecheck` | TypeScript errors |
| `npm run lint` | The code rules listed under [Tools](#tools) |

## Reports

| Output | Where |
|---|---|
| HTML report | `playwright-report/`. Open it with `npm run report`. |
| JUnit file, for CI tools | `test-results/junit.xml` |
| Trace, screenshot and video | Kept for failed tests, and shown in the HTML report |

### Result of a full run

Run on 2026-12-23 with two workers, in 2.4 minutes. All 110 tests gave the expected result.

| User | Tests | As expected | Not as expected |
|---|---|---|---|
| `standard_user` | 49 | 49 | 0 |
| `locked_out_user` | 6 | 6 | 0 |
| `problem_user` | 19 | 19 | 0 |
| `performance_glitch_user` | 10 | 10 | 0 |
| `error_user` | 15 | 15 | 0 |
| `visual_user` | 11 | 11 | 0 |
| **Total** | **110** | **110** | **0** |

![Playwright report of the full run](docs/test-report.png)

The full report is in [docs/test-report](docs/test-report). GitHub shows HTML files as code, so clone or download the repository and open `docs/test-report/index.html` in a browser. The password and local folder paths are masked in it.

**Red crosses in the report:** 10 of the `standard_user` tests show a red cross and an error when you open them, although they count as passed. This is expected. They cover the site's [known defects](#known-defects), and each one has a "Known defect" note.

## Test coverage

| User | Cases | Tests | What is checked |
|---|---|---|---|
| `standard_user` | 40 | 49 | Login, session, products, sorting, cart, checkout and field rules |
| `locked_out_user` | 6 | 6 | Login is blocked, and pages stay blocked afterwards |
| `problem_user` | 13 | 19 | Wrong images and links, sorting, cart and checkout form faults |
| `performance_glitch_user` | 8 | 10 | Which steps are slow, and that the others are not |
| `error_user` | 9 | 15 | Errors when sorting, adding, removing and finishing an order |
| `visual_user` | 11 | 11 | Misplaced elements, a wrong image and random prices |
| **Total** | **87** | **110** | |

There are more tests than cases because some cases run several times with different data.

[docs/TEST_CASES.md](docs/TEST_CASES.md) has the steps, data and expected result for every case. Each test title starts with its case ID, so a result is easy to trace back.

**The last four users have faults on purpose.** Their tests pass when the intended fault is present, and fail if it changes or disappears.

## Known defects

These affect the normal user, `standard_user`:

| Case | Defect |
|---|---|
| TC_STD_26 | Checkout starts with an empty cart |
| TC_STD_27 | An empty order for $0.00 can be completed |
| TC_STD_29 | First Name accepts digits, symbols and spaces only |
| TC_STD_30 | Last Name accepts digits, symbols and spaces only |
| TC_STD_32 | Postal code accepts symbols and spaces only |

Their 10 tests describe the correct behaviour and are marked as expected failures with `test.fail()`. The run stays green while the defects exist. When the site is fixed, Playwright reports those tests as unexpectedly passing, which shows that the mark can be removed.

The site publishes no format rules. The rules behind cases 29, 30 and 32 are our own, and are written down in the test case document.

## Project structure

```
├── tests/                 one folder per user
│   ├── standard/          login, session, products, cart, checkout, checkout rules
│   ├── locked-out/
│   ├── problem/
│   ├── performance/
│   ├── error/
│   └── visual/
├── src/
│   ├── pages/             one class per page, all extending BasePage
│   ├── components/        parts used on several pages: header, menu, product, error message
│   ├── flows/             steps shared by many tests: CheckoutFlow
│   ├── fixtures/          gives each test its page objects and a signed-in session
│   ├── support/           saved sessions, timing, prices, element positions
│   ├── data/              users, products, checkout data, expected messages
│   └── config/            environment settings and performance limits
├── docs/
│   ├── TEST_CASES.md      all 87 test cases
│   └── test-report/       HTML report of a full run
├── playwright.config.ts
└── eslint.config.mjs
```

## How it works

A test reads like the steps a person would take. The details are kept in the layers below it:

```mermaid
flowchart LR
    Spec[Spec file] --> Fixture[Fixtures]
    Fixture --> Session[Saved session]
    Fixture --> Flow[Checkout flow]
    Fixture --> Page[Page objects]
    Flow --> Page
    Page --> Component[Components]
```

### Page objects

Locators and actions live in `src/pages` and `src/components`. When the site changes, only one file needs an update. Specs contain no locators, and ESLint reports an error if one is added.

Every page extends `BasePage` and names a **landmark**: an element that is visible only once that page has loaded. `waitUntilLoaded()` waits for it.

### Flows

`CheckoutFlow` takes a test from the Products page to the cart, the information page or the overview. Tests that need a later step don't repeat the earlier ones.

### Users and sessions

All tests run in one Playwright project. A spec file names its user with `test.use({ user })`, and the default is `standard_user`.

The site ends a session 10 minutes after sign-in. Before each test, a fixture looks at the user's saved session in `.auth` and chooses what to do:

| Saved session | Action |
|---|---|
| More than 2 minutes left | Use it, with no login |
| 2 minutes or less left | Sign in again and save a new session |
| None yet | Sign in and save the session |

This is a fixture and not a `beforeAll`, because it has to be checked before every test. A `beforeAll` runs once at the start of a file, so it would miss a session that runs out partway through. Tests that check the login itself start signed out.

### Waits

There are no fixed waits, and ESLint blocks them. The framework relies on:

- Playwright's automatic waiting before each action
- assertions that retry until they pass or time out
- waiting for a page's landmark to be visible

### Independent tests

Every test gets its own browser context and builds its own cart, so tests can run alone and in any order.

## Adding tests

**A new test** gets its page objects from the fixtures. It needs no login step:

```ts
import { customer } from '../../src/data/checkout';
import { products } from '../../src/data/products';
import { expect, test } from '../../src/fixtures/test';

test('TC_STD_41 overview shows the chosen product', async ({ checkoutFlow, overviewPage }) => {
  await checkoutFlow.toOverview(customer, products.backpack);
  await expect(overviewPage.itemNames).toHaveText([products.backpack.name]);
});
```

**For another user,** add this below the imports:

```ts
test.use({ user: users.problem });
```

**A new page:** create a class in `src/pages` that extends `BasePage`, set its `path` and `landmark`, and add it to `src/fixtures/test.ts`.

**Before you commit:** add the case to `docs/TEST_CASES.md`, then run `npm run lint`, `npm run typecheck` and the tests.

## CI

The GitHub Actions workflow in `.github/workflows/tests.yml` runs lint, the type check and all tests, and keeps the HTML report. In CI, a failed test is tried once more.

It is started by hand for now:

1. Add a repository secret named `SAUCE_PASSWORD` under **Settings > Secrets and variables > Actions**.
2. Open the **Actions** tab, choose **tests**, and click **Run workflow**.

## Troubleshooting

| Problem | What to do |
|---|---|
| `SAUCE_PASSWORD is not set` | Copy `.env.example` to `.env` and fill in the password |
| `Executable doesn't exist` | Run `npx playwright install chromium` |
| Many tests fail while signing in | Check that the site opens and the password is correct, delete the `.auth` folder, and run again |
| A test marked as a known defect "passed unexpectedly" | The site may have been fixed. Check it, then remove the `test.fail()` line. |

## Limits and next steps

- **Browsers:** Chromium only. Firefox and WebKit can be added as projects in `playwright.config.ts`.
- **Parallel runs:** off by default, to keep runs steady on a shared practice site.
- **Public site:** results depend on saucedemo.com being available and unchanged.

## Use of AI

This project was built with AI-assisted coding. [PROMPTS.md](PROMPTS.md) lists the tool, the prompts in summary, and the plan.
