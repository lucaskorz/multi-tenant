import type { IController } from '@application/interfaces/http/IController.js';
import type { IUseCase } from '@application/interfaces/shared/IUseCase.js';
import type { Lead } from '@domain/entities/Lead.js';
import { TOKENS } from '@infra/di/tokens.js';
import type { PartialUndefined } from '@shared/types/types.js';
import type { FastifyRequest } from 'fastify';
import { inject,injectable } from 'tsyringe';
import z from 'zod';

const paramsSchema = z.object({
  name: z.string().optional(),
  email: z.string().optional(),
  phone: z.string().optional(),
});

@injectable()
export class ListLeadsController implements IController {
  constructor(
    @inject(TOKENS.ListLeadsUseCase)
    private readonly listLeadsUseCase: IUseCase<PartialUndefined<Lead>>
  ) { }

  async handler(request: FastifyRequest) {
    const { email, name, phone } = paramsSchema.parse(request.query);

    const leads = await this.listLeadsUseCase.execute({ email, name, phone });

    return { leads };
  }
}