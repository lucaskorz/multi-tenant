import type { Lead } from '@prisma/client';
import { inject,injectable } from 'tsyringe';

import type { ILeadRepository } from '../../domain/repositories/ILeadRepository.js';
import { db } from '../../lib/db.js';
import { TenantContext } from '../di/TenantContext.js';

type CreateParams = {
  email: string;
  name: string;
  phone: string;
}

@injectable()
export class LeadRepository implements ILeadRepository {
  private readonly organizationId: string;

  constructor(
    @inject(TenantContext) tenantContext: TenantContext
  ) {
    this.organizationId = tenantContext.organizationId;
  }

  findById(id: string) {
    return db.lead.findUnique({
      where: { id, organizationId: this.organizationId }
    });
  }

  update(id: string, data: Partial<Lead>) {
    return db.lead.update({ where: { id, organizationId: this.organizationId }, data });
  }

  delete(id: string) {
    return db.lead.delete({ where: { id, organizationId: this.organizationId } });
  }

  findAll(params: Partial<Lead>) {
    return db.lead.findMany({ where: { ...params, organizationId: this.organizationId } });
  }

  create({ email, name, phone }: CreateParams) {
    return db.lead.create({
      data: {
        email,
        name,
        phone,
        organizationId: this.organizationId,
      }
    });
  }
}