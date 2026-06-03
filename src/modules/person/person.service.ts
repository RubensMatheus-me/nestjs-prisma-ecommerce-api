import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreatePersonDto } from './dto/create-person.dto';
import { UpdatePersonDto } from './dto/update-person.dto';

@Injectable()
export class PersonService {
  constructor(private prismaService: PrismaService) {}

  create(data: CreatePersonDto) {
    return this.prismaService.prisma.person.create({ data });
  }

  findAll() {
    return this.prismaService.prisma.person.findMany();
  }

  findOne(id: number) {
    return this.prismaService.prisma.person.findUnique({ where: { id } });
  }

  update(id: number, data: UpdatePersonDto) {
    return this.prismaService.prisma.person.update({
      where: { id },
      data: data,
    });
  }

  delete(id: number) {
    return this.prismaService.prisma.person.delete({ where: { id } });
  }
}
