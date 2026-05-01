import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  Post,
} from '@nestjs/common';
import { MESSAGES } from '@/shared/contracts/messages';
import { OPERATION_TYPES } from '@/shared/contracts/operation-type';
import { WalletsService } from '../application/wallets.service';
import { WalletOperationDto } from './dto/wallet-operation.dto';
import {
  toWalletResponseDto,
  WalletResponseDto,
} from './dto/wallet-response.dto';

@Controller('wallets')
export class WalletsController {
  constructor(private readonly walletsService: WalletsService) {}

  @Post(':walletId/stocks/:stockName')
  @HttpCode(200)
  async trade(
    @Param('walletId') walletId: string,
    @Param('stockName') stockName: string,
    @Body() body: WalletOperationDto,
  ): Promise<void> {
    if (!OPERATION_TYPES.includes(body.type)) {
      throw new BadRequestException(MESSAGES.OPERATION_TYPE_INVALID);
    }

    await this.walletsService.trade(walletId, stockName, body.type);
  }

  @Get(':walletId')
  async getWallet(
    @Param('walletId') walletId: string,
  ): Promise<WalletResponseDto> {
    const wallet = await this.walletsService.getWallet(walletId);

    return toWalletResponseDto(wallet);
  }

  @Get(':walletId/stocks/:stockName')
  async getWalletStockQuantity(
    @Param('walletId') walletId: string,
    @Param('stockName') stockName: string,
  ): Promise<number> {
    return this.walletsService.getWalletStockQuantity(walletId, stockName);
  }
}
