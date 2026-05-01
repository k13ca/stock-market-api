import { OperationType } from '@/shared/contracts/operation-type';

export type AuditLog = {
  type: OperationType;
  walletId: string;
  stockName: string;
};
