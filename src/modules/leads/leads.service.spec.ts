import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException, UnprocessableEntityException } from '@nestjs/common';
import { LeadsService } from './leads.service';
import { LeadsRepository } from './leads.repository';
import { LawyersRepository } from '../lawyers/lawyers.repository';
import { NotificationsService } from '../notifications/notifications.service';
import { Lead, LeadStatus } from './lead.entity';
import { Lawyer } from '../lawyers/lawyer.entity';
import { UpdateLeadStatusDto } from './dto/update-lead-status.dto';

const mockLeadsRepository = {
  create: jest.fn(),
  findById: jest.fn(),
  save: jest.fn(),
  createChat: jest.fn(),
};

const mockLawyersRepository = {
  findById: jest.fn(),
};

const mockNotificationsService = {
  notifyLawyerAboutNewLead: jest.fn(),
};

describe('LeadsService', () => {
  let service: LeadsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        LeadsService,
        { provide: LeadsRepository, useValue: mockLeadsRepository },
        { provide: LawyersRepository, useValue: mockLawyersRepository },
        { provide: NotificationsService, useValue: mockNotificationsService },
      ],
    }).compile();

    service = module.get<LeadsService>(LeadsService);
    jest.clearAllMocks();
  });

  describe('createLead', () => {
    const createDto = {
      client_id: 10,
      lawyer_id: 5,
      brief_data: { category_id: 1, urgency: 'high', brief_text: 'Тест' },
    };

    it('should throw NotFoundException when lawyer does not exist', async () => {
      mockLawyersRepository.findById.mockResolvedValue(null);

      await expect(service.createLead(createDto)).rejects.toThrow(NotFoundException);
    });

    it('should create lead with status NEW', async () => {
      const mockLawyer = { id: 5, name: 'Тест Юрист' } as Lawyer;
      const mockLead = { id: 1, status: LeadStatus.NEW, ...createDto } as unknown as Lead;

      mockLawyersRepository.findById.mockResolvedValue(mockLawyer);
      mockLeadsRepository.create.mockResolvedValue(mockLead);
      mockNotificationsService.notifyLawyerAboutNewLead.mockResolvedValue(undefined);

      const result = await service.createLead(createDto);

      expect(mockLeadsRepository.create).toHaveBeenCalledWith(
        expect.objectContaining({ status: LeadStatus.NEW }),
      );
      expect(result.status).toBe(LeadStatus.NEW);
    });

    it('should send notification after lead creation', async () => {
      const mockLawyer = { id: 5, name: 'Тест Юрист' } as Lawyer;
      const mockLead = { id: 1, status: LeadStatus.NEW } as Lead;

      mockLawyersRepository.findById.mockResolvedValue(mockLawyer);
      mockLeadsRepository.create.mockResolvedValue(mockLead);
      mockNotificationsService.notifyLawyerAboutNewLead.mockResolvedValue(undefined);

      await service.createLead(createDto);

      expect(mockNotificationsService.notifyLawyerAboutNewLead).toHaveBeenCalledWith(
        mockLawyer,
        mockLead,
      );
    });
  });

  describe('updateStatus — State Machine', () => {
    // Використовуємо LeadStatus enum щоб TypeScript не скаржився на рядкові літерали
    const acceptedDto: UpdateLeadStatusDto = { status: LeadStatus.ACCEPTED };
    const declinedDto: UpdateLeadStatusDto = { status: LeadStatus.DECLINED };

    it('should throw NotFoundException when lead does not exist', async () => {
      mockLeadsRepository.findById.mockResolvedValue(null);

      await expect(service.updateStatus(999, acceptedDto)).rejects.toThrow(NotFoundException);
    });

    it('should throw UnprocessableEntityException when lead is already accepted', async () => {
      const acceptedLead = { id: 1, status: LeadStatus.ACCEPTED } as Lead;
      mockLeadsRepository.findById.mockResolvedValue(acceptedLead);

      await expect(service.updateStatus(1, declinedDto)).rejects.toThrow(
        UnprocessableEntityException,
      );
    });

    it('should throw UnprocessableEntityException when lead is already declined', async () => {
      const declinedLead = { id: 1, status: LeadStatus.DECLINED } as Lead;
      mockLeadsRepository.findById.mockResolvedValue(declinedLead);

      await expect(service.updateStatus(1, acceptedDto)).rejects.toThrow(
        UnprocessableEntityException,
      );
    });

    it('should update status from new to accepted', async () => {
      const newLead = { id: 1, status: LeadStatus.NEW } as Lead;
      const updatedLead = { id: 1, status: LeadStatus.ACCEPTED } as Lead;

      mockLeadsRepository.findById.mockResolvedValue(newLead);
      mockLeadsRepository.save.mockResolvedValue(updatedLead);
      mockLeadsRepository.createChat.mockResolvedValue({ id: 1, leadId: 1 });

      const result = await service.updateStatus(1, acceptedDto);

      expect(result.status).toBe(LeadStatus.ACCEPTED);
    });

    it('should create chat when lead is accepted', async () => {
      const newLead = { id: 1, status: LeadStatus.NEW } as Lead;
      mockLeadsRepository.findById.mockResolvedValue(newLead);
      mockLeadsRepository.save.mockResolvedValue({ ...newLead, status: LeadStatus.ACCEPTED });
      mockLeadsRepository.createChat.mockResolvedValue({ id: 1, leadId: 1 });

      await service.updateStatus(1, acceptedDto);

      // Чат повинен бути створений
      expect(mockLeadsRepository.createChat).toHaveBeenCalledWith(1);
    });

    it('should NOT create chat when lead is declined', async () => {
      const newLead = { id: 1, status: LeadStatus.NEW } as Lead;
      mockLeadsRepository.findById.mockResolvedValue(newLead);
      mockLeadsRepository.save.mockResolvedValue({ ...newLead, status: LeadStatus.DECLINED });

      await service.updateStatus(1, declinedDto);

      // Чат НЕ повинен бути створений
      expect(mockLeadsRepository.createChat).not.toHaveBeenCalled();
    });
  });
});
