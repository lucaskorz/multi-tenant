import { BadRequestError } from '@domain/errors/BadRequestError.js';
import { NotFoundError } from '@domain/errors/NotFoundError.js';
import { zodErrorTratted } from '@lib/helpers/utils.js';
import { Prisma } from '@prisma/client';
import type { FastifyError, FastifyReply, FastifyRequest } from 'fastify';

export function errorHandler(
  error: FastifyError | Error,
  request: FastifyRequest,
  reply: FastifyReply,
) {
  if ((error as FastifyError).code === 'FST_ERR_VALIDATION') {
    reply.code(400).send({
      errors: zodErrorTratted((error as FastifyError)?.validation),
    });
    return;
  }

  if (error instanceof NotFoundError) {
    reply.code(404).send({ error: error.message });
    return;
  }

  if (error instanceof BadRequestError) {
    reply.code(400).send({ error: error.message });
    return;
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === 'P2025') {
      reply.code(404).send({ error: 'Record not found.' });
      return;
    }
  }

  console.error(error);

  reply.code(500).send({ error: error?.message ?? 'Internal server error.' });
}