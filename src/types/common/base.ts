/**
 * Базовая сущность с общими полями
 */
export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Сущность с soft delete
 */
export interface SoftDeletableEntity extends BaseEntity {
  deletedAt?: string | null;
}
