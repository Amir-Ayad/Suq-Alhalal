import { DB_CONSTRAINTS } from "@repo/constants"

export type Values<T> = T[keyof T]

export type UniqueConstraint = Values<typeof DB_CONSTRAINTS.unique>

export type ForeignKeyConstraint = Values<typeof DB_CONSTRAINTS.foreignKey>

export type CheckConstraint = Values<typeof DB_CONSTRAINTS.check>

export type ConstraintMessages<T extends string> =
  Partial<Record<T, string>>;

export type DatabaseErrorMessages = {
  unique?: ConstraintMessages<UniqueConstraint>;
  foreignKey?: ConstraintMessages<ForeignKeyConstraint>;
  check?: ConstraintMessages<CheckConstraint>;
  invalidTextRepresentation?: string;
};
