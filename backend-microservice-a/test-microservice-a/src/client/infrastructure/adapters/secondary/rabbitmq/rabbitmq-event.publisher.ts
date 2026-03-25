import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import type { IEventPublisher } from '../../../../domain/ports/event.publisher.interface';
import { Client } from '../../../../domain/entities/client.entity';

@Injectable()
export class RabbitMQEventPublisher implements IEventPublisher {
  constructor(
    @Inject('RABBITMQ_SERVICE') private readonly rabbitClient: ClientProxy,
  ) {}

  async publishClientRegisteredEvent(client: Client, delay: number = 0): Promise<void> {
    const eventPattern = 'client.registered';

    const payload = {
      ...client,
      simulationDelay: delay
    };
    
    this.rabbitClient.emit(eventPattern, payload);
    
  }
}