import type { IController } from '@application/interfaces/http/IController.js';
import type { IUseCase } from '@application/interfaces/shared/IUseCase.js';
import { TOKENS } from '@infra/di/tokens.js';
import type { FastifyReply, FastifyRequest } from 'fastify';
import { inject,injectable } from 'tsyringe';

@injectable()
export class ListUserOrgsController implements IController {
  constructor(
    @inject(TOKENS.ListUserOrgsUseCase)
    private readonly listUserOrgsUseCase: IUseCase
  ) { }

  async handler(request: FastifyRequest, reply: FastifyReply) {
    const { sub: userId } = request.user;

    const organizations = await this.listUserOrgsUseCase.execute(userId);

    reply.status(200).send({ organizations });
  }
}