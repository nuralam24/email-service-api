import { IsOptional, IsPositive, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class EmailLogsDto {
  @IsOptional()
  @Type(() => Number)
  @IsPositive()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsPositive()
  @Min(1)
  limit?: number = 10;

  @IsOptional()
  status?: 'pending' | 'sent' | 'failed';

  @IsOptional()
  startDate?: string;

  @IsOptional()
  endDate?: string;
}
