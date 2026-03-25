import { Injectable, Inject, ConflictException } from '@nestjs/common';
import { Client } from '../../domain/entities/client.entity';
import { CLIENT_REPOSITORY, type IClientRepository } from '../../domain/ports/client.repository.interface';
import { EVENT_PUBLISHER, type IEventPublisher } from '../../domain/ports/event.publisher.interface';
import { RegisterClientDto } from '../dtos/register-client.dto';

@Injectable()
export class RegisterClientUseCase {
  constructor(
    @Inject(CLIENT_REPOSITORY)
    private readonly clientRepository: IClientRepository,
    
    @Inject(EVENT_PUBLISHER)
    private readonly eventPublisher: IEventPublisher,
  ) {}

  async execute(dto: RegisterClientDto, delay?: string): Promise<Client> {
    // 1. Validate if client already exists (Business Rule)
    const existingClient = await this.clientRepository.findByEmailOrDocument(
      dto.email,
      dto.documentNumber,
    );

    if (existingClient) {
      throw new ConflictException('Client with this email or document number already exists');
    }

    // 2. Create the Domain Entity using the Factory Method
    const newClient = Client.create(
      dto.firstName,
      dto.lastName,
      dto.email,
      dto.phoneNumber,
      dto.documentNumber,
      dto.auditInsertUser,
    );

    // 3. Persist the Entity (Infrastructure independent)
    const savedClient = await this.clientRepository.save(newClient);

    // 4. Publish the Event to the Broker (Infrastructure independent)
    const simulationDelay = delay ? parseInt(delay, 10) : 0;
    await this.eventPublisher.publishClientRegisteredEvent(savedClient, simulationDelay);

    // 5. Return the result
    return savedClient;
  }
}