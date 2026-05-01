import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { ErrorCode } from '../contracts/error-codes';
import { MESSAGES } from '../contracts/messages';

type ErrorPayload = {
  code: ErrorCode;
  message: string;
  details?: unknown;
  status: number;
};

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const timestamp = new Date().toISOString();

    if (exception instanceof HttpException) {
      const payload = this.normalizeHttpException(exception);
      response
        .status(payload.status)
        .json(this.buildErrorResponse(payload, request.url, timestamp));
      return;
    }

    const payload: ErrorPayload = {
      code: ErrorCode.INTERNAL_SERVER_ERROR,
      message: MESSAGES.INTERNAL_SERVER_ERROR,
      status: HttpStatus.INTERNAL_SERVER_ERROR,
    };

    response
      .status(payload.status)
      .json(this.buildErrorResponse(payload, request.url, timestamp));
  }

  private normalizeHttpException(exception: HttpException): ErrorPayload {
    const status = exception.getStatus();
    const raw = exception.getResponse();

    if (typeof raw === 'string') {
      return {
        code: this.statusToCode(status),
        message: raw,
        status,
      };
    }

    if (typeof raw === 'object' && raw !== null) {
      const parsed = raw as Record<string, unknown>;
      const rawMessage = parsed['message'];
      const details = parsed['details'];

      if (Array.isArray(rawMessage)) {
        return {
          code: this.statusToCode(status),
          message: MESSAGES.VALIDATION_FAILED,
          details: details ?? rawMessage,
          status,
        };
      }

      if (typeof rawMessage === 'string') {
        return {
          code: this.statusToCode(status),
          message: rawMessage,
          details,
          status,
        };
      }
    }

    return {
      code: this.statusToCode(status),
      message: exception.message,
      status,
    };
  }

  private buildErrorResponse(
    error: ErrorPayload,
    path: string,
    timestamp: string,
  ): { error: ErrorPayload; path: string; timestamp: string } {
    return { error, path, timestamp };
  }

  private statusToCode(status: HttpStatus): ErrorCode {
    if (status === HttpStatus.BAD_REQUEST) {
      return ErrorCode.BAD_REQUEST;
    }

    if (status === HttpStatus.NOT_FOUND) {
      return ErrorCode.NOT_FOUND;
    }

    return ErrorCode.HTTP_ERROR;
  }
}
