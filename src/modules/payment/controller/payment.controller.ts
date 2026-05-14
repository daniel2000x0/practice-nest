import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';

import { CreatePaymentDto } from '../dto/create-payment.dto';
import { UpdatePaymentDto } from '../dto/update-payment.dto';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreateStripeCustomerDto } from '../dto/create-strip.dto';
import { Roles } from '../../../common/decorators/roles.decorator';
import { RoleEnum } from '../../../common/enums/rol.enum';
import { PaymentService } from '../service/payment.service';
@ApiTags('Payments / Stripe')
@ApiBearerAuth()
@Controller('payment')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}
  @Roles(RoleEnum.CUSTOMER)
  @Post()
  @ApiOperation({
    summary: 'Create payment',
    description:
      'Creates a new payment for an ecommerce order.',
  })

  @ApiBody({
    type: CreatePaymentDto,
  })

  @ApiResponse({
    status: 201,
    description: 'Payment created successfully',
  })

  @ApiResponse({
    status: 400,
    description: 'Invalid payment data',
  })

  @ApiResponse({
    status: 403,
    description: 'Forbidden',
  })

  create(@Body() createPaymentDto: CreatePaymentDto) {
    return this.paymentService.create(createPaymentDto);
  }
  @Roles(RoleEnum.ADMIN)
  @Get()

  @ApiOperation({
    summary: 'Get all payments',
    description:
      'Returns a list of all registered payments.',
  })

  @ApiResponse({
    status: 200,
    description: 'Payments retrieved successfully',
  })

  @ApiResponse({
    status: 403,
    description: 'Forbidden',
  })

  findAll() {
    return this.paymentService.findAll();
  }
 @Roles(RoleEnum.CUSTOMER)

  @Get(':id')

  @ApiOperation({
    summary: 'Get payment by ID',
    description:
      'Returns a payment using its identifier.',
  })

  @ApiParam({
    name: 'id',
    example: 1,
    description: 'Payment ID',
  })

  @ApiResponse({
    status: 200,
    description: 'Payment found successfully',
  })

  @ApiResponse({
    status: 404,
    description: 'Payment not found',
  })

  @ApiResponse({
    status: 403,
    description: 'Forbidden',
  })

  findOne(@Param('id') id: string) {
    return this.paymentService.findOne(+id);
  }

  @Roles(RoleEnum.ADMIN)

  @Patch(':id')

  @ApiOperation({
    summary: 'Update payment',
    description:
      'Updates an existing payment.',
  })

  @ApiParam({
    name: 'id',
    example: 1,
    description: 'Payment ID',
  })

  @ApiBody({
    type: UpdatePaymentDto,
  })

  @ApiResponse({
    status: 200,
    description: 'Payment updated successfully',
  })

  @ApiResponse({
    status: 404,
    description: 'Payment not found',
  })

  @ApiResponse({
    status: 403,
    description: 'Forbidden',
  })

  update(@Param('id') id: string, @Body() updatePaymentDto: UpdatePaymentDto) {
    return this.paymentService.update(+id, updatePaymentDto);
  }

  //@Delete(':id')
 // remove(@Param('id') id: string) {
  //  return this.paymentService.remove(+id);
 //// }

  // Endpoints específicos de Stripe
  @Post('stripe/create-intent')
    @ApiResponse({ status: 200, description: 'User updated successfully' })
    @ApiResponse({ status: 404, description: 'User not found' })
    @ApiResponse({ status: 403, description: 'Forbidden - You do not have permission to access this resource' })
  async createStripePaymentIntent(@Body() body: { amount: number; currency?: string }) {
    const { amount, currency = 'usd' } = body;
    return this.paymentService.createStripePaymentIntent(amount, currency);
  }

@Post('stripe/confirm/:paymentIntentId')

  @ApiOperation({
    summary: 'Confirm Stripe payment',
    description:
      'Confirms a Stripe payment intent after payment completion.',
  })

  @ApiParam({
    name: 'paymentIntentId',
    example: 'pi_3Nk2abc123',
    description: 'Stripe payment intent identifier',
  })

  @ApiResponse({
    status: 200,
    description: 'Payment confirmed successfully',
  })

  @ApiResponse({
    status: 404,
    description: 'Payment intent not found',
  })

  async confirmStripePayment(@Param('paymentIntentId') paymentIntentId: string) {
    return this.paymentService.confirmStripePayment(paymentIntentId);
  }

   @Post('stripe/customer')

  @ApiOperation({
    summary: 'Create Stripe customer',
    description:
      'Creates a Stripe customer associated with the ecommerce user.',
  })

  @ApiBody({
    type: CreateStripeCustomerDto,
  })

  @ApiResponse({
    status: 201,
    description: 'Stripe customer created successfully',
  })

  @ApiResponse({
    status: 400,
    description: 'Invalid customer data',
  })
  async createStripeCustomer( @Body() body: CreateStripeCustomerDto,) {
    const { email, name } = body;
    return this.paymentService.createStripeCustomer(email, name);
  }

  @Get('stripe/health')
   @ApiOperation({
    summary: 'Stripe health check',
    description:
      'Checks if the Stripe payment service is available.',
  })

  @ApiResponse({
    status: 200,
    description: 'Stripe service is running correctly',
  })
  async stripeHealthCheck() {
    return { status: 'Stripe service is running', timestamp: new Date() };
  }


}
