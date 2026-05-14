import { Module } from '@nestjs/common';
import { InvoicingService } from './invoicing.service';
import { InvoicingController } from './invoicing.controller';
import { PaymentModule } from '../payment/payment.module';

import { Invoice } from './entities/invoicing.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([Invoice]),  ],
  controllers: [InvoicingController],
  providers: [InvoicingService],
  exports: [InvoicingService]
})
export class InvoicingModule {}
