import type { IUseCase } from '@application/interfaces/shared/IUseCase.js';
import type { IOrganizationRepository } from '@domain/repositories/IOrganizationRepository.js';
import { TOKENS } from '@infra/di/tokens.js';
import { inject, injectable } from 'tsyringe';

@injectable()
export class ListOrgUsers implements IUseCase {
  constructor(
    @inject(TOKENS.OrganizationRepository)
    private readonly repository: IOrganizationRepository
  ) { }

  execute() {
    return this.repository.findOrgUsers();
  }
}