import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { StockOperationType } from '@generated/prisma/enums';
import { MESSAGES } from '@/shared/contracts/messages';
import { OperationType } from '@/shared/contracts/operation-type';
import { PrismaService } from '@/shared/database/prisma.service';
import { Wallet } from '../domain/wallet.entity';
import {
  TradeInput,
  WalletStockQuantityLookup,
  WalletsRepository,
} from '../domain/wallets.repository';

@Injectable()
export class PrismaWalletsRepository implements WalletsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async trade(input: TradeInput): Promise<void> {
    await this.prisma.$transaction(async (tx) => {
      const stock = await tx.stock.findUnique({
        where: { name: input.stockName },
      });

      if (!stock) {
        throw new NotFoundException(MESSAGES.STOCK_NOT_FOUND);
      }

      await tx.wallet.upsert({
        where: { id: input.walletId },
        update: {},
        create: { id: input.walletId },
      });

      const walletStock = await tx.walletStock.findUnique({
        where: {
          walletId_stockId: {
            walletId: input.walletId,
            stockId: stock.id,
          },
        },
      });

      if (input.type === OperationType.BUY) {
        if (stock.quantity < 1) {
          throw new BadRequestException(MESSAGES.NO_STOCK_IN_BANK);
        }

        await tx.stock.update({
          where: { id: stock.id },
          data: { quantity: { decrement: 1 } },
        });

        await tx.walletStock.upsert({
          where: {
            walletId_stockId: {
              walletId: input.walletId,
              stockId: stock.id,
            },
          },
          update: {
            quantity: { increment: 1 },
          },
          create: {
            walletId: input.walletId,
            stockId: stock.id,
            quantity: 1,
          },
        });
      }

      if (input.type === OperationType.SELL) {
        if (!walletStock || walletStock.quantity < 1) {
          throw new BadRequestException(MESSAGES.NO_STOCK_IN_WALLET);
        }

        await tx.stock.update({
          where: { id: stock.id },
          data: { quantity: { increment: 1 } },
        });

        await tx.walletStock.update({
          where: {
            walletId_stockId: {
              walletId: input.walletId,
              stockId: stock.id,
            },
          },
          data: {
            quantity: { decrement: 1 },
          },
        });
      }

      await tx.auditLog.create({
        data: {
          type:
            input.type === OperationType.BUY
              ? StockOperationType.BUY
              : StockOperationType.SELL,
          walletId: input.walletId,
          stockId: stock.id,
        },
      });
    });
  }

  async findWalletById(walletId: string): Promise<Wallet | null> {
    const wallet = await this.prisma.wallet.findUnique({
      where: { id: walletId },
      include: {
        stocks: {
          where: {
            quantity: {
              gt: 0,
            },
          },
          include: { stock: true },
          orderBy: {
            stock: {
              name: 'asc',
            },
          },
        },
      },
    });

    if (!wallet) {
      return null;
    }

    return {
      id: wallet.id,
      stocks: wallet.stocks.map((walletStock) => ({
        name: walletStock.stock.name,
        quantity: walletStock.quantity,
      })),
    };
  }

  async getWalletStockQuantity(
    walletId: string,
    stockName: string,
  ): Promise<WalletStockQuantityLookup> {
    const wallet = await this.prisma.wallet.findUnique({
      where: { id: walletId },
    });

    const stock = await this.prisma.stock.findUnique({
      where: { name: stockName },
    });

    if (!wallet || !stock) {
      return {
        walletExists: !!wallet,
        stockExists: !!stock,
        quantity: 0,
      };
    }

    const walletStock = await this.prisma.walletStock.findUnique({
      where: {
        walletId_stockId: {
          walletId,
          stockId: stock.id,
        },
      },
    });

    return {
      walletExists: true,
      stockExists: true,
      quantity: walletStock?.quantity ?? 0,
    };
  }
}
