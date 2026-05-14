import { Module } from '@nestjs/common';
import { InvoicingService } from './service/invoicing.service';
import { Invoice } from './entities/invoicing.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([Invoice]),  ],

  providers: [InvoicingService],
  exports: [InvoicingService]
})
export class InvoicingModule {}
