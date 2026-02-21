import { authenticationMiddleware } from '@presentation/middlewares/authenticationMiddlare.js';
import type { FastifyPluginAsync } from 'fastify';

import { authRoutes } from './auth.js';
import { leadsRoutes } from './leads.js';
import { organizationsRoutes } from './organizations.js';

const publicRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.register(authRoutes, { prefix: '/auth' });
};

const privateRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.addHook('onRequest', authenticationMiddleware);

  fastify.register(leadsRoutes, { prefix: '/leads' });
  fastify.register(organizationsRoutes, { prefix: '/organizations' });
};

export const routes: FastifyPluginAsync = async (fastify) => {
  fastify.register(publicRoutes);
  fastify.register(privateRoutes);
};