import { Controller, HttpCode, Post } from '@nestjs/common';

@Controller('chaos')
export class ChaosController {
  @Post()
  @HttpCode(200)
  killInstance(): { ok: true } {
    setTimeout(() => {
      process.exit(1);
    }, 10);

    return { ok: true };
  }
}
