import { db } from '@lib/db.js';
import type { OrganizationUserRole } from '@prisma/client';
import { HEADERS } from '@shared/constants/http.js';
import type { FastifyReply, FastifyRequest } from 'fastify';

export function validatePermissionMiddleware(requiredRoles?: OrganizationUserRole[]) {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const organizationId = request.headers[HEADERS.ORG_ID];

      if (!organizationId || typeof organizationId !== 'string') {
        return reply.status(403).send({ error: 'Organization is missing!' });
      }

      const { sub } = request.user;

      const organizationUser = request.organizationUser || await db.organizationUser.findUnique({
        where: {
          userId_organizationId: {
            organizationId,
            userId: sub
          }
        }
      });

      if (!organizationUser || (requiredRoles && !requiredRoles.includes(organizationUser.role))) {
        return reply.code(403).send({ error: 'You cannot switch to this organization.' });
      }

      request.organizationUser = organizationUser;
    } catch {
      return reply.status(403).send({ error: 'Organization is missing!' });
    }
  };

}