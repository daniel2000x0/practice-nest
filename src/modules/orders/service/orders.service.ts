import { Injectable } from '@nestjs/common';
import { CreateOrderDto } from '../dto/create-order.dto';
import { UpdateOrderDto } from '../dto/update-order.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Order } from '../entities/order.entity';
import { DataSource, Repository } from 'typeorm';
import { OrderDetail } from '../../orders-details/entities/orders-detail.entity';
import { InvoicingService } from '../../invoicing/service/invoicing.service';
import { InvoiceData } from '../../invoicing/interfaces/invoice.interface';
import { IVA } from '../../../constants/constants.global';
import { CustomerService } from '../../customer/service/customer.service';
import { ProductsService } from '../../products/service/products.service';

@Injectable()
export class OrdersService {
 constructor(
  private datasource: DataSource,
  @InjectRepository(Order)
  private readonly orderRepository :  Repository<Order>,
  //@InjectRepository(OrderDetail)
  //private readonly orderDetailRepository : Repository<OrderDetail>,
  private   invoicingService: InvoicingService,
  private customerService: CustomerService,
  private productService: ProductsService,
   
){}
  async create(createOrderDto: CreateOrderDto) {
    return this.registerorder(createOrderDto);
  }


  async registerorder(createOrderDto: CreateOrderDto) {
    const queryRunner = this.datasource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const { orderDetails } = createOrderDto;

      // Calcular el total de la orden
      const subtotal = orderDetails.reduce((acc, item) => acc + (item.quantity * item.unitprice), 0);
    const  ivatotal = subtotal * IVA;
    const total = subtotal + ivatotal;
      // Crear y guardar la orden
      const order = await queryRunner.manager.save(Order, {
        customer: { id: createOrderDto.customer_id },
        country_id: createOrderDto.country_id,
        city: createOrderDto.city,
        region: createOrderDto.region,
        address: createOrderDto.address,
        phone: createOrderDto.phone,
        subtotal,
        iva:  Number(ivatotal.toFixed(2)), // Suponiendo un IVA del 21%
        total: Number(total.toFixed(2)), // Total con IVA incluido
      });

      // Crear y guardar los detalles de la orden
      const orderDetailsEntities = orderDetails.map(detail => ({
        order: { id: order.id },
        product: { id: detail.productid },
        quantity: detail.quantity,
        unit_price: detail.unitprice,
        discount: detail.discount || 0,
        total: detail.quantity * detail.unitprice * (1 - (detail.discount || 0) / 100),
      }));

      await queryRunner.manager.save(OrderDetail, orderDetailsEntities);

      // Confirmar la transacción
      await queryRunner.commitTransaction();
   
         const customer =  await this.customerService.findOne(createOrderDto.customer_id);

const productsId = orderDetails.map(detail => detail.productid)
const productDb = await  this.productService.findProducts(productsId);
const productMap = new Map(
   productDb.map(product => [product.id, product]),
);

const  products =  await Promise.all(orderDetails.map(async detail => {
 // const product = await this.productService.findOne(detail.productid);
 const  product  =  productMap.get(detail.productid)
  return{
     name: product?.name || 'Producto desconocido',
quantity: detail.quantity,
          priceUnit: detail.unitprice,
          subtotal: detail.quantity * detail.unitprice * (1 - (detail.discount || 0) / 100)
  }
}));

         const invoicingData : InvoiceData = { 
          customer:{
            name: customer.firstname,
            email: customer.email,
          
          },
    products: products,
     subtotal: subtotal,
   iva: ivatotal,
   total: total

          };
    const invoicingdata =   await this.invoicingService.generateInvoicePdf(invoicingData); 
      return { order, orderDetails: orderDetailsEntities ,message: 'email  seended'};
    } catch (error: any) {
      // Revertir la transacción en caso de error
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      // Liberar el queryRunner
      await queryRunner.release();
    }
  }


   async  update(id: number, updateOrderDto: UpdateOrderDto) {
    const queryRunner = this.datasource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const order = await queryRunner.manager.findOne(Order, { where: { id } });
      if (!order) {
        throw new Error(`Order with id ${id} not found`);
      }
      const  updateorder = await  queryRunner.manager.save(Order, { ...order, ...updateOrderDto });
    } catch (error) {
      
    }


    return 
  }

  findAll() {
    return `This action returns all orders`;
  }

  findOne(id: number) {
    const order = this.orderRepository.findOne({
      where: { id },
    });
    return{order, message: 'Order found successfully'};
  }

 
  remove(id: number) {
    return `This action removes a #${id} order`;
  }
}
