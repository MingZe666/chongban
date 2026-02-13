import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma, Pet } from '@prisma/client';

@Injectable()
export class PetsService {
  constructor(private prisma: PrismaService) {}

  async create(data: Prisma.PetCreateInput): Promise<Pet> {
    return this.prisma.pet.create({
      data,
    });
  }

  async findAllByUser(userId: string): Promise<Pet[]> {
    return this.prisma.pet.findMany({
      where: { ownerId: userId },
    });
  }

  async findOne(id: string): Promise<Pet | null> {
    return this.prisma.pet.findUnique({
      where: { id },
    });
  }

  async update(id: string, data: Prisma.PetUpdateInput): Promise<Pet> {
    return this.prisma.pet.update({
      where: { id },
      data,
    });
  }

  async remove(id: string): Promise<Pet> {
    return this.prisma.pet.delete({
      where: { id },
    });
  }
}
