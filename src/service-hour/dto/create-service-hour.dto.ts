/* eslint-disable prettier/prettier */
import {
  IsString,
  IsOptional,
  IsNotEmpty,
  IsBoolean,
  IsInt,
} from 'class-validator';

export class CreateServiceHourDto {
  @IsString()
  @IsNotEmpty()
  dayOfWeek!: string;

  @IsString()
  @IsNotEmpty()
  startTime!: string;

  @IsString()
  @IsNotEmpty()
  endTime!: string;

  @IsBoolean()
  @IsOptional()
  isAvailable?: boolean;

  @IsInt()
  @IsNotEmpty()
  serviceId!: number;
}
