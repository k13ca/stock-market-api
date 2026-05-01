import { Module } from '@nestjs/common';
import { AuditModule } from '@/modules/audit/audit.module';
import { ChaosModule } from '@/modules/chaos/chaos.module';
import { StocksModule } from '@/modules/stocks/stocks.module';
import { WalletsModule } from '@/modules/wallets/wallets.module';

@Module({
  imports: [StocksModule, WalletsModule, AuditModule, ChaosModule],
})
export class AppModule {}
