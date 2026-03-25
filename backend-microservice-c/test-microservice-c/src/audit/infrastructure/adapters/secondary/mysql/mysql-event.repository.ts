import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { IEventRepository } from '../../../../domain/ports/event.repository.interface';
import { ClientEvent } from '../../../../domain/entities/client-event.entity';
import { ClientEventOrmEntity } from './client-event.orm-entity';

@Injectable()
export class MysqlEventRepository implements IEventRepository {
  private readonly logger = new Logger(MysqlEventRepository.name);

  constructor(
    @InjectRepository(ClientEventOrmEntity)
    private readonly ormRepository: Repository<ClientEventOrmEntity>,
  ) {}

  async save(event: ClientEvent): Promise<void> {
    try {
      const ormEntity = this.toOrmEntity(event);
      await this.ormRepository.save(ormEntity);
      this.logger.log(`Audit Event saved in MySQL with ID: ${event.id}`);
    } catch (error) {
      this.logger.error(`Failed to save audit event: ${error.message}`, error.stack);
      throw error;
    }
  }

  private toOrmEntity(domainEntity: ClientEvent): ClientEventOrmEntity {
    const ormEntity = new ClientEventOrmEntity();
    
    ormEntity.id = domainEntity.id;
    ormEntity.clientId = domainEntity.clientId;
    ormEntity.eventType = domainEntity.eventType;
    
    ormEntity.payload = JSON.parse(domainEntity.payload);
    ormEntity.auditState = domainEntity.auditState;
    ormEntity.auditInsertDate = domainEntity.auditInsertDate;
    ormEntity.auditInsertUser = domainEntity.auditInsertUser;
    
    return ormEntity;
  }
}