import { HttpStatus } from '@nestjs/common';

export interface IApiResponse<T = any> {
  statusCode: number;
  message: string;
  data?: T;
  error?: string;
  timestamp: string;
  path?: string;
}

export class ApiResponse<T = any> {
  private statusCode: number;
  private message: string;
  private data?: T;
  private error?: string;
  private timestamp: string;
  private path?: string;

  constructor(
    statusCode: number,
    message: string,
    data?: T,
    error?: string,
    path?: string,
  ) {
    this.statusCode = statusCode;
    this.message = message;
    this.data = data;
    this.error = error;
    this.timestamp = new Date().toISOString();
    this.path = path;
  }

  static success<T>(data: T, message: string = 'Success'): ApiResponse<T> {
    return new ApiResponse<T>(HttpStatus.OK, message, data);
  }

  static created<T>(
    data: T,
    message: string = 'Created successfully',
  ): ApiResponse<T> {
    return new ApiResponse<T>(HttpStatus.CREATED, message, data);
  }

  static updated<T>(
    data: T,
    message: string = 'Updated successfully',
  ): ApiResponse<T> {
    return new ApiResponse<T>(HttpStatus.OK, message, data);
  }

  static deleted(message: string = 'Deleted successfully'): ApiResponse<void> {
    return new ApiResponse<void>(HttpStatus.OK, message);
  }

  static badRequest(
    message: string = 'Bad Request',
    error?: string,
  ): ApiResponse<void> {
    return new ApiResponse<void>(
      HttpStatus.BAD_REQUEST,
      message,
      undefined,
      error,
    );
  }

  static unauthorized(
    message: string = 'Unauthorized',
    error?: string,
  ): ApiResponse<void> {
    return new ApiResponse<void>(
      HttpStatus.UNAUTHORIZED,
      message,
      undefined,
      error,
    );
  }

  static forbidden(
    message: string = 'Forbidden',
    error?: string,
  ): ApiResponse<void> {
    return new ApiResponse<void>(
      HttpStatus.FORBIDDEN,
      message,
      undefined,
      error,
    );
  }

  static notFound(
    message: string = 'Not Found',
    error?: string,
  ): ApiResponse<void> {
    return new ApiResponse<void>(
      HttpStatus.NOT_FOUND,
      message,
      undefined,
      error,
    );
  }

  static conflict(
    message: string = 'Conflict',
    error?: string,
  ): ApiResponse<void> {
    return new ApiResponse<void>(
      HttpStatus.CONFLICT,
      message,
      undefined,
      error,
    );
  }

  static internalError(
    message: string = 'Internal Server Error',
    error?: string,
  ): ApiResponse<void> {
    return new ApiResponse<void>(
      HttpStatus.INTERNAL_SERVER_ERROR,
      message,
      undefined,
      error,
    );
  }

  static paginated<T>(
    data: T[],
    total: number,
    page: number,
    limit: number,
    message: string = 'Success',
  ): ApiResponse<{
    items: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> {
    const responseData = {
      items: data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
    return new ApiResponse(HttpStatus.OK, message, responseData);
  }

  toJSON(): IApiResponse<T> {
    const response: IApiResponse<T> = {
      statusCode: this.statusCode,
      message: this.message,
      timestamp: this.timestamp,
    };

    if (this.data !== undefined) {
      response.data = this.data;
    }

    if (this.error) {
      response.error = this.error;
    }

    if (this.path) {
      response.path = this.path;
    }

    return response;
  }
}
