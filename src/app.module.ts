import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { HeroSlideModule } from './hero-slide/hero-slide.module';
import { SurgeryEventModule } from './surgery-event/surgery-event.module';
import { BlogModule } from './blog/blog.module';
import { ServiceModule } from './service/service.module';
import { ServiceHourModule } from './service-hour/service-hour.module';
import { AppointmentModule } from './appointment/appointment.module';
import { CommonModule } from './common/common.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    UserModule,
    HeroSlideModule,
    SurgeryEventModule,
    BlogModule,
    ServiceModule,
    ServiceHourModule,
    AppointmentModule,
    CommonModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
