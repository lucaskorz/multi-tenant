import { BadRequestError } from './BadRequestError.js';

export class EmailAlreadyInUseError extends BadRequestError {
  constructor() {
    super('This email is already in use.');
    this.name = 'EmailAlreadyInUseError';
  }
}