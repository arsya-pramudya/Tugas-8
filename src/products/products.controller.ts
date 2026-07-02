import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  BadRequestException,
} from '@nestjs/common';

import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Controller('products')
export class ProductsController {
  constructor(
    private readonly productsService:
      ProductsService,
  ) {}

  @Post()
  create(
    @Body() dto: CreateProductDto,
  ) {
    if (!dto.name) {
      throw new BadRequestException(
        'Name is required',
      );
    }

    if (
      dto.price == null ||
      dto.price < 0
    ) {
      throw new BadRequestException(
        'Price must be greater than or equal to 0',
      );
    }

    return this.productsService.create(dto);
  }

  @Get()
  findAll() {
    return this.productsService.findAll();
  }

  @Get('search')
  search(
    @Query('q') q: string,
  ) {
    return this.productsService.search(q);
  }

  @Get(':id')
  findOne(
    @Param('id') id: string,
  ) {
    return this.productsService.findOne(id);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateProductDto,
  ) {
    return this.productsService.update(
      id,
      dto,
    );
  }

  @Delete(':id')
  delete(
    @Param('id') id: string,
  ) {
    return this.productsService.delete(id);
  }
}