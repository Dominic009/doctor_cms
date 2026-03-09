/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
  ParseIntPipe,
} from '@nestjs/common';
import { BlogService } from './blog.service';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '@prisma/client';

@Controller('blogs')
export class BlogController {
  constructor(private readonly blogService: BlogService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR, Role.SUPER_ADMIN)
  async create(@Body() createBlogDto: CreateBlogDto, @Request() req: any) {
    const blog = await this.blogService.create(createBlogDto, req.user.id);
    return {
      statusCode: 201,
      message: 'Blog created successfully as draft',
      data: blog,
    };
  }

  @Get()
  async findAll(@Request() req: any) {
    const userRole = req.user?.role || Role.PATIENT;
    const blogs = await this.blogService.findAll(userRole);
    return {
      statusCode: 200,
      message: 'Blogs retrieved successfully',
      data: blogs,
    };
  }

  @Get('public')
  async findPublic() {
    const blogs = await this.blogService.findPublic();
    return {
      statusCode: 200,
      message: 'Published blogs retrieved successfully',
      data: blogs,
    };
  }

  @Get('drafts')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR, Role.SUPER_ADMIN)
  async getDrafts() {
    const blogs = await this.blogService.getDrafts();
    return {
      statusCode: 200,
      message: 'Draft blogs retrieved successfully',
      data: blogs,
    };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const blog = await this.blogService.findOne(id);
    return {
      statusCode: 200,
      message: 'Blog retrieved successfully',
      data: blog,
    };
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR, Role.SUPER_ADMIN)
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateBlogDto: UpdateBlogDto,
  ) {
    const blog = await this.blogService.update(id, updateBlogDto);
    return {
      statusCode: 200,
      message: 'Blog updated successfully',
      data: blog,
    };
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.blogService.remove(id);
    return {
      statusCode: 200,
      message: 'Blog deleted successfully',
    };
  }

  @Patch(':id/publish')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  async publish(@Param('id', ParseIntPipe) id: number) {
    const blog = await this.blogService.publish(id);
    return {
      statusCode: 200,
      message: 'Blog published successfully',
      data: blog,
    };
  }

  @Patch(':id/unpublish')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  async unpublish(@Param('id', ParseIntPipe) id: number) {
    const blog = await this.blogService.unpublish(id);
    return {
      statusCode: 200,
      message: 'Blog unpublished successfully',
      data: blog,
    };
  }
}
