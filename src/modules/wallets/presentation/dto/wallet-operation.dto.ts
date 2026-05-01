import type { WalletOperationType } from '../../domain/wallets.repository';

export class WalletOperationDto {
  type!: WalletOperationType;
}
