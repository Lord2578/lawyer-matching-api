import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Lead } from './lead.entity';
import { Chat } from './chat.entity';

@Injectable()
export class LeadsRepository {
  constructor(
    @InjectRepository(Lead)
    private readonly leadRepo: Repository<Lead>,
    @InjectRepository(Chat)
    private readonly chatRepo: Repository<Chat>,
  ) {}

  async create(data: Partial<Lead>): Promise<Lead> {
    const lead = this.leadRepo.create(data);
    return this.leadRepo.save(lead);
  }

  async findById(id: number): Promise<Lead | null> {
    return this.leadRepo.findOne({ where: { id } });
  }

  async save(lead: Lead): Promise<Lead> {
    return this.leadRepo.save(lead);
  }

  async createChat(leadId: number): Promise<Chat> {
    const chat = this.chatRepo.create({ leadId });
    return this.chatRepo.save(chat);
  }
}
