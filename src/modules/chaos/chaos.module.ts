import { Module } from '@nestjs/common';
import { ChaosController } from './presentation/chaos.controller';

@Module({
  controllers: [ChaosController],
})
export class ChaosModule {}
