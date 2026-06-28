import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Lawyer } from './lawyer.entity';
import { MatchLawyersDto } from './dto/match-lawyers.dto';

@Injectable()
export class LawyersRepository {
  constructor(
    @InjectRepository(Lawyer)
    private readonly repo: Repository<Lawyer>,
  ) {}

  async findMatching(dto: MatchLawyersDto): Promise<Lawyer[]> {
    const lawyers = await this.repo
      .createQueryBuilder('lawyer')
      .leftJoinAndSelect('lawyer.categories', 'category')
      // EXISTS instead of JOIN to keep all lawyer categories in result, not just the matched one
      .where((qb) => {
        const sub = qb
          .subQuery()
          .select('1')
          .from('lawyer_categories', 'lc')
          .where('lc.lawyer_id = lawyer.id')
          .andWhere('lc.category_id = :categoryId')
          .getQuery();
        return `EXISTS ${sub}`;
      })
      .setParameter('categoryId', dto.category_id)
      .orderBy('lawyer.rating', 'DESC')
      .getMany();

    if (dto.city) {
      lawyers.sort((a, b) => {
        const aPriority = a.city === dto.city ? 0 : 1;
        const bPriority = b.city === dto.city ? 0 : 1;
        if (aPriority !== bPriority) return aPriority - bPriority;
        return b.rating - a.rating;
      });
    }

    return lawyers.slice(0, 5);
  }

  async findById(id: number): Promise<Lawyer | null> {
    return this.repo.findOne({ where: { id } });
  }
}
