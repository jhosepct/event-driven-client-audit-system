import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientEventOrmEntity } from './adapters/secondary/mysql/client-event.orm-entity';
import { RabbitMQEventConsumer } from './adapters/primary/rabbitmq-event.consumer';
import { SaveAuditEventUseCase } from '../application/use-cases/save-audit-event.use-case';
import { MysqlEventRepository } from './adapters/secondary/mysql/mysql-event.repository';
import { EVENT_REPOSITORY } from '../domain/ports/event.repository.interface';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'RABBITMQ_SERVICE',
        transport: Transport.RMQ,
        options: {
          urls: [process.env.RABBITMQ_URL || 'amqp://localhost:5672'],
          queue: 'queue.client.status_update',
          queueOptions: { durable: true },
        },
      },
    ]),
    TypeOrmModule.forFeature([ClientEventOrmEntity]),
  ],
  controllers: [RabbitMQEventConsumer],
  providers: [
    SaveAuditEventUseCase,
    {
      provide: EVENT_REPOSITORY,
      useClass: MysqlEventRepository,
    },
  ],
})
export class AuditModule {}