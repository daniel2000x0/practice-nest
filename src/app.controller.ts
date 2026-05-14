import { Body, Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('sendEmial')
   async sendEmail(
    @Body ()body: { to: string; subject: string; text: string },
   ): Promise<string> {
    return this.appService.getHello();
  }
}
