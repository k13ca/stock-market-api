import { OperationType } from '@/shared/contracts/operation-type';
import { AuditLog } from '../../domain/audit-log.entity';

export type AuditLogItemResponseDto = {
  type: OperationType;
  wallet_id: string;
  stock_name: string;
};

export type AuditLogResponseDto = {
  log: AuditLogItemResponseDto[];
};

export function toAuditLogResponseDto(logs: AuditLog[]): AuditLogResponseDto {
  return {
    log: logs.map((entry) => ({
      type: entry.type,
      wallet_id: entry.walletId,
      stock_name: entry.stockName,
    })),
  };
}
