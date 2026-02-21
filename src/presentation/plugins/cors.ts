import fastifyCors from '@fastify/cors';
import type { FastifyInstance } from 'fastify';

export async function registerCors(fastify: FastifyInstance) {
  fastify.register(fastifyCors, {
    origin: true,
  });
}