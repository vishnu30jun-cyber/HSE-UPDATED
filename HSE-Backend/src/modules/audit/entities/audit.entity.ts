import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { User } from '@modules/user/entities/user.entity';

@Entity('audits')
export class Audit {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  auditId: string;

  @Column()
  title: string;

  @Column('text', { nullable: true })
  description: string;

  @Column()
  type: 'INTERNAL' | 'EXTERNAL' | 'COMPLIANCE' | 'SAFETY';

  @Column()
  scheduledDate: Date;

  @Column({ nullable: true })
  completedDate: Date;

  @Column({ default: 'SCHEDULED' })
  status: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

  @ManyToOne(() => User)
  @JoinColumn({ name: 'auditorId' })
  auditor: User;

  @Column()
  auditorId: string;

  @Column({ nullable: true })
  location: string;

  @Column({ nullable: true })
  department: string;

  @Column('text', { nullable: true })
  findings: string;

  @Column('text', { nullable: true })
  recommendations: string;

  @Column({ default: 0 })
  totalNonConformances: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => AuditItem, item => item.audit)
  items: AuditItem[];

  @OneToMany(() => NonConformance, nc => nc.audit)
  nonConformances: NonConformance[];
}

@Entity('audit_items')
export class AuditItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Audit, audit => audit.items)
  @JoinColumn({ name: 'auditId' })
  audit: Audit;

  @Column()
  auditId: string;

  @Column()
  checklistItem: string;

  @Column({ default: 'NOT_APPLICABLE' })
  finding: 'CONFORMANCE' | 'NON_CONFORMANCE' | 'OBSERVATION' | 'NOT_APPLICABLE';

  @Column('text', { nullable: true })
  notes: string;

  @Column('text', { nullable: true })
  evidence: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

@Entity('non_conformances')
export class NonConformance {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  ncId: string;

  @ManyToOne(() => Audit, audit => audit.nonConformances)
  @JoinColumn({ name: 'auditId' })
  audit: Audit;

  @Column()
  auditId: string;

  @Column()
  title: string;

  @Column('text')
  description: string;

  @Column()
  severity: 'MINOR' | 'MAJOR';

  @Column({ default: 'OPEN' })
  status: 'OPEN' | 'IN_PROGRESS' | 'CLOSED';

  @Column({ nullable: true })
  assignedToId: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'assignedToId' })
  assignedTo: User;

  @Column({ nullable: true })
  dueDate: Date;

  @Column('text', { nullable: true })
  correctiveAction: string;

  @Column('text', { nullable: true })
  preventiveAction: string;

  @Column({ nullable: true })
  closureDate: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
