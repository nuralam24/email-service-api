import { ExceptionFilter, Catch, ArgumentsHost, BadRequestException } from '@nestjs/common';
import { Response } from 'express';

@Catch(BadRequestException)
export class BadRequestExceptionFilter implements ExceptionFilter {
    catch(exception: BadRequestException, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const responseBody = exception.getResponse();
        const message = Array.isArray(responseBody['message']) ? responseBody['message'] : [responseBody['message']];

        response.status(400).json({
            data: null,
            success: false,
            message,
        });
    }
}
