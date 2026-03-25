import { Injectable, Inject, Logger } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { lastValueFrom } from 'rxjs';
import { IEventPublisher } from '../../../domain/ports/event.publisher.interface';
import { ClientPayload } from '../../../domain/entities/client-payload.entity';

@Injectable()
export class RabbitMQEventPublisher implements IEventPublisher {
  private readonly logger = new Logger(RabbitMQEventPublisher.name);

  constructor(
    @Inject('AUDIT_SERVICE') private readonly auditClient: ClientProxy,
    @Inject('ERROR_SERVICE') private readonly errorClient: ClientProxy,
  ) {}

  async publishValidatedClient(client: ClientPayload): Promise<void> {
    this.logger.log(`Dispatching success event to audit queue: ${client.id}`);
    
    await lastValueFrom(
      this.auditClient.emit('client.audit', client)
    );
  }

  async publishInvalidClient(client: ClientPayload, reason: string): Promise<void> {
    this.logger.warn(`Dispatching error event to dead-letter queue: ${client.id}`);
    
    await lastValueFrom(
      this.errorClient.emit('client.error', { 
        ...client, 
        errorReason: reason,
        occurredAt: new Date().toISOString() 
      })
    );
  }
}