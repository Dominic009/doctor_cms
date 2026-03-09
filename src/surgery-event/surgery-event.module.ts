import { Module } from '@nestjs/common';
import { SurgeryEventService } from './surgery-event.service';
import { SurgeryEventController } from './surgery-event.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [SurgeryEventController],
  providers: [SurgeryEventService],
  exports: [SurgeryEventService],
})
export class SurgeryEventModule {}
