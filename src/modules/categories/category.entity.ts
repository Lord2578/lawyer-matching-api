import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Lawyer } from '../lawyers/lawyer.entity';

@Entity('categories')
export class Category {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  name: string;

  @ManyToMany(() => Lawyer, (lawyer) => lawyer.categories)
  lawyers: Lawyer[];
}
