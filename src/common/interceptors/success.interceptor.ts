/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { IApiResponse } from '../dto/api-response.dto';

interface RequestWithUrl {
  url: string;
}

@Injectable()
export class SuccessInterceptor<T> implements NestInterceptor<
  T,
  IApiResponse<T>
> {
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<IApiResponse<T>> {
    const request = context.switchToHttp().getRequest<RequestWithUrl>();
    const requestUrl = request?.url || '';

    return next.handle().pipe(
      map((data) => {
        // If data is already an ApiResponse, return it as is
        if (data && typeof data === 'object' && 'statusCode' in data) {
          return {
            ...data,
            path: requestUrl,
          } as IApiResponse<T>;
        }

        // Wrap plain data in ApiResponse format
        return {
          statusCode: 200,
          message: 'Success',
          data,
          timestamp: new Date().toISOString(),
          path: requestUrl,
        } as IApiResponse<T>;
      }),
    );
  }
}
