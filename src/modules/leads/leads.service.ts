import {
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { LeadsRepository } from './leads.repository';
import { LawyersRepository } from '../lawyers/lawyers.repository';
import { NotificationsService } from '../notifications/notifications.service';
import { CreateLeadDto } from './dto/create-lead.dto';
import { UpdateLeadStatusDto } from './dto/update-lead-status.dto';
import { Lead, LeadStatus } from './lead.entity';

@Injectable()
export class LeadsService {
  constructor(
    private readonly leadsRepository: LeadsRepository,
    private readonly lawyersRepository: LawyersRepository,
    private readonly notificationsService: NotificationsService,
  ) {}

  async createLead(dto: CreateLeadDto): Promise<Lead> {
    const lawyer = await this.lawyersRepository.findById(dto.lawyer_id);
    if (!lawyer) {
      throw new NotFoundException(`Lawyer with id ${dto.lawyer_id} not found`);
    }

    const lead = await this.leadsRepository.create({
      clientId: dto.client_id,
      lawyerId: dto.lawyer_id,
      briefData: dto.brief_data,
      status: LeadStatus.NEW,
    });

    await this.notificationsService.notifyLawyerAboutNewLead(lawyer, lead);

    return lead;
  }

  async updateStatus(leadId: number, dto: UpdateLeadStatusDto): Promise<Lead> {
    const lead = await this.leadsRepository.findById(leadId);
    if (!lead) {
      throw new NotFoundException(`Lead with id ${leadId} not found`);
    }

    if (lead.status !== LeadStatus.NEW) {
      throw new UnprocessableEntityException(
        `Cannot change lead status: current status "${lead.status}" is final`,
      );
    }

    lead.status = dto.status;
    const updatedLead = await this.leadsRepository.save(lead);

    if (dto.status === LeadStatus.ACCEPTED) {
      await this.leadsRepository.createChat(leadId);
    }

    return updatedLead;
  }
}
