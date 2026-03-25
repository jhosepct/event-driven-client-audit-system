import { Injectable, Inject, Logger } from '@nestjs/common';
import { ClientPayload } from '../../domain/entities/client-payload.entity';
import { EVENT_PUBLISHER, type IEventPublisher } from '../../domain/ports/event.publisher.interface';

@Injectable()
export class ValidateClientUseCase {
  private readonly logger = new Logger(ValidateClientUseCase.name);

  constructor(
    @Inject(EVENT_PUBLISHER)
    private readonly eventPublisher: IEventPublisher,
  ) {}

  async execute(rawPayload: any): Promise<void> {
    this.logger.log(`Processing client validation for ID: ${rawPayload.id}`);

    const client = new ClientPayload(
      rawPayload.id,
      rawPayload.firstName,
      rawPayload.lastName,
      rawPayload.email,
      rawPayload.phoneNumber,
      rawPayload.documentNumber,
      rawPayload.auditState,
      rawPayload.auditInsertDate,
      rawPayload.auditInsertUser,
    );

    if (client.isValidPhoneNumber()) {
      // Path A: Valid
      this.logger.log(`✅ SUCCESS: Phone number for ${client.id} is VALID.`);
      await this.eventPublisher.publishValidatedClient(client);
    } else {
      // Path B: Invalid
      this.logger.warn(`❌ FAILED: Phone number for ${client.id} is INVALID.`);
      await this.eventPublisher.publishInvalidClient(
        client, 
        'Validation Error: Phone number must contain only numeric digits'
      );
    }
  }
}