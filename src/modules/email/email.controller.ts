import { 
  Controller, 
  Post, 
  Get, 
  Body, 
  Query, 
  UseGuards,
  HttpStatus,
  HttpCode,
  Logger,
  Req,
  Res
} from '@nestjs/common';
import { ThrottlerGuard, Throttle } from '@nestjs/throttler';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { Request, Response } from 'express';
import { EmailService } from './email.service';
import { SendEmailDto } from './dto/send-email.dto';
import { EmailLogsDto } from './dto/email-logs.dto';

@ApiTags('Email Service')
@Controller()
@UseGuards(ThrottlerGuard)
export class EmailController {
  private readonly logger = new Logger(EmailController.name);

  constructor(private readonly emailService: EmailService) {}

  @Post('send')
  @HttpCode(HttpStatus.OK)
  @Throttle({ default: { ttl: 60000, limit: 10 } }) // 10 requests per minute
  @ApiOperation({ summary: 'Send an email (queued for delivery)' })
  @ApiBody({ type: SendEmailDto })
  @ApiResponse({ 
    status: 200, 
    description: 'Email queued successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Email ID' },
        message: { type: 'string', description: 'Success message' }
      }
    }
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 429, description: 'Too many requests' })
  async sendEmail(
    @Body() sendEmailDto: SendEmailDto,
    @Req() req: Request,
    @Res() res: Response
  ) {
    const startTime = Date.now();
    
    this.logger.log(`Received email send request from ${req.ip} to ${sendEmailDto.to}`);
    
    try {
      const result = await this.emailService.sendEmail(sendEmailDto);
      
      const duration = Date.now() - startTime;
      this.logger.log(`Email queued successfully in ${duration}ms. ID: ${result.id}`);
      
      return res.status(HttpStatus.OK).json({
        success: true,
        data: result,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      const duration = Date.now() - startTime;
      this.logger.error(`Failed to queue email in ${duration}ms: ${error.message}`);
      
      return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        success: false,
        error: 'Failed to queue email',
        message: error.message,
        timestamp: new Date().toISOString(),
      });
    }
  }

  @Get('logs/email')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get paginated email logs with statistics' })
  @ApiResponse({ 
    status: 200, 
    description: 'Email logs retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean' },
        data: {
          type: 'object',
          properties: {
            emails: { type: 'array' },
            pagination: { type: 'object' },
            stats: { type: 'object' }
          }
        }
      }
    }
  })
  async getEmailLogs(
    @Query() query: EmailLogsDto,
    @Req() req: Request,
    @Res() res: Response
  ) {
    const startTime = Date.now();
    
    this.logger.log(`Received email logs request from ${req.ip} with query: ${JSON.stringify(query)}`);
    
    try {
      const result = await this.emailService.getEmailLogs(query);
      
      const duration = Date.now() - startTime;
      this.logger.log(`Email logs retrieved successfully in ${duration}ms`);
      
      return res.status(HttpStatus.OK).json({
        success: true,
        data: result,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      const duration = Date.now() - startTime;
      this.logger.error(`Failed to retrieve email logs in ${duration}ms: ${error.message}`);
      
      return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        success: false,
        error: 'Failed to retrieve email logs',
        message: error.message,
        timestamp: new Date().toISOString(),
      });
    }
  }
}
