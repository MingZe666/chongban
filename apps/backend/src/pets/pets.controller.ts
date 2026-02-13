import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { PetsService } from './pets.service';
import { CreatePetDto } from './dto/create-pet.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('pets')
@UseGuards(JwtAuthGuard)
export class PetsController {
  constructor(private readonly petsService: PetsService) {}

  @Post()
  create(@Request() req: any, @Body() createPetDto: CreatePetDto) {
    const ownerId = req.user.userId;
    // Map DTO to Prisma input. Assuming birthday string to Date conversion if needed
    return this.petsService.create({
      ...createPetDto,
      birthday: createPetDto.birthday ? new Date(createPetDto.birthday) : undefined,
      owner: { connect: { id: ownerId } },
    });
  }

  @Get()
  findAll(@Request() req: any) {
    return this.petsService.findAllByUser(req.user.userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.petsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePetDto: Partial<CreatePetDto>) {
    // Basic update logic
    return this.petsService.update(id, {
        ...updatePetDto,
        birthday: updatePetDto.birthday ? new Date(updatePetDto.birthday) : undefined,
    });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.petsService.remove(id);
  }
}
