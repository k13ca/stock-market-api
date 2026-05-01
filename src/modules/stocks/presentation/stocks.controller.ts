import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';
import { StocksService } from '../application/stocks.service';
import { UpsertStockInput } from '../domain/stocks.repository';
import { UpsertStockDto } from './dto/upsert-stock.dto';
import {
  StocksResponseDto,
  toStockResponseDto,
} from './dto/stock-response.dto';

@Controller('stocks')
export class StocksController {
  constructor(private readonly stocksService: StocksService) {}

  @Get()
  async getStocks(): Promise<StocksResponseDto> {
    const stocks = await this.stocksService.getStocks();

    return { stocks: stocks.map(toStockResponseDto) };
  }

  @Post()
  @HttpCode(200)
  async setStocks(@Body() body: UpsertStockDto): Promise<StocksResponseDto> {
    const input: UpsertStockInput[] = Array.isArray(body.stocks)
      ? body.stocks
      : [];
    const stocks = await this.stocksService.setStocks(input);

    return { stocks: stocks.map(toStockResponseDto) };
  }
}
