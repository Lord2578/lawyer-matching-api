import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Lead } from './lead.entity';
import { Chat } from './chat.entity';
import { LeadsRepository } from './leads.repository';
import { LeadsService } from './leads.service';
import { LeadsController } from './leads.controller';
import { LawyersModule } from '../lawyers/lawyers.module';
import { NotificationsService } from '../notifications/notifications.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Lead, Chat]),
    LawyersModule,
  ],
  controllers: [LeadsController],
  providers: [LeadsService, LeadsRepository, NotificationsService],
})
export class LeadsModule {}
