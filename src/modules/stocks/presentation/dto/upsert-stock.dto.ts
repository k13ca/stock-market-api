export class UpsertStockDto {
  stocks!: Array<{
    name: string;
    quantity: number;
  }>;
}
