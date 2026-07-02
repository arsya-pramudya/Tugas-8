import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import {
  Product,
  ProductDocument,
} from './schemas/product.schema';

import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name)
    private productModel: Model<ProductDocument>,
  ) {}

  async create(dto: CreateProductDto) {
    const product = new this.productModel(dto);
    return product.save();
  }

  async findAll() {
    return this.productModel.find().exec();
  }

  async findOne(id: string) {
    const product =
      await this.productModel.findById(id);

    if (!product) {
      throw new NotFoundException(
        `Product with ID ${id} not found`,
      );
    }

    return product;
  }

  async update(
    id: string,
    dto: UpdateProductDto,
  ) {
    const product =
      await this.productModel.findByIdAndUpdate(
        id,
        dto,
        { new: true },
      );

    if (!product) {
      throw new NotFoundException(
        `Product with ID ${id} not found`,
      );
    }

    return product;
  }

  async delete(id: string) {
    const product =
      await this.productModel.findByIdAndDelete(id);

    if (!product) {
      throw new NotFoundException(
        `Product with ID ${id} not found`,
      );
    }

    return {
      message:
        'Product deleted successfully',
    };
  }

  async search(keyword: string) {
    return this.productModel.find({
      name: {
        $regex: keyword,
        $options: 'i',
      },
    });
  }
}