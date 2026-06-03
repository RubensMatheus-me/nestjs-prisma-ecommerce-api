import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateCartDto } from './dto/create-cart.dto';

@Injectable()
export class CartService {
  constructor(private readonly prismaService: PrismaService) {}

  async getOrCreate(personId: number) {
    let cart = await this.prismaService.prisma.cart.findUnique({
      where: { id: personId },
    });

    if (!cart) {
      cart = await this.prismaService.prisma.cart.create({
        data: { personId },
      });
    }

    return cart;
  }

  async create(data: CreateCartDto) {
    return this.prismaService.prisma.cart.create({ data });
  }

  async delete(id: number) {
    const deleted = await this.prismaService.prisma.cart.delete({
      where: { id },
    });

    if (!deleted) {
      throw new Error('Carrinho não encontrado');
    }
    return deleted;
  }

  async findOne(id: number) {
    const cart = await this.prismaService.prisma.cart.findUnique({
      where: { id },
      include: {
        person: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    if (!cart) {
      throw new Error(`Carrinho id: ${id} não encontrado`);
    }

    const total = cart.items.reduce((acc, item) => {
      return acc + item.quantity * item.product.price;
    }, 0);

    return {
      ...cart,
      total,
    };
  }

  async findAll() {
    return this.prismaService.prisma.cart.findMany({
      include: {
        person: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    });
  }
}
