import { routeAdapter } from '@infra/adapters/routeAdapter.js';
import { CreateLeadController } from '@presentation/controllers/leads/CreateLeadController.js';
import { DeleteLeadController } from '@presentation/controllers/leads/DeleteLeadController.js';
import { ListLeadsController } from '@presentation/controllers/leads/ListLeadsController.js';
import { UpdateLeadController } from '@presentation/controllers/leads/UpdateLeadController.js';
import { validatePermissionMiddleware } from '@presentation/middlewares/validatePermissionMiddleware.js';
import type { FastifyPluginAsync } from 'fastify';


export const leadsRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.addHook('onRequest', validatePermissionMiddleware());

  fastify.get('/', routeAdapter(ListLeadsController));
  fastify.post('/', { onRequest: validatePermissionMiddleware(['ADMIN', 'OWNER']) }, routeAdapter(CreateLeadController));
  fastify.patch('/:id', { onRequest: validatePermissionMiddleware(['ADMIN', 'OWNER']) }, routeAdapter(UpdateLeadController));
  fastify.delete('/:id', { onRequest: validatePermissionMiddleware(['ADMIN', 'OWNER']) }, routeAdapter(DeleteLeadController));
};