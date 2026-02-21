import { NotFoundError } from './NotFoundError.js';

export class RecordNotFoundError extends NotFoundError {
  constructor(message = 'Record not found.') {
    super(message);
    this.name = 'RecordNotFoundError';
  }
}