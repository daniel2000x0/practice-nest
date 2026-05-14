import { Body, Controller, Post } from '@nestjs/common';

import { ApiBody, ApiResponse } from '@nestjs/swagger';
import { SendEmailDto } from '../dto/SendEmail.dto';
import { MailService } from '../service/mail.service';
import Email from '../../../emails/welcome.email';


@Controller('mail')
export class MailController {
    constructor(private readonly mailService: MailService){}

    @Post('sendEmail')
    @ApiResponse({ status: 201, description: 'Email sent successfully' })
    @ApiResponse({ status: 400, description: 'Bad Request' })
    @ApiBody({ type: SendEmailDto, description: 'Data required to send an email' })
    async getEmail( @Body() sendeEmailDto: SendEmailDto): Promise<string>{
        await this.mailService.sendEmail({
      ...sendeEmailDto,
      template: Email({
  url: 'http://example.com',
  appname: 'Ecommerce App',
  email: sendeEmailDto.email,
}),
    });

    return 'Email sent successfully';
        
    }
}
