import type { IController } from '@application/interfaces/http/IController.js';
import type { IUseCase } from '@application/interfaces/shared/IUseCase.js';
import type { SignInParams } from '@application/useCases/auth/SignIn.js';
import { TOKENS } from '@infra/di/tokens.js';
import type { FastifyReply, FastifyRequest } from 'fastify';
import { inject, injectable } from 'tsyringe';
import z from 'zod';

const signInBodySchema = z.object({
  email: z.email(),
  password: z.string().min(8),
});

@injectable()
export class SignInController implements IController {
  constructor(
    @inject(TOKENS.SignInUseCase)
    private readonly signInUseCase: IUseCase<SignInParams, string>
  ) { }

  async handler(request: FastifyRequest, reply: FastifyReply) {
    const { email, password } = signInBodySchema.parse(request.body);

    const userId = await this.signInUseCase.execute({ email, password });

    const accessToken = request.server.jwt.sign({
      sub: userId
    });

    reply.code(201).send({ accessToken });
  }

  static schema = {
    tags: ['Auth'],
    summary: 'Login',
    body: signInBodySchema,
    response: {
      201: z.object({
        accessToken: z.string(),
      }),
    },
  };
}