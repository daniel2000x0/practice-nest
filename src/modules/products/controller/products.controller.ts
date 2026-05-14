import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Query } from '@nestjs/common';

import { CreateProductDto } from '../dto/create-product.dto';
import { UpdateProductDto } from '../dto/update-product.dto';
import { ProductsService } from '../service/products.service';
import { JwtGuard } from '../../auth/guards/jwt/jwt.guard';
import { PaginationDto } from '../../../common/dto/Pagination.dto';
import { Roles } from '../../../common/decorators/roles.decorator';
import { RoleEnum } from '../../../common/enums/rol.enum';
import { ApiBody, ApiResponse, ApiTags } from '@nestjs/swagger';
@ApiTags('products')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}
  //@UseGuards(JwtGuard)
  @Roles(RoleEnum.ADMIN)
  @Post()
   @ApiResponse({ status: 201,  description : 'Product   created' })
    @ApiResponse({ status: 401, description : 'Conflict - Product not saved' })
    @ApiBody({type : CreateProductDto, description: 'Data required to login' })
  create(@Body() createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }
  @UseGuards(JwtGuard)
  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.productsService.findAll(paginationDto);
  }
  @UseGuards(JwtGuard)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(+id);
  }
   @Roles(RoleEnum.ADMIN)
  @Patch(':id')
    @ApiResponse({ status: 200, description: 'Product updated successfully' })
  @ApiResponse({ status: 404, description: 'Product not found' })
  @ApiResponse({ status: 403, description: 'Forbidden - You do not have permission to access this resource' })
  update(@Param('id') id: number, @Body() updateProductDto: UpdateProductDto) {
    return this.productsService.update(id, updateProductDto);
  }
   @Roles(RoleEnum.ADMIN)

  @Delete(':id')
    @ApiResponse({ status: 200, description: 'Product deleted successfully' })
  @ApiResponse({ status: 404, description: 'Product not found' })
  @ApiResponse({ status: 403, description: 'Forbidden - You do not have permission to access this resource' })
  remove(@Param('id') id: string) {
    return this.productsService.remove(+id);
  }
}
