import { Entity, Column, PrimaryColumn, CreateDateColumn } from 'typeorm';

@Entity('client_event')
export class ClientEventOrmEntity {
  @PrimaryColumn('varchar', { length: 36 })
  id: string;

  @Column({ name: 'client_id', length: 36 })
  clientId: string;

  @Column({ name: 'event_type', length: 50 })
  eventType: string;

  @Column({ name: 'payload', type: 'json' })
  payload: any;

  @Column({ name: 'audit_state', length: 20, default: 'PROCESSED' })
  auditState: string;

  @CreateDateColumn({ name: 'audit_insert_date' })
  auditInsertDate: Date;

  @Column({ name: 'audit_insert_user', length: 100 })
  auditInsertUser: string;
}