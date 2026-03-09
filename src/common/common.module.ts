import { Module } from '@nestjs/common';
import { SuccessInterceptor } from './interceptors/success.interceptor';

@Module({
  providers: [SuccessInterceptor],
  exports: [SuccessInterceptor],
})
export class CommonModule {}
