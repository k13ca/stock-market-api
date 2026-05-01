import { Stock } from './stock.entity';

export const STOCKS_REPOSITORY = Symbol('STOCKS_REPOSITORY');

export type UpsertStockInput = {
  name: string;
  quantity: number;
};

export interface StocksRepository {
  findAll(): Promise<Stock[]>;
  findByName(name: string): Promise<Stock | null>;
  upsert(input: UpsertStockInput): Promise<Stock>;
  setState(stocks: UpsertStockInput[]): Promise<Stock[]>;
}
