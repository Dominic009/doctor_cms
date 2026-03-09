/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-return */
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateServiceHourDto } from './dto/create-service-hour.dto';
import { UpdateServiceHourDto } from './dto/update-service-hour.dto';

@Injectable()
export class ServiceHourService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createServiceHourDto: CreateServiceHourDto) {
    return await this.prisma.serviceHour.create({
      data: createServiceHourDto,
      include: {
        service: true,
      },
    });
  }

  async findAll() {
    return await this.prisma.serviceHour.findMany({
      where: {
        isAvailable: true,
      },
      include: {
        service: true,
      },
      orderBy: [{ dayOfWeek: 'asc' }, { startTime: 'asc' }],
    });
  }

  async findByService(serviceId: number) {
    return await this.prisma.serviceHour.findMany({
      where: {
        serviceId,
        isAvailable: true,
      },
      orderBy: [{ dayOfWeek: 'asc' }, { startTime: 'asc' }],
    });
  }

  async findOne(id: number) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const serviceHour = await this.prisma.serviceHour.findUnique({
      where: { id },
      include: {
        service: true,
      },
    });

    if (!serviceHour) {
      throw new NotFoundException(`Service hour with ID ${id} not found`);
    }

    return serviceHour;
  }

  async update(id: number, updateServiceHourDto: UpdateServiceHourDto) {
    await this.findOne(id);

    return this.prisma.serviceHour.update({
      where: { id },
      data: updateServiceHourDto,
      include: {
        service: true,
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    await this.prisma.serviceHour.delete({
      where: { id },
    });

    return { message: 'Service hour deleted successfully' };
  }
}
