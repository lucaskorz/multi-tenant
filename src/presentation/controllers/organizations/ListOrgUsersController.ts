import type { IController } from '@application/interfaces/http/IController.js';
import type { IUseCase } from '@application/interfaces/shared/IUseCase.js';
import { TOKENS } from '@infra/di/tokens.js';
import { inject, injectable } from 'tsyringe';

@injectable()
export class ListOrgUsersController implements IController {
  constructor(
    @inject(TOKENS.ListOrgUsersUseCase)
    private readonly listOrgUsersUseCase: IUseCase
  ) { }

  async handler() {
    const users = await this.listOrgUsersUseCase.execute();

    return { users };
  }
}