import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Lawyer } from '../lawyers/lawyer.entity';

export enum LeadStatus {
  NEW = 'new',
  ACCEPTED = 'accepted',
  DECLINED = 'declined',
}

@Entity('leads')
export class Lead {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'client_id' })
  clientId: number;

  @Column({ name: 'lawyer_id' })
  lawyerId: number;

  @ManyToOne(() => Lawyer, { eager: true })
  @JoinColumn({ name: 'lawyer_id' })
  lawyer: Lawyer;

  @Column({ name: 'brief_data', type: 'jsonb' })
  briefData: Record<string, any>;

  @Column({ type: 'enum', enum: LeadStatus, default: LeadStatus.NEW })
  status: LeadStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
