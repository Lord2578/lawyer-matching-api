import {
  Column,
  CreateDateColumn,
  Entity,
  JoinTable,
  ManyToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Category } from '../categories/category.entity';

@Entity('lawyers')
export class Lawyer {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 150 })
  name: string;

  @Column({ length: 100, nullable: true })
  city: string | null;

  @Column({ type: 'float', default: 0 })
  rating: number;

  @ManyToMany(() => Category, (category) => category.lawyers, { eager: true })
  @JoinTable({
    name: 'lawyer_categories',
    joinColumn: { name: 'lawyer_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'category_id', referencedColumnName: 'id' },
  })
  categories: Category[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
