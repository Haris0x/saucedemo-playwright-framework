import path from 'node:path';
import dotenv from 'dotenv';
import type { Username } from '../data/users';

const root = path.resolve(__dirname, '../..');

dotenv.config({ path: path.join(root, '.env'), quiet: true });

/** The attribute that getByTestId looks for on the site. */
export const TEST_ID_ATTRIBUTE = 'data-test';

/** With parallel workers, each worker has its own file for the user. */
export function sessionPath(user: Username, worker?: number): string {
  const file = worker === undefined ? `${user}.json` : path.join(user, `worker-${worker}.json`);
  return path.join(root, '.auth', file);
}

/** Parallel running is off unless PARALLEL_WORKERS is a whole number of 2 or more. */
function workerCount(): number {
  const value = Number(process.env.PARALLEL_WORKERS);
  return Number.isInteger(value) && value >= 2 ? value : 1;
}

export const env = {
  baseUrl: process.env.BASE_URL || 'https://www.saucedemo.com',
  isCI: !!process.env.CI,
  workers: workerCount(),
  /** Read on demand, so tests that never sign in run without it. */
  get password(): string {
    const value = process.env.SAUCE_PASSWORD;
    if (!value) {
      throw new Error('SAUCE_PASSWORD is not set. Copy .env.example to .env and fill it in.');
    }
    return value;
  },
};
