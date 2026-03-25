import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('client')
export class ClientOrmEntity {
  @PrimaryColumn('varchar', { length: 36 })
  id: string;

  @Column({ name: 'first_name', length: 100 })
  firstName: string;

  @Column({ name: 'last_name', length: 100 })
  lastName: string;

  @Column({ unique: true })
  email: string;

  @Column({ name: 'phone_number', length: 20 })
  phoneNumber: string;

  @Column({ name: 'document_number', length: 20, unique: true })
  documentNumber: string;

  @Column({ name: 'audit_state', length: 20, default: 'PROCESSING' })
  auditState: string;

  @Column({ name: 'audit_insert_date', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  auditInsertDate: Date;

  @Column({ name: 'audit_insert_user', length: 100 })
  auditInsertUser: string;
}