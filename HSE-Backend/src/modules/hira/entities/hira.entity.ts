import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { User } from '@modules/user/entities/user.entity';

@Entity('risk_assessments')
export class RiskAssessment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  assessmentId: string;

  @Column()
  title: string;

  @Column('text')
  description: string;

  @Column()
  department: string;

  @Column()
  date: Date;

  @Column({ default: 'DRAFT' })
  status: 'DRAFT' | 'IN_PROGRESS' | 'APPROVED' | 'CLOSED';

  @ManyToOne(() => User)
  @JoinColumn({ name: 'createdById' })
  createdBy: User;

  @Column()
  createdById: string;

  @Column({ nullable: true })
  approvedById: string;

  @Column({ nullable: true })
  approvalDate: Date;

  @Column({ nullable: true })
  reviewDate: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => HIRAHazard, hazard => hazard.assessment)
  hazards: HIRAHazard[];
}

@Entity('hira_hazards')
export class HIRAHazard {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  hazard: string;

  @Column()
  potentialEffect: string;

  @Column()
  existingControls: string;

  @Column()
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

  @Column()
  likelihood: number; // 1-5

  @Column()
  severity: number; // 1-5

  @Column({ nullable: true })
  proposedControls: string;

  @Column({ nullable: true })
  residualRisk: 'LOW' | 'MEDIUM' | 'HIGH';

  @ManyToOne(() => RiskAssessment, assessment => assessment.hazards, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'assessmentId' })
  assessment: RiskAssessment;

  @Column()
  assessmentId: string;

  @CreateDateColumn()
  createdAt: Date;
}
