import type { Organization } from '@domain/entities/Organization.js';

import type { IRepository } from './IRepository.js';

export interface IOrganizationRepository extends IRepository<Organization> {
  findOrgsByUserId(userId: string): Promise<unknown>;

  findOrgUsers(): Promise<unknown>;
}