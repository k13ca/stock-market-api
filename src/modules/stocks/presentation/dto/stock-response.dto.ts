import { Stock } from '../../domain/stock.entity';

export type StockResponseDto = {
  name: string;
  quantity: number;
};

export type StocksResponseDto = {
  stocks: StockResponseDto[];
};

export function toStockResponseDto(stock: Stock): StockResponseDto {
  return {
    name: stock.name,
    quantity: stock.quantity,
  };
}
