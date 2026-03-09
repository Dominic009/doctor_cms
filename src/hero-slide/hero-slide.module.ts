import { Module } from '@nestjs/common';
import { HeroSlideService } from './hero-slide.service';
import { HeroSlideController } from './hero-slide.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [HeroSlideController],
  providers: [HeroSlideService],
  exports: [HeroSlideService],
})
export class HeroSlideModule {}
