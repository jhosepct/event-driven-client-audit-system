import { Test, TestingModule } from '@nestjs/testing';
import { SaveAuditEventUseCase } from './save-audit-event.use-case';
import { EVENT_REPOSITORY } from '../../domain/ports/event.repository.interface';
import { ClientEvent } from '../../domain/entities/client-event.entity';

describe('SaveAuditEventUseCase', () => {
  let useCase: SaveAuditEventUseCase;
  let repositoryMock: any;

  beforeEach(async () => {
    repositoryMock = {
      save: jest.fn().mockResolvedValue(undefined),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SaveAuditEventUseCase,
        {
          provide: EVENT_REPOSITORY,
          useValue: repositoryMock,
        },
      ],
    }).compile();

    useCase = module.get<SaveAuditEventUseCase>(SaveAuditEventUseCase);
  });

  it('should be defined', () => {
    expect(useCase).toBeDefined();
  });

  it('should create a ClientEvent and call repository.save', async () => {
    const mockPayload = {
      id: 'b4496d67-6ef9-4cc5-8996-f1856c95cd9a',
      firstName: 'Kevin',
      auditInsertUser: 'admin_user'
    };
    const eventType = 'SUCCESS';

    await useCase.execute(mockPayload, eventType);

    expect(repositoryMock.save).toHaveBeenCalledTimes(1);

    const savedEvent = repositoryMock.save.mock.calls[0][0];
    expect(savedEvent).toBeInstanceOf(ClientEvent);
    expect(savedEvent.clientId).toBe(mockPayload.id);
    expect(savedEvent.eventType).toBe(eventType);
    expect(savedEvent.auditInsertUser).toBe('admin_user');
  });

  it('should use default user if auditInsertUser is missing in payload', async () => {
    // Arrange
    const payloadWithoutUser = { id: '123' };
    
    // Act
    await useCase.execute(payloadWithoutUser, 'ERROR');

    // Assert
    const savedEvent = repositoryMock.save.mock.calls[0][0];
    expect(savedEvent.auditInsertUser).toBe('SYSTEM_PROCESSOR');
  });
});