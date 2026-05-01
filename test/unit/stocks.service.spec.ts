import { BadRequestException } from '@nestjs/common';
import { StocksService } from '@/modules/stocks/application/stocks.service';
import {
  StocksRepository,
  UpsertStockInput,
} from '@/modules/stocks/domain/stocks.repository';

describe('StocksService (unit)', () => {
  const now = new Date('2026-01-01T00:00:00.000Z');
  const stockA = {
    id: '1',
    name: 'AAPL',
    quantity: 2,
    createdAt: now,
    updatedAt: now,
  };

  const createRepositoryMock = (): jest.Mocked<StocksRepository> => ({
    findAll: jest.fn(),
    findByName: jest.fn(),
    upsert: jest.fn(),
    setState: jest.fn(),
  });

  it('setStocks validates and delegates to repository', async () => {
    const repository = createRepositoryMock();
    repository.setState.mockResolvedValue([stockA]);

    const service = new StocksService(repository);
    const input: UpsertStockInput[] = [{ name: ' aapl ', quantity: 2 }];

    const result = await service.setStocks(input);

    expect(repository.setState.mock.calls).toContainEqual([input]);
    expect(result).toEqual([stockA]);
  });

  it('setStocks rejects negative quantity', () => {
    const repository = createRepositoryMock();
    const service = new StocksService(repository);

    expect(() => service.setStocks([{ name: 'AAPL', quantity: -1 }])).toThrow(
      BadRequestException,
    );
  });
});
