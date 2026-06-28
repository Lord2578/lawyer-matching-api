import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsObject, IsPositive } from 'class-validator';

export class CreateLeadDto {
  @ApiProperty({ example: 10 })
  @IsInt()
  @IsPositive()
  client_id: number;

  @ApiProperty({ example: 5 })
  @IsInt()
  @IsPositive()
  lawyer_id: number;

  @ApiProperty({
    example: { category_id: 1, city: 'Київ', urgency: 'high', brief_text: '...' },
  })
  @IsObject()
  brief_data: Record<string, any>;
}
