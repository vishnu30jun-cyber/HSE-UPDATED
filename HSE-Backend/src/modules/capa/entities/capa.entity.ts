import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Incident } from '@modules/incident/entities/incident.entity';
import { User } from '@modules/user/entities/user.entity';

@Entity('capas')
export class CAPA {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  capaId: string;

  @Column()
  title: string;

  @Column('text', { nullable: true })
  description: string;

  @ManyToOne(() => Incident, incident => incident.capas)
  @JoinColumn({ name: 'incidentId' })
  incident: Incident;

  @Column({ nullable: true })
  incidentId: string;

  @ManyToOne(() => User, user => user.assignedCapas)
  @JoinColumn({ name: 'assignedToId' })
  assignedTo: User;

  @Column({ nullable: true })
  assignedToId: string;

  @Column({ default: 'PENDING' })
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CLOSED';

  @Column()
  dueDate: Date;

  @Column({ nullable: true })
  completionDate: Date;

  @Column('text', { nullable: true })
  actionTaken: string;

  @Column({ default: 0 })
  progressPercentage: number;

  @Column({ nullable: true })
  remarks: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
