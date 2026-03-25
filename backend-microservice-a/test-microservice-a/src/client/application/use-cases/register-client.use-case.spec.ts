import { Test, TestingModule } from '@nestjs/testing';
import { ConflictException } from '@nestjs/common';
import { RegisterClientUseCase } from './register-client.use-case';
import { CLIENT_REPOSITORY, type IClientRepository } from '../../domain/ports/client.repository.interface';
import { EVENT_PUBLISHER, type IEventPublisher } from '../../domain/ports/event.publisher.interface';
import { RegisterClientDto } from '../dtos/register-client.dto';

describe('RegisterClientUseCase', () => {
  let useCase: RegisterClientUseCase;
  let clientRepository: jest.Mocked<IClientRepository>;
  let eventPublisher: jest.Mocked<IEventPublisher>;

  beforeEach(async () => {
    // 1. Create Mocks for our interfaces
    const mockClientRepository = {
      save: jest.fn(),
      findByEmailOrDocument: jest.fn(),
    };

    const mockEventPublisher = {
      publishClientRegisteredEvent: jest.fn(),
    };

    // 2. Setup the Testing Module
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RegisterClientUseCase,
        {
          provide: CLIENT_REPOSITORY,
          useValue: mockClientRepository,
        },
        {
          provide: EVENT_PUBLISHER,
          useValue: mockEventPublisher,
        },
      ],
    }).compile();

    useCase = module.get<RegisterClientUseCase>(RegisterClientUseCase);
    clientRepository = module.get(CLIENT_REPOSITORY);
    eventPublisher = module.get(EVENT_PUBLISHER);
  });

  it('should successfully register a client and publish an event', async () => {
    // Arrange
    const dto: RegisterClientDto = {
      firstName: 'Kevin',
      lastName: 'Doe',
      email: 'kevin@example.com',
      phoneNumber: '987654321',
      documentNumber: '12345678',
      auditInsertUser: 'admin',
    };

    clientRepository.findByEmailOrDocument.mockResolvedValue(null); // Client doesn't exist
    clientRepository.save.mockImplementation(async (client) => client); // Return the saved client

    // Act
    const result = await useCase.execute(dto);

    // Assert
    expect(clientRepository.findByEmailOrDocument).toHaveBeenCalledWith(dto.email, dto.documentNumber);
    expect(clientRepository.save).toHaveBeenCalled();
    expect(eventPublisher.publishClientRegisteredEvent).toHaveBeenCalledWith(result);
    expect(result.firstName).toBe(dto.firstName);
    expect(result.id).toBeDefined(); // Ensures the Factory Method created a UUID
  });

  it('should throw ConflictException if client already exists', async () => {
    // Arrange
    const dto: RegisterClientDto = {
      firstName: 'Kevin',
      lastName: 'Doe',
      email: 'kevin@example.com',
      phoneNumber: '987654321',
      documentNumber: '12345678',
      auditInsertUser: 'admin',
    };

    // Mock the repository to return an existing client
    clientRepository.findByEmailOrDocument.mockResolvedValue({} as any); 

    // Act & Assert
    await expect(useCase.execute(dto)).rejects.toThrow(ConflictException);
    
    // Ensure save and publish were NEVER called
    expect(clientRepository.save).not.toHaveBeenCalled();
    expect(eventPublisher.publishClientRegisteredEvent).not.toHaveBeenCalled();
  });
});