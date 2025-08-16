import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class SendEmailDto {
  @IsEmail()
  @IsNotEmpty()
  to: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(1)
  subject: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(1)
  body: string;
}
