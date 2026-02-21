import type { Organization } from './Organization.js';

export type User = {
  id: string
  name: string
  email: string
  password: string
  organizations: Organization[]
}