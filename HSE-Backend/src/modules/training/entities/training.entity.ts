import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, ManyToMany, JoinTable } from 'typeorm';
import { User } from '@modules/user/entities/user.entity';

@Entity('trainings')
export class Training {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column('text')
  description: string;

  @Column()
  startDate: Date;

  @Column()
  endDate: Date;

  @Column()
  location: string;

  @Column({ nullable: true })
  trainer: string;

  @Column({ nullable: true })
  trainingType: string;

  @Column({ nullable: true })
  startTime: string;

  @Column({ nullable: true })
  endTime: string;

  @Column({ nullable: true })
  frequency: string;

  @Column({ nullable: true })
  mode: string;

  @Column({ default: 'SCHEDULED' })
  status: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

  @ManyToOne(() => User, user => user.trainings)
  @JoinColumn({ name: 'createdById' })
  createdBy: User;

  @Column()
  createdById: string;

  @Column({ nullable: true })
  duration: number; // in hours

  @Column({ nullable: true })
  category: string;

  @Column({ nullable: true })
  participantsCount: number;

  @Column('text', { nullable: true })
  topics: string;

  @Column('text', { nullable: true })
  remarks: string;

  @Column({ nullable: true })
  expiryDate: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

@Entity('training_attendance')
export class TrainingAttendance {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  trainingId: string;

  @Column()
  userId: string;

  @Column({ default: false })
  attended: boolean;

  @Column({ nullable: true })
  score: number;

  @Column({ nullable: true })
  certificateUrl: string;

  @CreateDateColumn()
  createdAt: Date;
}
