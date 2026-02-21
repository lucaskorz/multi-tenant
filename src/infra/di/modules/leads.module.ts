import { CreateLead } from '@application/useCases/leads/CreateLead.js';
import { DeleteLead } from '@application/useCases/leads/DeleteLead.js';
import { ListLeads } from '@application/useCases/leads/ListLeads.js';
import { UpdateLead } from '@application/useCases/leads/UpdateLead.js';
import { container } from 'tsyringe';

import { TOKENS } from '../tokens.js';

export function registerLeadsModule() {
  container.register(TOKENS.CreateLeadUseCase, { useClass: CreateLead });
  container.register(TOKENS.UpdateLeadUseCase, { useClass: UpdateLead });
  container.register(TOKENS.ListLeadsUseCase, { useClass: ListLeads });
  container.register(TOKENS.DeleteLeadUseCase, { useClass: DeleteLead });
}