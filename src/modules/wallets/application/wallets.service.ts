import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { MESSAGES } from '@/shared/contracts/messages';
import {
  WALLETS_REPOSITORY,
  WalletOperationType,
} from '../domain/wallets.repository';
import type { WalletsRepository } from '../domain/wallets.repository';

@Injectable()
export class WalletsService {
  constructor(
    @Inject(WALLETS_REPOSITORY)
    private readonly walletsRepository: WalletsRepository,
  ) {}

  trade(walletId: string, stockName: string, type: WalletOperationType) {
    const normalizedWalletId = walletId.trim();
    const normalizedStockName = stockName.trim().toUpperCase();

    if (!normalizedWalletId) {
      throw new BadRequestException(MESSAGES.WALLET_ID_REQUIRED);
    }

    if (!normalizedStockName) {
      throw new BadRequestException(MESSAGES.STOCK_NAME_REQUIRED);
    }

    return this.walletsRepository.trade({
      walletId: normalizedWalletId,
      stockName: normalizedStockName,
      type,
    });
  }

  async getWallet(walletId: string) {
    const normalizedWalletId = walletId.trim();

    if (!normalizedWalletId) {
      throw new BadRequestException(MESSAGES.WALLET_ID_REQUIRED);
    }

    const wallet =
      await this.walletsRepository.findWalletById(normalizedWalletId);

    if (!wallet) {
      throw new NotFoundException(MESSAGES.WALLET_NOT_FOUND);
    }

    return wallet;
  }

  async getWalletStockQuantity(walletId: string, stockName: string) {
    const normalizedWalletId = walletId.trim();
    const normalizedStockName = stockName.trim().toUpperCase();

    if (!normalizedWalletId) {
      throw new BadRequestException(MESSAGES.WALLET_ID_REQUIRED);
    }

    if (!normalizedStockName) {
      throw new BadRequestException(MESSAGES.STOCK_NAME_REQUIRED);
    }

    const result = await this.walletsRepository.getWalletStockQuantity(
      normalizedWalletId,
      normalizedStockName,
    );

    if (!result.walletExists) {
      throw new NotFoundException(MESSAGES.WALLET_NOT_FOUND);
    }

    if (!result.stockExists) {
      throw new NotFoundException(MESSAGES.STOCK_NOT_FOUND);
    }

    return result.quantity;
  }
}
