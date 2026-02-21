import type { User } from '@domain/entities/User.js';

import type { IRepository } from './IRepository.js';

export type UserPersistence = Omit<User, 'organizations'>

export interface IUserRepository extends IRepository<UserPersistence> {
  findByEmail(email: string): Promise<{ id: string, password: string } | null>;

  createUserAsOrganizationOwner(organizationName: string, data: Pick<UserPersistence, 'email' | 'name' | 'password'>): Promise<UserPersistence>;
}