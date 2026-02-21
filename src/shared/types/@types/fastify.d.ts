import 'fastify';

import type { OrganizationUser } from '@prisma/client';

declare module 'fastify' {
  interface FastifyRequest {
    organizationUser: OrganizationUser
  }
}