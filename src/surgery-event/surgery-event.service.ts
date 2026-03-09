/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSurgeryEventDto } from './dto/create-surgery-event.dto';
import { UpdateSurgeryEventDto } from './dto/update-surgery-event.dto';
import { Permission, Role } from '@prisma/client';

@Injectable()
export class SurgeryEventService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createSurgeryEventDto: CreateSurgeryEventDto, userId: number) {
    const surgeryEvent = await this.prisma.surgeryEvent.create({
      data: {
        ...createSurgeryEventDto,
        createdById: userId,
        permission: Permission.PENDING,
      },
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    return surgeryEvent;
  }

  async findAll(userRole: Role) {
    if (userRole === Role.ADMIN || userRole === Role.SUPER_ADMIN) {
      return await this.prisma.surgeryEvent.findMany({
        include: {
          createdBy: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      });
    }

    return this.prisma.surgeryEvent.findMany({
      where: {
        permission: Permission.APPROVED,
      },
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findPublic() {
    return await this.prisma.surgeryEvent.findMany({
      where: {
        permission: Permission.APPROVED,
      },
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: number) {
    const surgeryEvent = await this.prisma.surgeryEvent.findUnique({
      where: { id },
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    if (!surgeryEvent) {
      throw new NotFoundException(`Surgery event with ID ${id} not found`);
    }

    return surgeryEvent;
  }

  async update(id: number, updateSurgeryEventDto: UpdateSurgeryEventDto) {
    await this.findOne(id);

    return this.prisma.surgeryEvent.update({
      where: { id },
      data: updateSurgeryEventDto,
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    await this.prisma.surgeryEvent.delete({
      where: { id },
    });

    return { message: 'Surgery event deleted successfully' };
  }

  async approve(id: number) {
    const surgeryEvent = await this.findOne(id);

    if (surgeryEvent.permission === Permission.APPROVED) {
      throw new BadRequestException('Surgery event is already approved');
    }

    return this.prisma.surgeryEvent.update({
      where: { id },
      data: {
        permission: Permission.APPROVED,
      },
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async removePermission(id: number) {
    const surgeryEvent = await this.findOne(id);

    if (surgeryEvent.permission === Permission.REMOVED) {
      throw new BadRequestException('Surgery event permission already removed');
    }

    return this.prisma.surgeryEvent.update({
      where: { id },
      data: {
        permission: Permission.REMOVED,
      },
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async getPendingApprovals() {
    return await this.prisma.surgeryEvent.findMany({
      where: {
        permission: Permission.PENDING,
      },
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}
