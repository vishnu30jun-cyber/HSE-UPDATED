import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { Incident } from '@modules/incident/entities/incident.entity';
import { CAPA } from '@modules/capa/entities/capa.entity';
import { Observation } from '@modules/observation/entities/observation.entity';
import { Training } from '@modules/training/entities/training.entity';
import { AuditLog } from '@common/services/audit.service';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column()
  role: 'ADMIN' | 'MANAGER' | 'USER';

  @Column({ default: true })
  isActive: boolean;

  @Column({ nullable: true })
  department: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  lastLogin: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => Incident, incident => incident.createdBy)
  incidents: Incident[];

  @OneToMany(() => CAPA, capa => capa.assignedTo)
  assignedCapas: CAPA[];

  @OneToMany(() => Observation, obs => obs.createdBy)
  observations: Observation[];

  @OneToMany(() => Training, training => training.createdBy)
  trainings: Training[];
}
