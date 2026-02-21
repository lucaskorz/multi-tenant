import type { Organization } from '@prisma/client';
import { inject,injectable } from 'tsyringe';

import { OrganizationNotFoundError } from '../../domain/errors/OrganizationNotFoundError.js';
import type { IOrganizationRepository } from '../../domain/repositories/IOrganizationRepository.js';
import { db } from '../../lib/db.js';
import { TenantContext } from '../di/TenantContext.js';

@injectable()
export class OrganizationRepository implements IOrganizationRepository {
  private readonly organizationId: string;

  constructor(
    @inject(TenantContext) tenantContext: TenantContext
  ) {
    this.organizationId = tenantContext.organizationId;
  }

  findAll(params: Partial<Organization>) {
    return db.organization.findMany({
      where: params
    });
  }

  findById(id: string) {
    return db.organization.findUnique({ where: { id } });
  }

  create(data: Organization) {
    return db.organization.create({
      data
    });
  }

  update(id: string, data: Partial<Organization>): Promise<Organization> {
    return db.organization.update({
      where: {
        id: id
      },
      data
    });
  }

  delete(id: string) {
    return db.organization.delete({ where: { id } });
  }

  findOrgsByUserId(userId: string) {
    return db.organizationUser.findMany({
      where: { userId },
      select: {
        role: true,
        organization: {
          select: {
            id: true,
            name: true,
          }
        }
      }
    });
  }

  findOrgUsers() {
    if (!this.organizationId) {
      throw new OrganizationNotFoundError();
    }

    return db.organizationUser.findMany({
      where: { organizationId: this.organizationId },
      select: {
        role: true,
        user: {
          omit: { password: true }
        }
      }
    });
  }
}