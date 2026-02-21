import type { IUseCase } from '@application/interfaces/shared/IUseCase.js';
import type { ILeadRepository } from '@domain/repositories/ILeadRepository.js';
import { TOKENS } from '@infra/di/tokens.js';
import { inject, injectable } from 'tsyringe';

@injectable()
export class DeleteLead implements IUseCase {
  constructor(
    @inject(TOKENS.LeadRepository)
    private readonly repository: ILeadRepository,
  ) { }

  async execute(id: string) {
    await this.repository.delete(id);
  }
}