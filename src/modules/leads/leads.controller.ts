import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { LeadsService } from './leads.service';
import { CreateLeadDto } from './dto/create-lead.dto';
import { UpdateLeadStatusDto } from './dto/update-lead-status.dto';

@ApiTags('leads')
@Controller('leads')
export class LeadsController {
  constructor(private readonly leadsService: LeadsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create lead' })
  @ApiResponse({ status: 201, description: 'Lead created with status new' })
  @ApiResponse({ status: 404, description: 'Lawyer not found' })
  async createLead(@Body() dto: CreateLeadDto) {
    const lead = await this.leadsService.createLead(dto);
    return { data: lead };
  }

  @Patch(':lead_id/status')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update lead status (accepted / declined)' })
  @ApiParam({ name: 'lead_id', type: Number })
  @ApiResponse({ status: 200, description: 'Status updated' })
  @ApiResponse({ status: 404, description: 'Lead not found' })
  @ApiResponse({ status: 422, description: 'Lead already has a final status' })
  async updateStatus(
    @Param('lead_id', ParseIntPipe) leadId: number,
    @Body() dto: UpdateLeadStatusDto,
  ) {
    const lead = await this.leadsService.updateStatus(leadId, dto);
    return { data: lead };
  }
}
