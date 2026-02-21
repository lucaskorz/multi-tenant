import type { Lead } from '@domain/entities/Lead.js';

import type { IRepository } from './IRepository.js';

export type ILeadRepository = IRepository<Lead>;