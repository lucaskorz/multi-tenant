import { routeAdapter } from '@infra/adapters/routeAdapter.js';
import { SignInController } from '@presentation/controllers/auth/SignInController.js';
import { SignUpController } from '@presentation/controllers/auth/SignUpController.js';
import type { FastifyPluginAsync } from 'fastify';

export const authRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.post('/signup', { schema: SignUpController.schema }, routeAdapter(SignUpController));
  fastify.post('/signin', { schema: SignInController.schema }, routeAdapter(SignInController));
};