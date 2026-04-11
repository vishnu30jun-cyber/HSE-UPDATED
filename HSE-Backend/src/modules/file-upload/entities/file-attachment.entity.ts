import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Incident } from '@modules/incident/entities/incident.entity';
import { Observation } from '@modules/observation/entities/observation.entity';

@Entity('file_attachments')
export class FileAttachment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  originalName: string;

  @Column()
  fileName: string;

  @Column()
  fileUrl: string;

  @Column()
  mimeType: string;

  @Column()
  size: number;

  @Column({ nullable: true })
  incidentId: string;

  @Column({ nullable: true })
  observationId: string;

  @ManyToOne(() => Incident, incident => incident.attachments, { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'incidentId' })
  incident: Incident;

  @ManyToOne(() => Observation, obs => obs.attachments, { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'observationId' })
  observation: Observation;

  @CreateDateColumn()
  createdAt: Date;
}
