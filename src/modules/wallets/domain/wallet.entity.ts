export type WalletStock = {
  name: string;
  quantity: number;
};

export type Wallet = {
  id: string;
  stocks: WalletStock[];
};
