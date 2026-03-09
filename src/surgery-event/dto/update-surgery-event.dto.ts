import { PartialType } from '@nestjs/mapped-types';
import { CreateSurgeryEventDto } from './create-surgery-event.dto';

export class UpdateSurgeryEventDto extends PartialType(CreateSurgeryEventDto) {}
