import { StocksService } from '@/modules/stocks/application/stocks.service';
import { StocksController } from '@/modules/stocks/presentation/stocks.controller';

describe('StocksController (integration-lite)', () => {
  const now = new Date('2026-01-01T00:00:00.000Z');
  const stockA = {
    id: '1',
    name: 'AAPL',
    quantity: 2,
    createdAt: now,
    updatedAt: now,
  };
  const stockB = {
    id: '2',
    name: 'TSLA',
    quantity: 1,
    createdAt: now,
    updatedAt: now,
  };

  it('getStocks returns wrapped response', async () => {
    const service = {
      getStocks: jest.fn().mockResolvedValue([stockA, stockB]),
      setStocks: jest.fn(),
    } as unknown as StocksService;

    const controller = new StocksController(service);
    const result = await controller.getStocks();

    expect(result).toEqual({
      stocks: [
        { name: 'AAPL', quantity: 2 },
        { name: 'TSLA', quantity: 1 },
      ],
    });
  });

  it('setStocks handles missing array as empty input', async () => {
    const serviceMock = {
      getStocks: jest.fn(),
      setStocks: jest.fn().mockResolvedValue([]),
    };
    const service = serviceMock as unknown as StocksService;

    const controller = new StocksController(service);
    const result = await controller.setStocks({ stocks: undefined as never });

    expect(serviceMock.setStocks.mock.calls).toContainEqual([[]]);
    expect(result).toEqual({ stocks: [] });
  });
});
