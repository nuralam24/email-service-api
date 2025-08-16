import {Module} from '@nestjs/common';
import {ConfigModule} from '@nestjs/config';
import {WinstonModule} from 'nest-winston';
import {ConfigService} from '@nestjs/config';
import {MongooseModule} from '@nestjs/mongoose';
import {BullModule} from '@nestjs/bull';
import {ThrottlerModule} from '@nestjs/throttler';
import {WinstonConfig} from './common/config/winston.config';
import {AuthModule} from "./modules/auth/auth.module";
import {EmailModule} from "./modules/email/email.module";
import {AppsController} from './app.controller';

@Module({
    imports: [
        WinstonModule.forRoot({}),
        WinstonModule.forRootAsync({
            useFactory: (configService: ConfigService) => ({transports: [new WinstonConfig().access(configService), new WinstonConfig().error(configService), new WinstonConfig().format(),],}),
            inject: [ConfigService],
        }),
        ConfigModule.forRoot({
            isGlobal: true,
            load: [() => {
                if(!process.env.DB_NAME) {
                    console.error(`Error: The .env configuration file DB_NAME does not exist!`);
                    process.exit(1);
                }
                return require(`../config/siteConfig.json`);
            }],
        }),
        MongooseModule.forRootAsync({
            useFactory: (configService: ConfigService) => {
                const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/email-service';
                console.log('🔗 Connecting to MongoDB:', uri);
                return {
                    uri,
                    connectionFactory: (connection) => {
                        connection.on('connected', () => {
                            console.log('✅ MongoDB connected successfully');
                        });
                        connection.on('error', (error) => {
                            console.error('❌ MongoDB connection error:', error);
                        });
                        connection.on('disconnected', () => {
                            console.log('⚠️ MongoDB disconnected');
                        });
                        return connection;
                    },
                };
            },
            inject: [ConfigService],
        }),
        BullModule.forRoot({
            redis: {
                host: process.env.REDIS_HOST || 'localhost',
                port: parseInt(process.env.REDIS_PORT) || 6379,
                password: process.env.REDIS_PASSWORD,
            },
            defaultJobOptions: {
                attempts: 3,
                backoff: {
                    type: 'exponential',
                    delay: 2000,
                },
                removeOnComplete: 100,
                removeOnFail: 50,
            },
        }),
        ThrottlerModule.forRoot([{
            ttl: 60000, // 1 minute
            limit: 10, // 10 requests per minute
        }]),
        // AuthModule, // Temporarily disabled for email service testing
        EmailModule,
    ],
    controllers: [AppsController],
})
export class AppModule {
}
