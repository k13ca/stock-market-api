import { Module } from '@nestjs/common';
import { PrismaModule } from '@/shared/database/prisma.module';
import { WalletsService } from './application/wallets.service';
import { WALLETS_REPOSITORY } from './domain/wallets.repository';
import { PrismaWalletsRepository } from './infrastructure/prisma-wallets.repository';
import { WalletsController } from './presentation/wallets.controller';

@Module({
  imports: [PrismaModule],
  providers: [
    WalletsService,
    {
      provide: WALLETS_REPOSITORY,
      useClass: PrismaWalletsRepository,
    },
  ],
  controllers: [WalletsController],
})
export class WalletsModule {}
