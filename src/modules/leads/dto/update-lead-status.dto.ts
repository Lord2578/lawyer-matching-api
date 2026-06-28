import { ApiProperty } from '@nestjs/swagger';
import { IsEnum } from 'class-validator';
import { LeadStatus } from '../lead.entity';

const AllowedStatuses = [LeadStatus.ACCEPTED, LeadStatus.DECLINED] as const;
type AllowedStatus = typeof AllowedStatuses[number];

export class UpdateLeadStatusDto {
  @ApiProperty({ enum: AllowedStatuses, example: 'accepted' })
  @IsEnum(AllowedStatuses, { message: 'status must be: accepted or declined' })
  status: AllowedStatus;
}
