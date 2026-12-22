import path from 'node:path';
import dotenv from 'dotenv';
import type { Username } from '../data/users';

const root = path.resolve(__dirname, '../..');

dotenv.config({ path: path.join(root, '.env'), quiet: true });

/** The attribute that getByTestId looks for on the site. */
export const TEST_ID_ATTRIBUTE = 'data-test';

export function sessionPath(user: Username): string {
  return path.join(root, '.auth', `${user}.json`);
}

export const env = {
  baseUrl: process.env.BASE_URL || 'https://www.saucedemo.com',
  isCI: !!process.env.CI,
  /** Read on demand, so tests that never sign in run without it. */
  get password(): string {
    const value = process.env.SAUCE_PASSWORD;
    if (!value) {
      throw new Error('SAUCE_PASSWORD is not set. Copy .env.example to .env and fill it in.');
    }
    return value;
  },
};
