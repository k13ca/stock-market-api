import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/shared/database/prisma.service';
import { Stock } from '../domain/stock.entity';
import {
  StocksRepository,
  UpsertStockInput,
} from '../domain/stocks.repository';

@Injectable()
export class PrismaStocksRepository implements StocksRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<Stock[]> {
    return this.prisma.stock.findMany({
      orderBy: {
        name: 'asc',
      },
    });
  }

  async findByName(name: string): Promise<Stock | null> {
    return this.prisma.stock.findUnique({
      where: {
        name,
      },
    });
  }

  async upsert(input: UpsertStockInput): Promise<Stock> {
    const normalizedName = input.name.trim().toUpperCase();

    return this.prisma.stock.upsert({
      where: {
        name: normalizedName,
      },
      update: {
        quantity: input.quantity,
      },
      create: {
        name: normalizedName,
        quantity: input.quantity,
      },
    });
  }

  async setState(stocks: UpsertStockInput[]): Promise<Stock[]> {
    const normalizedStocks = stocks.map((stock) => ({
      name: stock.name.trim().toUpperCase(),
      quantity: stock.quantity,
    }));

    return this.prisma.$transaction(async (tx) => {
      const names = normalizedStocks.map((stock) => stock.name);

      if (names.length > 0) {
        await tx.stock.updateMany({
          where: {
            name: {
              notIn: names,
            },
          },
          data: {
            quantity: 0,
          },
        });
      } else {
        await tx.stock.updateMany({
          data: {
            quantity: 0,
          },
        });
      }

      for (const stock of normalizedStocks) {
        await tx.stock.upsert({
          where: {
            name: stock.name,
          },
          update: {
            quantity: stock.quantity,
          },
          create: {
            name: stock.name,
            quantity: stock.quantity,
          },
        });
      }

      return tx.stock.findMany({
        orderBy: {
          name: 'asc',
        },
      });
    });
  }
}
