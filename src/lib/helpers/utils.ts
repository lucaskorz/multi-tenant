import type { FastifySchemaValidationError } from 'fastify';

type ValidationErrorItem = {
  field: string;
  error: string;
};

export function zodErrorTratted(
  errors: FastifySchemaValidationError[] | undefined,
): ValidationErrorItem[] {
  if (!errors?.length) return [];

  return errors
    .map((err) => ({
      field: err.instancePath?.replace(/^\//, '').replace(/\//g, '.'),
      error: err.message ?? 'Invalid value',
    }))
    .filter((e) => e.field && e.error);
}