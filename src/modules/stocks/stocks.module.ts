import { Module } from '@nestjs/common';
import { PrismaModule } from '@/shared/database/prisma.module';
import { StocksService } from './application/stocks.service';
import { STOCKS_REPOSITORY } from './domain/stocks.repository';
import { PrismaStocksRepository } from './infrastructure/prisma-stocks.repository';
import { StocksController } from './presentation/stocks.controller';

@Module({
  imports: [PrismaModule],
  controllers: [StocksController],
  providers: [
    StocksService,
    {
      provide: STOCKS_REPOSITORY,
      useClass: PrismaStocksRepository,
    },
  ],
  exports: [StocksService],
})
export class StocksModule {}
