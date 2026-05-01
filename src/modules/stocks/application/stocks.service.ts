import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { MESSAGES } from '@/shared/contracts/messages';
import {
  STOCKS_REPOSITORY,
  type StocksRepository,
  UpsertStockInput,
} from '../domain/stocks.repository';

@Injectable()
export class StocksService {
  constructor(
    @Inject(STOCKS_REPOSITORY)
    private readonly stocksRepository: StocksRepository,
  ) {}

  getStocks() {
    return this.stocksRepository.findAll();
  }

  setStocks(input: UpsertStockInput[]) {
    for (const stock of input) {
      const name = stock.name.trim().toUpperCase();

      if (!name) {
        throw new BadRequestException(MESSAGES.STOCK_NAME_REQUIRED);
      }

      if (!Number.isInteger(stock.quantity)) {
        throw new BadRequestException(MESSAGES.STOCK_QUANTITY_INTEGER);
      }

      if (stock.quantity < 0) {
        throw new BadRequestException(MESSAGES.STOCK_QUANTITY_NON_NEGATIVE);
      }
    }

    return this.stocksRepository.setState(input);
  }
}
