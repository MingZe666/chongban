import { PrismaService } from '../prisma/prisma.service';
import { Prisma, Pet } from '@prisma/client';
export declare class PetsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(data: Prisma.PetCreateInput): Promise<Pet>;
    findAllByUser(userId: string): Promise<Pet[]>;
    findOne(id: string): Promise<Pet | null>;
    update(id: string, data: Prisma.PetUpdateInput): Promise<Pet>;
    remove(id: string): Promise<Pet>;
}
