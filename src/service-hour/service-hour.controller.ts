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
  ParseIntPipe,
} from '@nestjs/common';
import { ServiceHourService } from './service-hour.service';
import { CreateServiceHourDto } from './dto/create-service-hour.dto';
import { UpdateServiceHourDto } from './dto/update-service-hour.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '@prisma/client';

@Controller('service-hours')
export class ServiceHourController {
  constructor(private readonly serviceHourService: ServiceHourService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  async create(@Body() createServiceHourDto: CreateServiceHourDto) {
    const serviceHour =
      await this.serviceHourService.create(createServiceHourDto);
    return {
      statusCode: 201,
      message: 'Service hour created successfully',
      data: serviceHour,
    };
  }

  @Get()
  async findAll() {
    const serviceHours = await this.serviceHourService.findAll();
    return {
      statusCode: 200,
      message: 'Service hours retrieved successfully',
      data: serviceHours,
    };
  }

  @Get('service/:serviceId')
  async findByService(@Param('serviceId', ParseIntPipe) serviceId: number) {
    const serviceHours = await this.serviceHourService.findByService(serviceId);
    return {
      statusCode: 200,
      message: 'Service hours retrieved successfully',
      data: serviceHours,
    };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const serviceHour = await this.serviceHourService.findOne(id);
    return {
      statusCode: 200,
      message: 'Service hour retrieved successfully',
      data: serviceHour,
    };
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateServiceHourDto: UpdateServiceHourDto,
  ) {
    const serviceHour = await this.serviceHourService.update(
      id,
      updateServiceHourDto,
    );
    return {
      statusCode: 200,
      message: 'Service hour updated successfully',
      data: serviceHour,
    };
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.serviceHourService.remove(id);
    return {
      statusCode: 200,
      message: 'Service hour deleted successfully',
    };
  }
}
