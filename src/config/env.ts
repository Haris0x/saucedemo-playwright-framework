import path from 'node:path';
import dotenv from 'dotenv';

dotenv.config({ path: path.resolve(__dirname, '../../.env'), quiet: true });

export const STORAGE_STATE = path.resolve(__dirname, '../../.auth/standard-user.json');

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
