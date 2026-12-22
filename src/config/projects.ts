import { users, type Username } from '../data/users';

export interface UserProject {
  name: string;
  user: Username;
}

/** Users who can sign in. Each one has a setup project and a folder in tests/. */
export const userProjects: UserProject[] = [
  { name: 'standard', user: users.standard },
  { name: 'problem', user: users.problem },
  { name: 'performance', user: users.performance },
  { name: 'error', user: users.error },
  { name: 'visual', user: users.visual },
];
