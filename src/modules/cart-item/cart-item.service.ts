import { Injectable } from '@nestjs/common';
import { CreateCartItemDto } from './dto/create-cart-item.dto';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class CartItemService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateCartItemDto) {
    const product = await this.prisma.product.findUnique({
      where: { id: data.productId },
    });

    if (!product) {
      throw new Error('Produto não encontrado');
    }

    if (product.stock < data.quantity) {
      throw new Error('Estoque insuficiente');
    }

    const cartItems = await this.prisma.cartItem.create({ data });

    await this.prisma.product.update({
      where: { id: data.productId },
      data: {
        stock: {
          decrement: data.quantity,
        },
      },
    });

    return cartItems;
  }

  async delete(id: number) {
    return this.prisma.cart.delete({ where: { id } });
  }

  updateQuantity(id: number, quantity: number) {
    return this.prisma.cartItem.update({
      where: { id },
      data: { quantity },
    });
  }
}
