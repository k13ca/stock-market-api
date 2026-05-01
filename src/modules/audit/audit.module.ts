import { Module } from '@nestjs/common';
import { PrismaModule } from '@/shared/database/prisma.module';
import { AuditService } from './application/audit.service';
import { AUDIT_REPOSITORY } from './domain/audit.repository';
import { PrismaAuditRepository } from './infrastructure/prisma-audit.repository';
import { AuditController } from './presentation/audit.controller';

@Module({
  imports: [PrismaModule],
  providers: [
    AuditService,
    {
      provide: AUDIT_REPOSITORY,
      useClass: PrismaAuditRepository,
    },
  ],
  controllers: [AuditController],
})
export class AuditModule {}
