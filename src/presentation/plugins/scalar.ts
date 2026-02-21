import apiReference from '@scalar/fastify-api-reference';
import type { FastifyInstance } from 'fastify';

export async function registerScalar(fastify: FastifyInstance) {
  fastify.register(apiReference, {
    routePrefix: '/reference',
    configuration: {
      url: '/docs/json',
      theme: 'purple',
    },
  });
}