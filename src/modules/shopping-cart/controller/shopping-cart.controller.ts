import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ShoppingCartService } from '../service/shopping-cart.service';
import { CreateShoppingCartDto } from '../dto/create-shopping-cart.dto';
import { UpdateShoppingCartDto } from '../dto/update-shopping-cart.dto';
import { ApiBody, ApiResponse } from '@nestjs/swagger';
import { Roles } from '../../../common/decorators/roles.decorator';
import { RoleEnum } from '../../../common/enums/rol.enum';

@Controller('shopping-cart')
export class ShoppingCartController {
  constructor(private readonly shoppingCartService: ShoppingCartService) {}


  
  @Post('shopping-cart')
  @Roles(RoleEnum.CUSTOMER)
  @ApiResponse({ status: 201, description: 'Item added to shopping cart successfully' })
      @ApiResponse({ status: 400, description: 'Bad Request' })
      @ApiBody({ type: CreateShoppingCartDto, description: 'Data required to add an item to the shopping cart' })
  create(@Body() createShoppingCartDto: CreateShoppingCartDto) {
    return this.shoppingCartService.AddRToCart(createShoppingCartDto);
  }

  @Get()
  @Roles(RoleEnum.CUSTOMER)
  @ApiResponse({ status: 200, description: 'Items in shopping cart retrieved successfully' })
      @ApiResponse({ status: 400, description: 'Bad Request' })
      @ApiBody({ type: CreateShoppingCartDto, description: 'Data required to add an item to the shopping cart' })
  findAll() {
    return this.shoppingCartService.findAll();
  }

  @Get(':id')
  @Roles(RoleEnum.CUSTOMER)
  @ApiResponse({ status: 200, description: 'Shopping cart item retrieved successfully' })
      @ApiResponse({ status: 400, description: 'Bad Request' })
      @ApiBody({ type: CreateShoppingCartDto, description: 'Data required to add an item to the shopping cart' })
  findOne(@Param('id') id: string) {
    return this.shoppingCartService.findOne(+id);
  }

  @Patch(':id')
  @Roles(RoleEnum.CUSTOMER)
  @ApiResponse({ status: 201, description: 'Shopping cart item updated successfully' })
      @ApiResponse({ status: 400, description: 'Bad Request' })
      @ApiBody({ type: CreateShoppingCartDto, description: 'Data required to add an item to the shopping cart' })
  update(@Param('id') id: string, @Body() updateShoppingCartDto: UpdateShoppingCartDto) {
    return this.shoppingCartService.update(+id, updateShoppingCartDto);
  }

  @Delete(':id')
  @Roles(RoleEnum.CUSTOMER)
  @ApiResponse({ status: 200, description: 'Shopping cart item removed successfully' })
      @ApiResponse({ status: 400, description: 'Bad Request' })
      @ApiBody({ type: CreateShoppingCartDto, description: 'Data required to add an item to the shopping cart' })
  remove(@Param('id') id: string) {
    return this.shoppingCartService.remove(+id);
  }
}
