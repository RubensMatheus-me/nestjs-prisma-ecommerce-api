import {
  Controller,
  Body,
  Post,
  Delete,
  Param,
  Patch,
} from '@nestjs/common';
import { CartItemService } from './cart-item.service';
import { CreateCartItemDto } from './dto/create-cart-item.dto';

@Controller('cart-item')
export class CartItemController {
  constructor(private service: CartItemService) {}

  @Post()
  create(@Body() dto: CreateCartItemDto) {
    return this.service.create(dto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.service.delete(+id);
  }

  @Patch(':id')
  updateQuantity(@Param('id') id: string, @Body() dto: CreateCartItemDto) {
    return this.service.updateQuantity(+id, dto.quantity);
  }
}
