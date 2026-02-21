/* eslint-disable @typescript-eslint/no-explicit-any */
import type { IController } from '@application/interfaces/http/IController.js';
import type { IUseCase } from '@application/interfaces/shared/IUseCase.js';
import { TenantContext } from '@infra/di/TenantContext.js';
import { HEADERS } from '@shared/constants/http.js';
import type { FastifyReply, FastifyRequest } from 'fastify';
import { container } from 'tsyringe';


type ControllerCtor = new (useCase: IUseCase<any, any>) => IController;

export function routeAdapter(Controller: ControllerCtor) {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    const scope = container.createChildContainer();

    const orgId = request.headers[HEADERS.ORG_ID];

    if (orgId) {
      scope.registerInstance(TenantContext, { organizationId: orgId });
    }

    const controller = scope.resolve<IController>(Controller);

    return controller.handler(request, reply);
  };
}