import type { IUseCase } from '@application/interfaces/shared/IUseCase.js';
import type { ILeadRepository } from '@domain/repositories/ILeadRepository.js';
import { TOKENS } from '@infra/di/tokens.js';
import type { Lead } from '@prisma/client';
import { inject, injectable } from 'tsyringe';

@injectable()
export class ListLeads implements IUseCase {
  constructor(
    @inject(TOKENS.LeadRepository)
    private readonly repository: ILeadRepository,
  ) { }

  execute(params: Partial<Lead>) {
    return this.repository.findAll(params);
  }
}