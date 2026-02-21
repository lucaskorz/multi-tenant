import type { IController } from '@application/interfaces/http/IController.js';
import type { IUseCase } from '@application/interfaces/shared/IUseCase.js';
import { TOKENS } from '@infra/di/tokens.js';
import type { FastifyReply, FastifyRequest } from 'fastify';
import { inject, injectable } from 'tsyringe';
import z from 'zod';

const schema = z.object({
  id: z.uuid()
});

@injectable()
export class DeleteLeadController implements IController {
  constructor(
    @inject(TOKENS.DeleteLeadUseCase) private readonly useCase: IUseCase<string>
  ) { }

  async handler(request: FastifyRequest, reply: FastifyReply) {
    const { id } = schema.parse(request.params);

    await this.useCase.execute(id);

    reply.status(204);
  }
}