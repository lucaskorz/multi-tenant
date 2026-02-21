import { ListOrgUsers } from '@application/useCases/organizations/ListOrgUsers.js';
import { ListUserOrgs } from '@application/useCases/organizations/ListUserOrgs.js';
import { container } from 'tsyringe';

import { TOKENS } from '../tokens.js';

export function registerOrganizationsModule() {
  container.register(TOKENS.ListUserOrgsUseCase, { useClass: ListUserOrgs });
  container.register(TOKENS.ListOrgUsersUseCase, { useClass: ListOrgUsers });
}