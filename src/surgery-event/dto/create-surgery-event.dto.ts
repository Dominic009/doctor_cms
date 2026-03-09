import { IsString, IsOptional, IsNotEmpty } from 'class-validator';

export class CreateSurgeryEventDto {
  @IsString()
  @IsNotEmpty()
  beforeImage!: string;

  @IsString()
  @IsNotEmpty()
  afterImage!: string;

  @IsString()
  @IsNotEmpty()
  surgeryName!: string;

  @IsString()
  @IsNotEmpty()
  surgeryDuration!: string;

  @IsString()
  @IsOptional()
  description?: string;
}
