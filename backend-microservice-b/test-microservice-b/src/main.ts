import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap() {
  // We read the RabbitMQ URL from the environment
  const rabbitMqUrl = process.env.RABBITMQ_URL || 'amqp://localhost:5672';

  // We create a pure Microservice, not an HTTP server
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.RMQ,
      options: {
        urls: [rabbitMqUrl],
        queue: 'queue.client.register', // This is the queue we are CONSUMING from
        queueOptions: {
          durable: true,
        },
      },
    },
  );

  await app.listen();
  console.log('Microservice B (Processor) is listening for messages on RabbitMQ...');
}
bootstrap();