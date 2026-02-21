import type { User } from './User.js';

export type Organization = {
  id: string;
  name: string;
  users: User[]
}