import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('App Health')
@Controller('')
export class AppsController {
  @ApiOperation({ summary: 'Health check endpoint' })
  @Get('')
  health() {
    return { 
      success: true, 
      message: 'Email Service API is running!',
      timestamp: new Date().toISOString(),
      version: '1.0.0',
      endpoints: {
        health: 'GET /',
        sendEmail: 'POST /send',
        getLogs: 'GET /logs/email'
      }
    }
  }

  @ApiOperation({ summary: 'API information' })
  @Get('info')
  info() {
    return {
      name: 'Email Service API',
      description: 'A NestJS backend service for queued email delivery with comprehensive logging',
      version: '1.0.0',
      features: [
        'Queued email delivery using Bull/BullMQ',
        'Comprehensive email logging and monitoring',
        'Rate limiting and retry mechanisms',
        'Real-time statistics and reporting'
      ],
      documentation: '/api' // Swagger docs endpoint
    }
  }
}
