import {ApiProperty} from '@nestjs/swagger';
import {IsString} from 'class-validator';

export class AuthLoginDto {
    @ApiProperty({type: String, example: 'xxxxxxxxx', description: 'For user & admin', required: true})
    @IsString()
    username: string;

    @ApiProperty({type: String, example: 'xxxxxxxxx', description:'For user & admin', required: true})
    @IsString()
    password: string;
}
