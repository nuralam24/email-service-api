import {AppModule} from './app.module';
import {NestFactory} from '@nestjs/core';
import {ValidationPipe, VersioningType} from '@nestjs/common';
import {SwaggerModule} from '@nestjs/swagger';
import {config} from './common/config/swagger.config';
import {CORS_CONFIG} from './common/config/cors.config';
import {NestExpressApplication} from '@nestjs/platform-express';
import {CustomLogger} from './common/logger/customLogger';
import { UnauthorizedExceptionFilter } from './common/logger/unauthorizedException';
import { BadRequestExceptionFilter } from './common/logger/badRequestException';
import { NotFoundExceptionFilter } from './common/logger/notFoundException';
import * as express from 'express';

async function bootstrap() {
    const app = await NestFactory.create<NestExpressApplication>(AppModule, {
        logger: new CustomLogger()
    });
    const APP_ROUTE_PREFIX = 'api';

    // Configure body parser
    app.use(express.json({ limit: '10mb' }));
    app.use(express.urlencoded({ extended: true, limit: '10mb' }));

    app.useGlobalPipes(new ValidationPipe({
        whitelist: true,
        transform: true,
        transformOptions: {
            enableImplicitConversion: true,
        },
        forbidNonWhitelisted: false,
    }));
    app.enableCors(CORS_CONFIG);
    app.setGlobalPrefix(APP_ROUTE_PREFIX);
    app.set('trust proxy', true);
    app.enableVersioning({defaultVersion: '1', type: VersioningType.URI,});
    app.useGlobalFilters(
        new NotFoundExceptionFilter(),
        new BadRequestExceptionFilter(),
        new UnauthorizedExceptionFilter(),
    );

    SwaggerModule.setup(`${APP_ROUTE_PREFIX}/docs`, app, SwaggerModule.createDocument(app, config), {
        swaggerOptions: {
            cacheControl: true,
            docExpansion: 'list', // list -> auto collapse is on, none -> auto collapse is off
            persistAuthorization: true, // token is not auto logout, when link is refresh
        }
    });

    if (!process.env.PORT) {
        throw new Error('PORT environment variable is not defined');
    }
    
    await app.listen(process.env.PORT);
}

bootstrap();
