import 'reflect-metadata';
import 'dotenv/config';
import '@infra/di/container.js';

import { errorHandler } from '@presentation/middlewares/errorHandler.js';
import { registerCors } from '@presentation/plugins/cors.js';
import { registerJwt } from '@presentation/plugins/jwt.js';
import { registerScalar } from '@presentation/plugins/scalar.js';
import { registerSwagger } from '@presentation/plugins/swagger.js';
import { registerZod } from '@presentation/plugins/zod.js';
import { routes } from '@presentation/routes/index.js';
import Fastify from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';

const fastify = Fastify({ logger: true }).withTypeProvider<ZodTypeProvider>();

try {
  await registerZod(fastify);
  await registerSwagger(fastify);
  await registerJwt(fastify);
  await registerScalar(fastify);
  await registerCors(fastify);

  fastify.register(routes);
  fastify.setErrorHandler(errorHandler);

  fastify.listen({ port: 3001 }).then(() =>
    console.log('> Server started at http://localhost:3001')
  );
} catch (err) {
  fastify.log.error(err);
  process.exit(1);
}
