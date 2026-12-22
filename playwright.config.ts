import { defineConfig, devices } from '@playwright/test';
import { env, sessionPath, TEST_ID_ATTRIBUTE } from './src/config/env';
import { userProjects } from './src/config/projects';
import { users } from './src/data/users';
import type { TestOptions } from './src/fixtures/test';

export default defineConfig<TestOptions>({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: env.isCI,
  retries: env.isCI ? 1 : 0,
  workers: 1,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
  ],
  use: {
    ...devices['Desktop Chrome'],
    baseURL: env.baseUrl,
    testIdAttribute: TEST_ID_ATTRIBUTE,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'locked-out', testDir: './tests/locked-out', use: { user: users.lockedOut } },
    ...userProjects.flatMap(({ name, user, timeout, expectTimeout }) => [
      { name: `setup:${name}`, testMatch: /auth\.setup\.ts/, use: { user } },
      {
        name,
        testDir: `./tests/${name}`,
        use: { user, storageState: sessionPath(user) },
        dependencies: [`setup:${name}`],
        ...(timeout && { timeout }),
        ...(expectTimeout && { expect: { timeout: expectTimeout } }),
      },
    ]),
  ],
});
