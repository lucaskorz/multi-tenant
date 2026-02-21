import fastifyJwt from '@fastify/jwt';
import type { FastifyInstance } from 'fastify';

export async function registerJwt(fastify: FastifyInstance) {
  fastify.register(fastifyJwt, {
    secret: process.env.JWT_SECRET!,
    sign: { expiresIn: '5h' },
  });
}