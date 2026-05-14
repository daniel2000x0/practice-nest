import { Body, Controller, Post } from '@nestjs/common';
import { MailService } from './mail.service';
import Email from '../../emails/invoice.email';
import { ApiBody, ApiResponse } from '@nestjs/swagger';
import { SendEmailDto } from './dto/SendEmail.dto';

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
      template: Email({ url: 'http://example.com' }),
    });

    return 'Email sent successfully';
        
    }
}
