import { AuditLog } from './audit-log.entity';

export const AUDIT_REPOSITORY = Symbol('AUDIT_REPOSITORY');

export interface AuditRepository {
  findAll(): Promise<AuditLog[]>;
}
