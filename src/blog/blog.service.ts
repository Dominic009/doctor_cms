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
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';
import { Permission, Role } from '@prisma/client';

@Injectable()
export class BlogService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createBlogDto: CreateBlogDto, userId: number) {
    const blog = await this.prisma.blog.create({
      data: {
        ...createBlogDto,
        authorId: userId,
        permission: Permission.DRAFT,
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    return blog;
  }

  async findAll(userRole: Role) {
    if (userRole === Role.ADMIN || userRole === Role.SUPER_ADMIN) {
      return await this.prisma.blog.findMany({
        include: {
          author: {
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

    return this.prisma.blog.findMany({
      where: {
        permission: Permission.APPROVED,
      },
      include: {
        author: {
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
    return await this.prisma.blog.findMany({
      where: {
        permission: Permission.APPROVED,
      },
      include: {
        author: {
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
    const blog = await this.prisma.blog.findUnique({
      where: { id },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    if (!blog) {
      throw new NotFoundException(`Blog with ID ${id} not found`);
    }

    return blog;
  }

  async update(id: number, updateBlogDto: UpdateBlogDto) {
    await this.findOne(id);

    return this.prisma.blog.update({
      where: { id },
      data: updateBlogDto,
      include: {
        author: {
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

    await this.prisma.blog.delete({
      where: { id },
    });

    return { message: 'Blog deleted successfully' };
  }

  async publish(id: number) {
    const blog = await this.findOne(id);

    if (blog.permission === Permission.APPROVED) {
      throw new BadRequestException('Blog is already published');
    }

    return this.prisma.blog.update({
      where: { id },
      data: {
        permission: Permission.APPROVED,
        publishedAt: new Date(),
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async unpublish(id: number) {
    const blog = await this.findOne(id);

    if (blog.permission === Permission.DRAFT) {
      throw new BadRequestException('Blog is already a draft');
    }

    return this.prisma.blog.update({
      where: { id },
      data: {
        permission: Permission.DRAFT,
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async getDrafts() {
    return await this.prisma.blog.findMany({
      where: {
        permission: Permission.DRAFT,
      },
      include: {
        author: {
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
