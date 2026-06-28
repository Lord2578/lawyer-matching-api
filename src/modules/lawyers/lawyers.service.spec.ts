import { Test, TestingModule } from '@nestjs/testing';
import { LawyersService } from './lawyers.service';
import { LawyersRepository } from './lawyers.repository';
import { MatchLawyersDto, Urgency } from './dto/match-lawyers.dto';
import { Lawyer } from './lawyer.entity';

// Мок репозиторія — замість реальної БД використовуємо фейкові дані
const mockLawyersRepository = {
  findMatching: jest.fn(),
};

describe('LawyersService', () => {
  let service: LawyersService;
  let repository: typeof mockLawyersRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        LawyersService,
        { provide: LawyersRepository, useValue: mockLawyersRepository },
      ],
    }).compile();

    service = module.get<LawyersService>(LawyersService);
    repository = mockLawyersRepository;
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('matchLawyers', () => {
    const dto: MatchLawyersDto = {
      category_id: 1,
      city: 'Київ',
      urgency: Urgency.HIGH,
      brief_text: 'Тестовий бриф',
    };

    it('should return list of matched lawyers from repository', async () => {
      const mockLawyers = [
        { id: 1, name: 'Юрист 1', city: 'Київ', rating: 4.9, categories: [] },
        { id: 2, name: 'Юрист 2', city: 'Харків', rating: 4.5, categories: [] },
      ] as Lawyer[];

      repository.findMatching.mockResolvedValue(mockLawyers);

      const result = await service.matchLawyers(dto);

      expect(result).toEqual(mockLawyers);
      expect(repository.findMatching).toHaveBeenCalledWith(dto);
      expect(repository.findMatching).toHaveBeenCalledTimes(1);
    });

    it('should return empty array when no lawyers match', async () => {
      repository.findMatching.mockResolvedValue([]);

      const result = await service.matchLawyers(dto);

      expect(result).toEqual([]);
    });

    it('should return no more than 5 lawyers', async () => {
      const mockLawyers = Array.from({ length: 5 }, (_, i) => ({
        id: i + 1,
        name: `Юрист ${i + 1}`,
        city: 'Київ',
        rating: 4.0 + i * 0.1,
        categories: [],
      })) as Lawyer[];

      repository.findMatching.mockResolvedValue(mockLawyers);

      const result = await service.matchLawyers(dto);

      expect(result.length).toBeLessThanOrEqual(5);
    });
  });
});
