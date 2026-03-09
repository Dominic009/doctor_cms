import { Module } from '@nestjs/common';
import { ServiceHourService } from './service-hour.service';
import { ServiceHourController } from './service-hour.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [ServiceHourController],
  providers: [ServiceHourService],
  exports: [ServiceHourService],
})
export class ServiceHourModule {}
