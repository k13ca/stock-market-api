import { Inject, Injectable } from '@nestjs/common';
import { AUDIT_REPOSITORY } from '../domain/audit.repository';
import type { AuditRepository } from '../domain/audit.repository';

@Injectable()
export class AuditService {
  constructor(
    @Inject(AUDIT_REPOSITORY)
    private readonly auditRepository: AuditRepository,
  ) {}

  getLog() {
    return this.auditRepository.findAll();
  }
}
