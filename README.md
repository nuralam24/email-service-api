<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="200" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://coveralls.io/github/nestjs/nest?branch=master" target="_blank"><img src="https://coveralls.io/repos/github/nestjs/nest/badge.svg?branch=master#9" alt="Coverage" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Installation

```bash
$ npm install
```

## Running the app

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Project structure

<details>
<summary>Project structure tree</summary>
<br>

```tree 
storex-devops-api
├── config
├── dist
│   ├── common
│   │   ├── config
│   │   ├── helpers
│   │   └── logger
│   ├── message-brokers
│   └── modules
│       ├── auth
│       │   ├── dto
│       │   └── guards
│       └── users
│           ├── dto
│           └── entities
├── logs
├── node_modules
├── src
│   ├── common
│   │   ├── config
│   │   ├── helpers
│   │   └── logger
│   └── modules
│   │    ├── auth
│   │    │   ├── dto
│   │    │   └── guards
│   │    └── users
│   │        ├── dto
│   │        └── entities
|   │
|   ├── app.controller
|   ├── app.module
|   ├── main
|
|── test

```
</details>

## Test

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://kamilmysliwiec.com)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](LICENSE).

# Email Service API

A NestJS backend service that provides queued email delivery with comprehensive logging and monitoring capabilities.

## Features

- **Queued Email Delivery**: Emails are queued using Bull/BullMQ and processed in the background
- **Comprehensive Logging**: All email operations are logged with status tracking and timestamps
- **Rate Limiting**: Built-in rate limiting (10 requests per minute) on the send endpoint
- **Retry Mechanism**: Automatic retry with exponential backoff for failed email deliveries
- **Real-time Statistics**: Daily email statistics including success/failure counts
- **Request/Response Logging**: Detailed logging of all API requests and responses
- **Swagger Documentation**: Complete API documentation with OpenAPI/Swagger

## Requirements

- Node.js 18+
- MongoDB 7.0+
- Redis 7.0+
- Gmail account (for SMTP)

## Quick Start

### 1. Clone and Install Dependencies

```bash
git clone <repository-url>
cd abc
npm install
```

### 2. Start Infrastructure Services

```bash
# Start MongoDB and Redis using Docker Compose
docker-compose -f docker-compose.dev.yml up -d
```

### 3. Environment Configuration

Copy the environment template and configure your settings:

```bash
cp env.example .env
```

Edit `.env` file with your configuration:

```env
# Email Configuration (Gmail SMTP)
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Database Configuration
MONGODB_URI=mongodb://admin:password@localhost:27017/email-service?authSource=admin
DB_NAME=email-service

# Redis Configuration
REDIS_HOST=localhost
REDIS_PORT=6379
```

**Important**: For Gmail, you need to:
1. Enable 2-factor authentication
2. Generate an App Password
3. Use the App Password in EMAIL_PASS

### 4. Run the Application

```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

The application will be available at `http://localhost:3000`

## API Endpoints

### 1. Send Email

**POST** `/send`

Queues an email for delivery.

**Request Body:**
```json
{
  "to": "recipient@example.com",
  "subject": "Test Email",
  "body": "This is a test email body"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "64f8a1b2c3d4e5f6a7b8c9d0",
    "message": "Email has been queued for delivery"
  },
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### 2. Get Email Logs

**GET** `/logs/email`

Retrieves paginated email logs with statistics.

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `status` (optional): Filter by status (pending/sent/failed)
- `startDate` (optional): Filter from date (ISO format)
- `endDate` (optional): Filter to date (ISO format)

**Response:**
```json
{
  "success": true,
  "data": {
    "emails": [...],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 25,
      "pages": 3
    },
    "stats": {
      "totalToday": 15,
      "successfulToday": 12,
      "failedToday": 2,
      "pendingToday": 1
    }
  },
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## Architecture

### Components

1. **Email Module**: Core email functionality
   - `EmailController`: Handles HTTP requests
   - `EmailService`: Business logic and database operations
   - `EmailProcessor`: Bull queue job processor
   - `EmailSchema`: MongoDB schema definition

2. **Queue System**: Bull/BullMQ for job management
   - Automatic retry with exponential backoff
   - Job persistence and monitoring
   - Failed job handling

3. **Database**: MongoDB with Mongoose
   - Email records with status tracking
   - Timestamps for all operations
   - Aggregation for statistics

4. **Rate Limiting**: Built-in throttling
   - 10 requests per minute per IP
   - Configurable limits and time windows

### Data Flow

1. **Email Send Request** → Controller → Service → Database + Queue
2. **Queue Processing** → Processor → Email Service → SMTP → Database Update
3. **Logs Retrieval** → Controller → Service → Database → Aggregated Response

## Configuration

### Bull Queue Options

- **Max Attempts**: 3 retries
- **Backoff Strategy**: Exponential with 2-second delay
- **Job Cleanup**: 100 completed, 50 failed jobs retained

### Rate Limiting

- **TTL**: 60 seconds
- **Limit**: 10 requests per window
- **Scope**: Per IP address

### Email Retry Logic

- **Max Attempts**: 3
- **Backoff**: Exponential (2s, 4s, 8s)
- **Failure Handling**: Mark as failed after max attempts

## Monitoring and Logging

### Winston Logging

- **Access Logs**: All HTTP requests with timing
- **Error Logs**: Detailed error information
- **Format**: Structured JSON with timestamps

### Queue Monitoring

- **Bull Dashboard**: Available at `/admin/queues` (if configured)
- **Job Status**: Track pending, active, completed, and failed jobs
- **Performance Metrics**: Processing times and throughput

## Development

### Running Tests

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

### Code Quality

```bash
# Linting
npm run lint

# Formatting
npm run format
```

## Production Deployment

### Environment Variables

Ensure all production environment variables are properly set:
- Database connection strings
- Redis configuration
- SMTP credentials
- JWT secrets

### Infrastructure

- **MongoDB**: Use managed service or cluster
- **Redis**: Use managed service or cluster
- **Email**: Use dedicated SMTP service (SendGrid, Mailgun, etc.)

### Docker

```bash
# Build production image
docker build -t email-service .

# Run with production compose
docker-compose -f docker-compose.prod.yml up -d
```

## Troubleshooting

### Common Issues

1. **Email Not Sending**
   - Check SMTP credentials
   - Verify Gmail App Password
   - Check queue status

2. **Database Connection**
   - Verify MongoDB URI
   - Check network connectivity
   - Ensure authentication

3. **Redis Connection**
   - Verify Redis host/port
   - Check Redis service status
   - Ensure no firewall blocking

### Logs

Check application logs for detailed error information:
- Request/response logs
- Queue processing logs
- Database operation logs

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

This project is licensed under the MIT License.
