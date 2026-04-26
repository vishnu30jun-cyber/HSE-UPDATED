import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { User } from '@modules/user/entities/user.entity';
import { CAPA } from '@modules/capa/entities/capa.entity';
import { FileAttachment } from '@modules/file-upload/entities/file-attachment.entity';

@Entity('incidents')
export class Incident {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  incidentId: string;

  @Column()
  category: 'NEAR_MISS' | 'ACCIDENT' | 'HAZARD' | 'INJURY' | 'OTHER';

  @Column({ nullable: true })
  title: string;

  @Column({ nullable: true })
  incidentType: string;

  @Column({ nullable: true })
  site: string;

  @Column()
  date: Date;

  @Column()
  location: string;

  @Column('text')
  description: string;

  @Column({ default: 'OPEN' })
  status: 'OPEN' | 'INVESTIGATION' | 'CLOSED';

  @Column({ nullable: true })
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

  @Column({ nullable: true })
  reportedBy: string;

  @Column({ nullable: true })
  affectedPerson: string;

  @Column('text', { nullable: true })
  witnesses: string;

  @Column({ nullable: true })
  investigationNotes: string;

  @Column({ nullable: true })
  rootCause: string;

  @Column('text', { nullable: true })
  immediateAction: string;

  @Column('text', { nullable: true })
  correctiveAction: string;

  @Column({ default: false })
  capaGenerated: boolean;

  @ManyToOne(() => User, user => user.incidents)
  @JoinColumn({ name: 'createdById' })
  createdBy: User;

  @Column()
  createdById: string;

  @Column({ nullable: true })
  assignedToId: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => CAPA, capa => capa.incident)
  capas: CAPA[];

  @OneToMany(() => FileAttachment, file => file.incident)
  attachments: FileAttachment[];
}
