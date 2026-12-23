# How AI was used in this project

**Tool:** Claude Code, for planning, writing code and documents, and running the tests.

I agreed the test cases and the design first, then had the framework built in small steps. The type check and the affected tests ran at each step. I reviewed the results and used follow-up prompts to widen the coverage and improve the design.

The prompts below are summarised, not copied word for word.

## Prompts, in order

| # | What I asked for | What came out of it |
|---|---|---|
| 1 | **Test cases before code.** Act as a senior QA engineer and write end-to-end cases for all six Sauce Demo users, covering login, products, cart, checkout, performance and layout. Use one fixed table format, with steps that can be automated directly. | A test case document with steps, data, expected results and priorities. Expected results were checked against the site's own code, and differences from the brief were written down. |
| 2 | **Clear coding rules.** Page objects, no locators in spec files, no fixed waits, saved sessions for every user, and a commit for each step. | The structure of the framework. ESLint enforces the rules on waits and locators. |
| 3 | **Wider coverage.** Treat checkout with an empty cart as a defect, check name and postal code formats, and test session expiry. | New cases that record five defects affecting the normal user. |
| 4 | **Reusable building blocks.** Components for anything used on several pages, and a base page that the others extend. | Four components, seven pages and `BasePage`. |
| 5 | **Parallel runs.** Several workers for the same user, each with its own session, and off by default. | The `PARALLEL_WORKERS` setting. 2 or more turns it on, and each worker keeps its own session. |
| 6 | **An independent review.** Act as a principal test engineer and audit the plan for sessions, structure, typing, reliability and CI. | Eight improvements, listed below. |
| 7 | **Fix the findings one at a time.** Show each fix first, then apply it. | Each fix was made and tested separately. |
| 8 | **Stronger login coverage.** After reviewing the list of cases, I prompted for more ways a login can go wrong. | Five more cases, bringing the total from 82 to 87. |

### Login cases added through prompts

Reviewing the finished list showed that login deserved deeper testing. These cases were added:

- wrong username with the right password
- wrong username and wrong password
- password only, with no username
- username in the wrong case, such as `STANDARD_USER`
- username with a space before or after it

### Improvements from the review

| Area | Improvement |
|---|---|
| Sessions | A saved session is renewed before the site's 10-minute limit |
| Steady runs | One worker by default |
| Known defects | Only the final check is marked as an expected failure, so a broken test cannot hide behind a known defect |
| Assertions | Checks retry until the page is ready, and no longer read it once |
| Code quality | ESLint and stricter TypeScript catch fixed waits, missing `await` and locators in specs |
| Error messages | An unexpected price gives a clear error |
| CI | A GitHub Actions workflow, started by hand |
| Timing | Limits are based on the site's fixed 5-second delay, so a slow connection matters less |

## The plan

This version is updated to match the finished framework.

### Goal

A maintainable UI test framework for saucedemo.com that covers all six users, including the faults that some of them have on purpose.

### Coverage

| User | Cases | Focus |
|---|---|---|
| `standard_user` | 40 | Login, session, products, cart, checkout and field rules |
| `locked_out_user` | 6 | Login and pages stay blocked |
| `problem_user` | 13 | Wrong images and links, sorting, cart and form faults |
| `performance_glitch_user` | 8 | Which steps are slow, and which are not |
| `error_user` | 9 | Errors when sorting, adding, removing and finishing an order |
| `visual_user` | 11 | Misplaced elements, a wrong image and random prices |
| **Total** | **87** | |

All cases are in [docs/TEST_CASES.md](docs/TEST_CASES.md).

### Design rules

- **Page objects:** locators and actions live in pages and components. Specs only call their methods and check results.
- **Flows:** steps that many tests need, such as reaching the checkout, are written once.
- **No fixed waits:** the framework uses Playwright's automatic waiting, retrying checks and waits for a specific element.
- **Sessions:** each user has a saved session. It is reused while it is valid, and renewed when 2 minutes or less are left.
- **Parallel runs:** off by default, and turned on by setting `PARALLEL_WORKERS` to 2 or more.
- **Independent tests:** every test has its own browser context and builds its own cart, so tests run alone and in any order.
- **Real defects:** the test describes the correct behaviour and is marked as an expected failure, so it shows when the site is fixed.
- **No secrets in Git:** the password, saved sessions and reports are ignored.

### Build order

1. Basic framework and the test case document
2. The eight improvements from the review, one at a time
3. Base page, components and pages
4. Tests for each user, one user at a time
5. Commands for each user, and the README

### How the work was checked

- The type check and lint pass.
- All 87 case IDs appear in the test list, as 110 tests.
- The last full run, on 2026-12-23, gave the expected result for all 110 tests.

### Next phase

More browsers, such as Firefox and WebKit.
