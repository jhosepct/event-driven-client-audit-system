import { Controller, Inject, Logger } from '@nestjs/common';
import { ClientProxy, EventPattern, Payload } from '@nestjs/microservices';
import { SaveAuditEventUseCase } from '../../../application/use-cases/save-audit-event.use-case';

@Controller()
export class RabbitMQEventConsumer {
  private readonly logger = new Logger(RabbitMQEventConsumer.name);

  constructor(
    private readonly saveAuditEventUseCase: SaveAuditEventUseCase,
    @Inject('RABBITMQ_SERVICE') private readonly rabbitClient: ClientProxy,
  ) { }

  @EventPattern('client.audit')
  async handleSuccessfulAudit(@Payload() data: any) {
    this.logger.log(`📥 [C] Received success audit event for client: ${data.id}`);

    try {
      await this.saveAuditEventUseCase.execute(data, 'SUCCESS');
      this.emitToMicroA(data.id, 'SUCCESS');
    } catch (error) {
      this.logger.error(`❌ Failed to process success audit: ${error.message}`);
    }
  }

  @EventPattern('client.error')
  async handleErrorAudit(@Payload() data: any) {
    this.logger.warn(`📥 [C] Received error audit event for client: ${data.id || 'unknown'}`);

    try {
      await this.saveAuditEventUseCase.execute(data, 'ERROR');
      this.emitToMicroA(data.id, 'ERROR');
    } catch (error) {
      this.logger.error(`❌ Failed to process error audit: ${error.message}`);
    }
  }

  private emitToMicroA(clientId: string, status: string) {
    const pattern = 'client.audit.processed';
    const payload = { clientId, status };

    this.logger.log(`📤 [C] Emitting '${pattern}' for client ${clientId} with status ${status}`);
    
    this.rabbitClient.emit(pattern, payload);
  }
}