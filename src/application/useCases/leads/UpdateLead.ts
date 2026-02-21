import type { IUseCase } from '@application/interfaces/shared/IUseCase.js';
import type { ILeadRepository } from '@domain/repositories/ILeadRepository.js';
import { TOKENS } from '@infra/di/tokens.js';
import type { Lead } from '@prisma/client';
import type { PartialUndefined } from '@shared/types/types.js';
import { inject, injectable } from 'tsyringe';

export type UpdateLeadUseCaseParams = {
  id: string
  data: PartialUndefined<Lead>
}

@injectable()
export class UpdateLead implements IUseCase {
  constructor(
    @inject(TOKENS.LeadRepository)
    private readonly repository: ILeadRepository
  ) { }

  execute({ id, data }: UpdateLeadUseCaseParams) {
    return this.repository.update(id, data);
  }
}