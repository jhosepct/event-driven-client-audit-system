import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { IClientRepository } from '../../../../domain/ports/client.repository.interface';
import { Client } from '../../../../domain/entities/client.entity';
import { ClientOrmEntity } from './client.orm-entity';

@Injectable()
export class MysqlClientRepository implements IClientRepository {
  constructor(
    @InjectRepository(ClientOrmEntity)
    private readonly ormRepository: Repository<ClientOrmEntity>,
  ) {}

  async save(client: Client): Promise<Client> {
    const ormEntity = this.toOrmEntity(client);
    const savedOrmEntity = await this.ormRepository.save(ormEntity);
    return this.toDomainEntity(savedOrmEntity);
  }

  async findByEmailOrDocument(email: string, documentNumber: string): Promise<Client | null> {
    const ormEntity = await this.ormRepository.findOne({
      where: [
        { email: email },
        { documentNumber: documentNumber }
      ]
    });

    if (!ormEntity) return null;
    
    return this.toDomainEntity(ormEntity);
  }

  async findAll(): Promise<Client[]> {
    const ormEntities = await this.ormRepository.find();
    return ormEntities.map(ormEntity => this.toDomainEntity(ormEntity));
  }

  async findById(id: string): Promise<Client | null> {
    const ormEntity = await this.ormRepository.findOne({
      where: { id: id }
    });

    if (!ormEntity) return null;

    return this.toDomainEntity(ormEntity);
  }

  private toOrmEntity(domainEntity: Client): ClientOrmEntity {
    const ormEntity = new ClientOrmEntity();
    ormEntity.id = domainEntity.id;
    ormEntity.firstName = domainEntity.firstName;
    ormEntity.lastName = domainEntity.lastName;
    ormEntity.email = domainEntity.email;
    ormEntity.phoneNumber = domainEntity.phoneNumber;
    ormEntity.documentNumber = domainEntity.documentNumber;
    ormEntity.auditState = domainEntity.auditState;
    ormEntity.auditInsertDate = domainEntity.auditInsertDate;
    ormEntity.auditInsertUser = domainEntity.auditInsertUser;
    
    return ormEntity;
  }

  private toDomainEntity(ormEntity: ClientOrmEntity): Client {
    return new Client(
      ormEntity.id,
      ormEntity.firstName,
      ormEntity.lastName,
      ormEntity.email,
      ormEntity.phoneNumber,
      ormEntity.documentNumber,
      ormEntity.auditState,
      ormEntity.auditInsertDate,
      ormEntity.auditInsertUser,
    );
  }
}