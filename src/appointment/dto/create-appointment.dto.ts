import {
  IsString,
  IsOptional,
  IsNotEmpty,
  IsInt,
  IsEmail,
} from 'class-validator';

export class CreateAppointmentDto {
  @IsString()
  @IsNotEmpty()
  patientName!: string;

  @IsString()
  @IsNotEmpty()
  contactInfo!: string;

  @IsEmail()
  @IsOptional()
  email?: string;

  @IsString()
  @IsOptional()
  notes?: string;

  @IsInt()
  @IsNotEmpty()
  serviceId!: number;

  @IsInt()
  @IsNotEmpty()
  serviceHourId!: number;
}
