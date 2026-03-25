import { Controller, Logger } from '@nestjs/common';
import { EventPattern, Payload, Ctx, RmqContext } from '@nestjs/microservices';
import { ValidateClientUseCase } from '../../../application/use-cases/validate-client.use-case';

@Controller()
export class RabbitMQEventConsumer {
  private readonly logger = new Logger(RabbitMQEventConsumer.name);

  constructor(private readonly validateClientUseCase: ValidateClientUseCase) {}

  @EventPattern('client.registered')
  async handleClientRegisteredEvent(
    @Payload() data: any,
    @Ctx() context: RmqContext,
  ) {

    const delaySeconds = data.simulationDelay || 0;

    if (delaySeconds > 0) {
      this.logger.log(`⏳ [SIMULATION] Sleeping for ${delaySeconds} seconds before validating...`);
    
      await new Promise(resolve => setTimeout(resolve, delaySeconds * 1000));
    }

    this.logger.log(`📥 Received new message from Microservice A`);
    
    await this.validateClientUseCase.execute(data);
  }
}