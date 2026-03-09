/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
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
import { HeroSlideService } from './hero-slide.service';
import { CreateHeroSlideDto } from './dto/create-hero-slide.dto';
import { UpdateHeroSlideDto } from './dto/update-hero-slide.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { Role } from '@prisma/client';

@ApiTags('Hero Slides')
@Controller('hero-slides')
export class HeroSlideController {
  constructor(private readonly heroSlideService: HeroSlideService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR, Role.SUPER_ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new hero slide' })
  @ApiResponse({ status: 201, description: 'Hero slide created successfully' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  async create(
    @Body() createHeroSlideDto: CreateHeroSlideDto,
    @Request() req: any,
  ) {
    const heroSlide = await this.heroSlideService.create(
      createHeroSlideDto,
      req.user.id,
    );
    return {
      statusCode: 201,
      message: 'Hero slide created successfully. Pending approval.',
      data: heroSlide,
    };
  }

  @Get()
  @ApiOperation({
    summary: 'Get all hero slides (admin) or approved slides (public)',
  })
  @ApiResponse({ status: 200, description: 'Success' })
  async findAll(@Request() req: any) {
    const userRole = req.user?.role || Role.PATIENT;
    const heroSlides = await this.heroSlideService.findAll(userRole);
    return {
      statusCode: 200,
      message: 'Hero slides retrieved successfully',
      data: heroSlides,
    };
  }

  @Get('active')
  @ApiOperation({ summary: 'Get active (approved) hero slides for public' })
  @ApiResponse({ status: 200, description: 'Success' })
  async findActive() {
    const heroSlides = await this.heroSlideService.findActive();
    return {
      statusCode: 200,
      message: 'Active hero slides retrieved successfully',
      data: heroSlides,
    };
  }

  @Get('pending')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get pending hero slides for approval' })
  @ApiResponse({ status: 200, description: 'Success' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  async getPendingApprovals() {
    const heroSlides = await this.heroSlideService.getPendingApprovals();
    return {
      statusCode: 200,
      message: 'Pending hero slides retrieved successfully',
      data: heroSlides,
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a hero slide by ID' })
  @ApiResponse({ status: 200, description: 'Success' })
  @ApiResponse({ status: 404, description: 'Hero slide not found' })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const heroSlide = await this.heroSlideService.findOne(id);
    return {
      statusCode: 200,
      message: 'Hero slide retrieved successfully',
      data: heroSlide,
    };
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR, Role.SUPER_ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a hero slide' })
  @ApiResponse({ status: 200, description: 'Hero slide updated successfully' })
  @ApiResponse({ status: 404, description: 'Hero slide not found' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateHeroSlideDto: UpdateHeroSlideDto,
  ) {
    const heroSlide = await this.heroSlideService.update(
      id,
      updateHeroSlideDto,
    );
    return {
      statusCode: 200,
      message: 'Hero slide updated successfully',
      data: heroSlide,
    };
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete a hero slide' })
  @ApiResponse({ status: 200, description: 'Hero slide deleted successfully' })
  @ApiResponse({ status: 404, description: 'Hero slide not found' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.heroSlideService.remove(id);
    return {
      statusCode: 200,
      message: 'Hero slide deleted successfully',
    };
  }

  @Patch(':id/approve')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Approve a hero slide' })
  @ApiResponse({ status: 200, description: 'Hero slide approved successfully' })
  @ApiResponse({ status: 400, description: 'Already approved' })
  @ApiResponse({ status: 404, description: 'Hero slide not found' })
  async approve(@Param('id', ParseIntPipe) id: number) {
    const heroSlide = await this.heroSlideService.approve(id);
    return {
      statusCode: 200,
      message: 'Hero slide approved successfully',
      data: heroSlide,
    };
  }

  @Patch(':id/remove-permission')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Remove permission/ deactivate a hero slide' })
  @ApiResponse({
    status: 200,
    description: 'Hero slide permission removed successfully',
  })
  @ApiResponse({ status: 400, description: 'Already removed' })
  @ApiResponse({ status: 404, description: 'Hero slide not found' })
  async removePermission(@Param('id', ParseIntPipe) id: number) {
    const heroSlide = await this.heroSlideService.removePermission(id);
    return {
      statusCode: 200,
      message: 'Hero slide permission removed successfully',
      data: heroSlide,
    };
  }
}
