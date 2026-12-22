import { users, type Username } from '../data/users';

export interface UserProject {
  name: string;
  user: Username;
  /** Only for users who need longer than the Playwright defaults. */
  timeout?: number;
  expectTimeout?: number;
}

/** Users who can sign in. Each one has a setup project and a folder in tests/. */
export const userProjects: UserProject[] = [
  { name: 'standard', user: users.standard },
  { name: 'problem', user: users.problem },
  { name: 'performance', user: users.performance, timeout: 60_000, expectTimeout: 15_000 },
  { name: 'error', user: users.error },
  { name: 'visual', user: users.visual },
];
