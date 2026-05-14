import { Module } from '@nestjs/common';
import { OrdersService } from './service/orders.service';
import { OrdersController } from './controller/orders.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from './entities/order.entity';

import { Customer } from '../customer/entities/customer.entity';
import { Country } from '../country/entities/country.entity';
import { OrderDetail } from '../orders-details/entities/orders-detail.entity';
import { InvoicingModule } from '../invoicing/invoicing.module';
import { CustomerModule } from '../customer/customer.module';
import { ProductsModule } from '../products/products.module';

@Module({
  imports:[TypeOrmModule.forFeature([Order,OrderDetail,Customer, Country ]),InvoicingModule,CustomerModule,ProductsModule],

  controllers: [OrdersController],
  providers: [OrdersService],
   exports: [OrdersService], 
})
export class OrdersModule {}
