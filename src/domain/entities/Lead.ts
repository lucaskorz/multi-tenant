import type { Interaction } from './Interaction.js';

export type Lead = {
  id: string
  name: string
  email: string
  phone: string
  organizationId: string
  interactions: Interaction[]
}