import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { EVENT_PUBLISHER } from './domain/ports/event.publisher.interface';
import { ValidateClientUseCase } from './application/use-cases/validate-client.use-case';
import { RabbitMQEventConsumer } from './infrastructure/adapters/primary/rabbitmq-event.consumer';
import { RabbitMQEventPublisher } from './infrastructure/adapters/secondary/rabbitmq-event.publisher';

@Module({
  imports: [
    ClientsModule.registerAsync([
      {
        name: 'AUDIT_SERVICE',
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (configService: ConfigService) => ({
          transport: Transport.RMQ,
          options: {
            urls: [configService.get<string>('RABBITMQ_URL', 'amqp://localhost:5672')],
            queue: 'queue.client.audit',
            queueOptions: { durable: true },
          },
        }),
      },
      {
        name: 'ERROR_SERVICE',
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (configService: ConfigService) => ({
          transport: Transport.RMQ,
          options: {
            urls: [configService.get<string>('RABBITMQ_URL', 'amqp://localhost:5672')],
            queue: 'queue.client.error',
            queueOptions: { durable: true },
          },
        }),
      },
    ]),
  ],
  controllers: [RabbitMQEventConsumer],
  providers: [
    ValidateClientUseCase,
    {
      provide: EVENT_PUBLISHER,
      useClass: RabbitMQEventPublisher,
    },
  ],
})
export class ValidationModule {}