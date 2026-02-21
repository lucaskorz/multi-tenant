import type { IController } from '@application/interfaces/http/IController.js';
import type { IUseCase } from '@application/interfaces/shared/IUseCase.js';
import type { SignUpParams } from '@application/useCases/auth/SignUp.js';
import { TOKENS } from '@infra/di/tokens.js';
import type { FastifyReply, FastifyRequest } from 'fastify';
import { inject, injectable } from 'tsyringe';
import z from 'zod';


const userSchema = z.object({
  name: z.string().min(1),
  email: z.email(),
  password: z.string().min(8),
});

const organizationSchema = z.object({
  name: z.string().min(1),
});

export const signUpBodySchema = z.object({
  user: userSchema,
  organization: organizationSchema,
});

export const signUpResponseSchema = z.object({
  id: z.string(),
});

@injectable()
export class SignUpController implements IController {
  constructor(
    @inject(TOKENS.SignUpUseCase)
    private readonly signUpUseCase: IUseCase<SignUpParams, string>
  ) { }

  async handler(request: FastifyRequest, reply: FastifyReply) {
    const { user, organization } = signUpBodySchema.parse(request.body);

    const id = await this.signUpUseCase.execute({ user, organization });

    reply.code(201).send({ id });
  }

  static schema = {
    tags: ['Auth'],
    summary: 'Register',
    body: signUpBodySchema,
    response: {
      201: signUpResponseSchema,
    },
  };
}