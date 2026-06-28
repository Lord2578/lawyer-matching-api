import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsInt, IsNotEmpty, IsOptional, IsPositive, IsString } from 'class-validator';

export enum Urgency {
  HIGH = 'high',
  MEDIUM = 'medium',
  LOW = 'low',
}

export class MatchLawyersDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @IsPositive()
  category_id: number;

  @ApiPropertyOptional({ example: 'Київ' })
  @IsOptional()
  @IsString()
  city?: string;

  @ApiProperty({ enum: Urgency, example: 'high' })
  @IsEnum(Urgency, { message: 'urgency must be: high, medium or low' })
  urgency: Urgency;

  @ApiProperty({ example: 'Потрібна допомога у справі про розлучення...' })
  @IsString()
  @IsNotEmpty()
  brief_text: string;
}
