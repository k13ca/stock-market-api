import { Injectable } from '@nestjs/common';
import { StockOperationType } from '@generated/prisma/enums';
import { OperationType } from '@/shared/contracts/operation-type';
import { PrismaService } from '@/shared/database/prisma.service';
import { AuditLog } from '../domain/audit-log.entity';
import { AuditRepository } from '../domain/audit.repository';

@Injectable()
export class PrismaAuditRepository implements AuditRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<AuditLog[]> {
    const logs = await this.prisma.auditLog.findMany({
      orderBy: {
        id: 'asc',
      },
      include: {
        stock: true,
      },
    });

    return logs.map((entry) => ({
      type:
        entry.type === StockOperationType.BUY
          ? OperationType.BUY
          : OperationType.SELL,
      walletId: entry.walletId,
      stockName: entry.stock.name,
    }));
  }
}
