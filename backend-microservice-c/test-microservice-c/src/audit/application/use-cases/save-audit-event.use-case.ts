import { Injectable, Inject, Logger } from '@nestjs/common';
import { ClientEvent } from '../../domain/entities/client-event.entity';
import { EVENT_REPOSITORY, type IEventRepository } from '../../domain/ports/event.repository.interface';

@Injectable()
export class SaveAuditEventUseCase {
  private readonly logger = new Logger(SaveAuditEventUseCase.name);

  constructor(
    @Inject(EVENT_REPOSITORY)
    private readonly eventRepository: IEventRepository,
  ) {}

  async execute(payload: any, eventType: string): Promise<void> {
    this.logger.log(`Processing audit event [${eventType}] for client ID: ${payload.id}`);

    const auditEvent = ClientEvent.create(
      payload.id, 
      eventType,
      payload,
      payload.auditInsertUser || 'SYSTEM_PROCESSOR'
    );

    await this.eventRepository.save(auditEvent);

    this.logger.log(`✅ Audit event [${eventType}] successfully saved in the database.`);
  }
}