import { NotFoundError } from './NotFoundError.js';

export class OrganizationNotFoundError extends NotFoundError {
  constructor() {
    super('Organization not found');
    this.name = 'OrganizationNotFoundError';
  }
}