import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ClientController } from './adapters/primary/client.controller';
import { RabbitMQEventPublisher } from './adapters/secondary/rabbitmq/rabbitmq-event.publisher';
import { ClientOrmEntity } from './adapters/secondary/mysql/client.orm-entity';
import { RegisterClientUseCase } from '../application/use-cases/register-client.use-case';
import { CLIENT_REPOSITORY } from '../domain/ports/client.repository.interface';
import { MysqlClientRepository } from './adapters/secondary/mysql/mysql-client.repository';
import { EVENT_PUBLISHER } from '../domain/ports/event.publisher.interface';
import { GetClientsUseCase } from '../application/use-cases/get-clients.use-case';
import { EventsGateway } from './adapters/primary/gateways/events.gateway';
import { ClientStatusConsumer } from './adapters/secondary/rabbitmq/client-status.consumer';

@Module({
  imports: [
    TypeOrmModule.forFeature([ClientOrmEntity]),

    ClientsModule.register([
      {
        name: 'RABBITMQ_SERVICE',
        transport: Transport.RMQ,
        options: {
          urls: [process.env.RABBITMQ_URL || 'amqp://localhost:5672'],
          queue: 'queue.client.register',
          queueOptions: {
            durable: true,
          },
        },
      },
    ]),
  ],
  controllers: [ClientController, ClientStatusConsumer],
  providers: [
    RegisterClientUseCase,
    GetClientsUseCase,
    EventsGateway,
    {
      provide: CLIENT_REPOSITORY,
      useClass: MysqlClientRepository,
    },
    {
      provide: EVENT_PUBLISHER,
      useClass: RabbitMQEventPublisher,
    },
  ],
})
export class ClientModule {}