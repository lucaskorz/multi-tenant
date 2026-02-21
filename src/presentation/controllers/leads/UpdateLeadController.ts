import type { IController } from '@application/interfaces/http/IController.js';
import type { IUseCase } from '@application/interfaces/shared/IUseCase.js';
import type { UpdateLeadUseCaseParams } from '@application/useCases/leads/UpdateLead.js';
import type { Lead } from '@domain/entities/Lead.js';
import { TOKENS } from '@infra/di/tokens.js';
import type { FastifyReply, FastifyRequest } from 'fastify';
import { inject, injectable } from 'tsyringe';
import z from 'zod';

const schemaBody = z.object({
  name: z.string().optional(),
  email: z.email().optional(),
  phone: z.string().optional(),
});

const schemaPath = z.object({
  id: z.uuid()
});

@injectable()
export class UpdateLeadController implements IController {
  constructor(
    @inject(TOKENS.UpdateLeadUseCase)
    private readonly updateLeadUseCase: IUseCase<UpdateLeadUseCaseParams, Lead>
  ) { }

  async handler(request: FastifyRequest, reply: FastifyReply) {
    const { id } = schemaPath.parse(request.params);
    const { email, name, phone } = schemaBody.parse(request.body);

    const lead = await this.updateLeadUseCase.execute({
      id,
      data: {
        email,
        name,
        phone
      }
    });

    return reply.status(201).send({ lead });
  }
}
