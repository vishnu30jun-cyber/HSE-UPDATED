import { Injectable, NestInterceptor, ExecutionContext, CallHandler, Logger } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger(LoggingInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const { method, url, body, user } = request;
    const startTime = Date.now();

    return next.handle().pipe(
      tap(() => {
        const responseTime = Date.now() - startTime;
        this.logger.log(
          `${method} ${url} - User: ${user?.email || 'anonymous'} - Response Time: ${responseTime}ms`,
        );
      }),
      catchError(error => {
        const responseTime = Date.now() - startTime;
        this.logger.error(
          `${method} ${url} - User: ${user?.email || 'anonymous'} - Error: ${error.message} - Response Time: ${responseTime}ms`,
        );
        throw error;
      }),
    );
  }
}
