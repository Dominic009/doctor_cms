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
import { SurgeryEventService } from './surgery-event.service';
import { CreateSurgeryEventDto } from './dto/create-surgery-event.dto';
import { UpdateSurgeryEventDto } from './dto/update-surgery-event.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '@prisma/client';

@Controller('surgery-events')
export class SurgeryEventController {
  constructor(private readonly surgeryEventService: SurgeryEventService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR, Role.SUPER_ADMIN)
  async create(
    @Body() createSurgeryEventDto: CreateSurgeryEventDto,
    @Request() req: any,
  ) {
    const surgeryEvent = await this.surgeryEventService.create(
      createSurgeryEventDto,
      req.user.id,
    );
    return {
      statusCode: 201,
      message: 'Surgery event created successfully. Pending approval.',
      data: surgeryEvent,
    };
  }

  @Get()
  async findAll(@Request() req: any) {
    const userRole = req.user?.role || Role.PATIENT;
    const surgeryEvents = await this.surgeryEventService.findAll(userRole);
    return {
      statusCode: 200,
      message: 'Surgery events retrieved successfully',
      data: surgeryEvents,
    };
  }

  @Get('public')
  async findPublic() {
    const surgeryEvents = await this.surgeryEventService.findPublic();
    return {
      statusCode: 200,
      message: 'Approved surgery events retrieved successfully',
      data: surgeryEvents,
    };
  }

  @Get('pending')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  async getPendingApprovals() {
    const surgeryEvents = await this.surgeryEventService.getPendingApprovals();
    return {
      statusCode: 200,
      message: 'Pending surgery events retrieved successfully',
      data: surgeryEvents,
    };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const surgeryEvent = await this.surgeryEventService.findOne(id);
    return {
      statusCode: 200,
      message: 'Surgery event retrieved successfully',
      data: surgeryEvent,
    };
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR, Role.SUPER_ADMIN)
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateSurgeryEventDto: UpdateSurgeryEventDto,
  ) {
    const surgeryEvent = await this.surgeryEventService.update(
      id,
      updateSurgeryEventDto,
    );
    return {
      statusCode: 200,
      message: 'Surgery event updated successfully',
      data: surgeryEvent,
    };
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.surgeryEventService.remove(id);
    return {
      statusCode: 200,
      message: 'Surgery event deleted successfully',
    };
  }

  @Patch(':id/approve')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  async approve(@Param('id', ParseIntPipe) id: number) {
    const surgeryEvent = await this.surgeryEventService.approve(id);
    return {
      statusCode: 200,
      message: 'Surgery event approved successfully',
      data: surgeryEvent,
    };
  }

  @Patch(':id/remove-permission')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  async removePermission(@Param('id', ParseIntPipe) id: number) {
    const surgeryEvent = await this.surgeryEventService.removePermission(id);
    return {
      statusCode: 200,
      message: 'Surgery event permission removed successfully',
      data: surgeryEvent,
    };
  }
}
