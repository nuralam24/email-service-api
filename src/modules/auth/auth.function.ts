import { HttpStatus } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import * as jwt from 'jsonwebtoken';

export const authenticationCheck = (req: any, res: any, configService: ConfigService) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader?.split(' ')[1];
    if (!token) {
        return res.status(HttpStatus.UNAUTHORIZED).json({   
            data: null, success: false, message: 'Authorization token must be provided!',
        });
    }
    const secretKey = configService.get<any>('jwt.secretKey');
    const decodedToken = jwt.verify(token, secretKey) as any;
    return decodedToken;
}   