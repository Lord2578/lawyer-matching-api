import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Lawyer } from './lawyer.entity';
import { Category } from '../categories/category.entity';
import { LawyersRepository } from './lawyers.repository';
import { LawyersService } from './lawyers.service';
import { LawyersController } from './lawyers.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Lawyer, Category])],
  controllers: [LawyersController],
  providers: [LawyersService, LawyersRepository],
  exports: [LawyersRepository],
})
export class LawyersModule {}
