import type { PartialUndefined } from '@shared/types/types.js';

export interface IRepository<T> {
  findAll(params: Partial<T>): Promise<unknown>;

  findById(id: string): Promise<unknown>;

  create(data: Partial<T>): Promise<unknown>;

  update(id: string, data: PartialUndefined<T>): Promise<unknown>;

  delete(id: string): Promise<unknown>;
}