import { PartialType } from '@nestjs/mapped-types';
import { CreateServiceHourDto } from './create-service-hour.dto';

export class UpdateServiceHourDto extends PartialType(CreateServiceHourDto) {}
