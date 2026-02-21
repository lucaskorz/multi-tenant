import type { IController } from '@application/interfaces/http/IController.js';
import type { IUseCase } from '@application/interfaces/shared/IUseCase.js';
import type { Lead } from '@domain/entities/Lead.js';
import { TOKENS } from '@infra/di/tokens.js';
import type { FastifyReply, FastifyRequest } from 'fastify';
import { inject,injectable } from 'tsyringe';
import z from 'zod';

const schema = z.object({
  name: z.string().min(1),
  email: z.email(),
  phone: z.string().min(1),
});

@injectable()
export class CreateLeadController implements IController {
  constructor(
    @inject(TOKENS.CreateLeadUseCase)
    private readonly createLeadUseCase: IUseCase<Partial<Lead>, Lead>
  ) { }

  async handler(request: FastifyRequest, reply: FastifyReply) {
    const { email, name, phone } = schema.parse(request.body);

    const lead = await this.createLeadUseCase.execute({
      email,
      name,
      phone
    });

    return reply.status(201).send({ lead });
  }
}
