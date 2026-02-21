import { BcryptHashService } from '@infra/crypto/BcryptHashService.js';
import { container } from 'tsyringe';

import { TOKENS } from '../tokens.js';

export function registerServicesModule() {
  container.register(TOKENS.HashService, { useClass: BcryptHashService });
}