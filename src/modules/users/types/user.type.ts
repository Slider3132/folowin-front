export enum Roles {
  admin = 'admin',
  guest = 'guest',
  manager = 'manager',
  user = 'user',
}

export type User = {
  id: string;
  roles: Roles[];
  email: string;
  avatar?: string;
  firstName: string;
  lastName: string;
  authority?: string[];
};
