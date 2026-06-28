import { Injectable } from '@nestjs/common';
import { LawyersRepository } from './lawyers.repository';
import { MatchLawyersDto } from './dto/match-lawyers.dto';
import { Lawyer } from './lawyer.entity';

@Injectable()
export class LawyersService {
  constructor(private readonly lawyersRepository: LawyersRepository) {}

  async matchLawyers(dto: MatchLawyersDto): Promise<Lawyer[]> {
    return this.lawyersRepository.findMatching(dto);
  }
}
