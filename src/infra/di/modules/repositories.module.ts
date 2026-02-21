import { LeadRepository } from '@infra/repositories/LeadRepository.js';
import { OrganizationRepository } from '@infra/repositories/OrganizationRepository.js';
import { UserRepository } from '@infra/repositories/UserRepository.js';
import { container } from 'tsyringe';

import { TOKENS } from '../tokens.js';

export function registerRepositoriesModule() {
  container.register(TOKENS.UserRepository, { useClass: UserRepository });
  container.register(TOKENS.LeadRepository, { useClass: LeadRepository });
  container.register(TOKENS.OrganizationRepository, { useClass: OrganizationRepository });
}