/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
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
import { AppointmentService } from './appointment.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '@prisma/client';

@Controller('appointments')
export class AppointmentController {
  constructor(private readonly appointmentService: AppointmentService) {}

  @Post()
  async create(
    @Body() createAppointmentDto: CreateAppointmentDto,
    @Request() req: any,
  ) {
    const userId = req.user?.id;
    const appointment = await this.appointmentService.create(
      createAppointmentDto,
      userId,
    );
    return {
      statusCode: 201,
      message: 'Appointment booked successfully. Pending confirmation.',
      data: appointment,
    };
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN, Role.STAFF)
  async findAll() {
    const appointments = await this.appointmentService.findAll();
    return {
      statusCode: 200,
      message: 'Appointments retrieved successfully',
      data: appointments,
    };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const appointment = await this.appointmentService.findOne(id);
    return {
      statusCode: 200,
      message: 'Appointment retrieved successfully',
      data: appointment,
    };
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN, Role.STAFF)
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateAppointmentDto: UpdateAppointmentDto,
  ) {
    const appointment = await this.appointmentService.update(
      id,
      updateAppointmentDto,
    );
    return {
      statusCode: 200,
      message: 'Appointment updated successfully',
      data: appointment,
    };
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.appointmentService.remove(id);
    return {
      statusCode: 200,
      message: 'Appointment deleted successfully',
    };
  }

  @Patch(':id/confirm')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN, Role.STAFF)
  async confirm(@Param('id', ParseIntPipe) id: number) {
    const appointment = await this.appointmentService.confirm(id);
    return {
      statusCode: 200,
      message: 'Appointment confirmed successfully',
      data: appointment,
    };
  }

  @Patch(':id/cancel')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN, Role.STAFF)
  async cancel(@Param('id', ParseIntPipe) id: number) {
    const appointment = await this.appointmentService.cancel(id);
    return {
      statusCode: 200,
      message: 'Appointment cancelled successfully',
      data: appointment,
    };
  }

  @Patch(':id/complete')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN, Role.STAFF, Role.DOCTOR)
  async complete(@Param('id', ParseIntPipe) id: number) {
    const appointment = await this.appointmentService.complete(id);
    return {
      statusCode: 200,
      message: 'Appointment completed successfully',
      data: appointment,
    };
  }
}
