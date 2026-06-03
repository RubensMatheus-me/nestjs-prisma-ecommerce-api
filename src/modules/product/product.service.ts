import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductService {
  constructor(private readonly prismaService: PrismaService) {}

  create(data: CreateProductDto) {
    return this.prismaService.prisma.product.create({ data });
  }

  findAll() {
    return this.prismaService.prisma.product.findMany();
  }

  findOne(id: number) {
    return this.prismaService.prisma.product.findUnique({ where: { id } });
  }

  update(id: number, data: UpdateProductDto) {
    return this.prismaService.prisma.product.update({
      where: { id },
      data: data,
    });
  }

  delete(id: number) {
    return this.prismaService.prisma.product.delete({ where: { id } });
  }
}
