import { OperationType } from '@/shared/contracts/operation-type';
import { Wallet } from './wallet.entity';

export const WALLETS_REPOSITORY = Symbol('WALLETS_REPOSITORY');

export type WalletOperationType = OperationType;

export type TradeInput = {
  walletId: string;
  stockName: string;
  type: WalletOperationType;
};

export type WalletStockQuantityLookup = {
  walletExists: boolean;
  stockExists: boolean;
  quantity: number;
};

export interface WalletsRepository {
  trade(input: TradeInput): Promise<void>;
  findWalletById(walletId: string): Promise<Wallet | null>;
  getWalletStockQuantity(
    walletId: string,
    stockName: string,
  ): Promise<WalletStockQuantityLookup>;
}
