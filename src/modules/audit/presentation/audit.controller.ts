import { Controller, Get } from '@nestjs/common';
import { AuditService } from '../application/audit.service';
import {
  AuditLogResponseDto,
  toAuditLogResponseDto,
} from './dto/audit-log-response.dto';

@Controller('log')
export class AuditController {
  constructor(private readonly auditService: AuditService) {}

  @Get()
  async getLog(): Promise<AuditLogResponseDto> {
    const logs = await this.auditService.getLog();

    return toAuditLogResponseDto(logs);
  }
}
