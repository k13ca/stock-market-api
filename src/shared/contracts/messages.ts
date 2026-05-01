export const MESSAGES = {
  INTERNAL_SERVER_ERROR: 'Internal server error',
  VALIDATION_FAILED: 'Validation failed',
  OPERATION_TYPE_INVALID: 'Operation type must be buy or sell.',
  STOCK_NAME_REQUIRED: 'Stock name is required.',
  STOCK_QUANTITY_INTEGER: 'Stock quantity must be an integer.',
  STOCK_QUANTITY_NON_NEGATIVE: 'Stock quantity cannot be negative.',
  WALLET_ID_REQUIRED: 'Wallet id is required.',
  STOCK_NOT_FOUND: 'Stock not found.',
  WALLET_NOT_FOUND: 'Wallet not found.',
  NO_STOCK_IN_BANK: 'No stock available in bank.',
  NO_STOCK_IN_WALLET: 'No stock available in wallet.',
} as const;
