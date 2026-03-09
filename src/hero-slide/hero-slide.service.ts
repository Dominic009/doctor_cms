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
import { CreateHeroSlideDto } from './dto/create-hero-slide.dto';
import { UpdateHeroSlideDto } from './dto/update-hero-slide.dto';
import { Permission, Role } from '@prisma/client';

@Injectable()
export class HeroSlideService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createHeroSlideDto: CreateHeroSlideDto, userId: number) {
    const heroSlide = await this.prisma.heroSlide.create({
      data: {
        ...createHeroSlideDto,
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

    return heroSlide;
  }

  async findAll(userRole: Role) {
    // Admin/Super Admin can see all slides
    if (userRole === Role.ADMIN || userRole === Role.SUPER_ADMIN) {
      return await this.prisma.heroSlide.findMany({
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

    // Other users can only see approved slides
    return this.prisma.heroSlide.findMany({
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

  async findActive() {
    // Public endpoint - only approved slides
    return await this.prisma.heroSlide.findMany({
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
    const heroSlide = await this.prisma.heroSlide.findUnique({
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

    if (!heroSlide) {
      throw new NotFoundException(`Hero slide with ID ${id} not found`);
    }

    return heroSlide;
  }

  async update(id: number, updateHeroSlideDto: UpdateHeroSlideDto) {
    await this.findOne(id); // Check if exists

    const heroSlide = await this.prisma.heroSlide.update({
      where: { id },
      data: updateHeroSlideDto,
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

    return heroSlide;
  }

  async remove(id: number) {
    await this.findOne(id); // Check if exists

    await this.prisma.heroSlide.delete({
      where: { id },
    });

    return { message: 'Hero slide deleted successfully' };
  }

  async approve(id: number) {
    const heroSlide = await this.findOne(id);

    if (heroSlide.permission === Permission.APPROVED) {
      throw new BadRequestException('Hero slide is already approved');
    }

    return this.prisma.heroSlide.update({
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
    const heroSlide = await this.findOne(id);

    if (heroSlide.permission === Permission.REMOVED) {
      throw new BadRequestException('Hero slide permission already removed');
    }

    return this.prisma.heroSlide.update({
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
    return await this.prisma.heroSlide.findMany({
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
