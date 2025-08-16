import {Injectable, UnauthorizedException} from '@nestjs/common';
import {PassportStrategy} from '@nestjs/passport';
import {ExtractJwt, Strategy} from 'passport-jwt';
import {AuthService} from './auth.service';
import {ConfigService} from "@nestjs/config";

@Injectable()
export class JwtAdminStrategy extends PassportStrategy(Strategy, 'jwt') {
    constructor(private readonly authService: AuthService, configService: ConfigService,) {
        const JWT = configService.get<any>('jwt');
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), 
            ignoreExpiration: false,
            secretOrKey: JWT.secretKey,
        });
    }
}
