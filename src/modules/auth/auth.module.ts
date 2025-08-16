import {Module} from '@nestjs/common';
import {AuthController} from './auth.controller';
import {AuthService} from './auth.service';
import { JwtAdminStrategy} from './jwt.strategy';

@Module({
    controllers: [AuthController],
    providers: [
        AuthService,
        JwtAdminStrategy,
    ],
    exports: [AuthService],
})
export class AuthModule {}
