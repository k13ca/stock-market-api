import { Wallet } from '../../domain/wallet.entity';

export type WalletStockResponseDto = {
  name: string;
  quantity: number;
};

export type WalletResponseDto = {
  id: string;
  stocks: WalletStockResponseDto[];
};

export function toWalletResponseDto(wallet: Wallet): WalletResponseDto {
  return {
    id: wallet.id,
    stocks: wallet.stocks.map((stock) => ({
      name: stock.name,
      quantity: stock.quantity,
    })),
  };
}
