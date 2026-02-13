import { PetsService } from './pets.service';
import { CreatePetDto } from './dto/create-pet.dto';
export declare class PetsController {
    private readonly petsService;
    constructor(petsService: PetsService);
    create(req: any, createPetDto: CreatePetDto): Promise<{
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        breed: string | null;
        birthday: Date | null;
        gender: string | null;
        weight: number | null;
        ownerId: string;
    }>;
    findAll(req: any): Promise<{
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        breed: string | null;
        birthday: Date | null;
        gender: string | null;
        weight: number | null;
        ownerId: string;
    }[]>;
    findOne(id: string): Promise<{
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        breed: string | null;
        birthday: Date | null;
        gender: string | null;
        weight: number | null;
        ownerId: string;
    } | null>;
    update(id: string, updatePetDto: Partial<CreatePetDto>): Promise<{
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        breed: string | null;
        birthday: Date | null;
        gender: string | null;
        weight: number | null;
        ownerId: string;
    }>;
    remove(id: string): Promise<{
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        breed: string | null;
        birthday: Date | null;
        gender: string | null;
        weight: number | null;
        ownerId: string;
    }>;
}
