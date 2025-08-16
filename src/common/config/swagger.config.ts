import {DocumentBuilder} from '@nestjs/swagger';

export const config = new DocumentBuilder()
    .setTitle('Email Service API')
    .setDescription('Email Service API Documentation')
    .setVersion('1.0.0')
    .addBearerAuth({
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Enter JWT token',
        in: 'header',
    }, 'JWT')
    .build();
