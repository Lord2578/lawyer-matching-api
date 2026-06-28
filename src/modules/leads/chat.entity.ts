import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Lead } from './lead.entity';

@Entity('chats')
export class Chat {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'lead_id', unique: true })
  leadId: number;

  @OneToOne(() => Lead)
  @JoinColumn({ name: 'lead_id' })
  lead: Lead;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
