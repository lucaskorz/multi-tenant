import type { IUseCase } from '@application/interfaces/shared/IUseCase.js';
import type { Lead } from '@domain/entities/Lead.js';
import type { ILeadRepository } from '@domain/repositories/ILeadRepository.js';
import { TOKENS } from '@infra/di/tokens.js';
import { inject, injectable } from 'tsyringe';

@injectable()
export class CreateLead implements IUseCase {
  constructor(
    @inject(TOKENS.LeadRepository)
    private readonly repository: ILeadRepository,
  ) { }

  async execute(data: Partial<Lead>) {
    return this.repository.create(data);
  }
}