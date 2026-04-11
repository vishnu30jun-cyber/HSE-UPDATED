import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { User } from '@modules/user/entities/user.entity';
import { CAPA } from '@modules/capa/entities/capa.entity';
import { FileAttachment } from '@modules/file-upload/entities/file-attachment.entity';

@Entity('observations')
export class Observation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  observationId: string;

  @Column()
  type: 'UA' | 'UC' | 'SA'; // Unsafe Act, Unsafe Condition, Safe Act

  @Column('text')
  description: string;

  @Column()
  location: string;

  @Column({ nullable: true })
  severity: 'LOW' | 'MEDIUM' | 'HIGH';

  @ManyToOne(() => User, user => user.observations)
  @JoinColumn({ name: 'createdById' })
  createdBy: User;

  @Column()
  createdById: string;

  @Column({ nullable: true })
  status: 'OPEN' | 'IN_PROGRESS' | 'CLOSED';

  @Column({ nullable: true })
  assignedCapaId: string;

  @Column({ nullable: true })
  remarks: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => FileAttachment, file => file.observation)
  attachments: FileAttachment[];
}
