import { routeAdapter } from '@infra/adapters/routeAdapter.js';
import { ListOrgUsersController } from '@presentation/controllers/organizations/ListOrgUsersController.js';
import { ListUserOrgsController } from '@presentation/controllers/organizations/ListUserOrgsController.js';
import { validatePermissionMiddleware } from '@presentation/middlewares/validatePermissionMiddleware.js';
import type { FastifyPluginAsync } from 'fastify';


export const organizationsRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get(
    '/users',
    { onRequest: [validatePermissionMiddleware(['OWNER', 'ADMIN'])] },
    routeAdapter(ListOrgUsersController),
  );

  fastify.get('/', routeAdapter(ListUserOrgsController));
};