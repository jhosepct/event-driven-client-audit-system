import { Controller, Logger, Inject } from '@nestjs/common';
import { EventPattern, MessagePattern, Payload } from '@nestjs/microservices';
import { type IClientRepository, CLIENT_REPOSITORY } from 'src/client/domain/ports/client.repository.interface';
import { EventsGateway } from '../../primary/gateways/events.gateway';

@Controller()
export class ClientStatusConsumer {
    private readonly logger = new Logger(ClientStatusConsumer.name);

    constructor(
        @Inject(CLIENT_REPOSITORY) private readonly clientRepository: IClientRepository,
        private readonly eventsGateway: EventsGateway,
    ) { }

    @EventPattern('client.audit.processed')
    @MessagePattern('client.audit.processed')
    async handleAuditResult(@Payload() data: { clientId: string, status: string }) {
        this.logger.log(`📥 Event received: client.audit.processed`);
        this.logger.debug(`Payload: ${JSON.stringify(data)}`);

        try {
            const client = await this.clientRepository.findById(data.clientId);
            
            if (!client) {
                this.logger.warn(`⚠️ Client with ID ${data.clientId} not found in database.`);
                return;
            }

            this.logger.log(`🔍 Client found. Current state: ${client.auditState}. Transitioning to: ${data.status}`);

            // Update Domain Entity and Persist
            await this.clientRepository.save(client.updateAuditState(data.status));
            this.logger.log(`✅ Database state updated for client: ${data.clientId}`);

            // Broadcast via WebSockets
            this.logger.log(`📡 Emitting Socket.io update for client: ${data.clientId}`);
            this.eventsGateway.server.emit('clientStatusUpdated', {
                id: data.clientId,
                status: data.status
            });

        } catch (error) {
            this.logger.error(`❌ Error processing audit result: ${error.message}`);
        }
    }
}