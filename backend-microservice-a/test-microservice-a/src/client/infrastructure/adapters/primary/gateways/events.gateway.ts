import { WebSocketGateway, WebSocketServer, OnGatewayInit, OnGatewayConnection } from '@nestjs/websockets';
import { Server } from 'socket.io';
import { Logger } from '@nestjs/common';

@WebSocketGateway({ 
  cors: { origin: '*' },
  transports: ['websocket', 'polling'] 
})
export class EventsGateway implements OnGatewayInit, OnGatewayConnection {
  @WebSocketServer() server: Server;
  private readonly logger = new Logger(EventsGateway.name);

  afterInit(server: Server) {
    this.logger.log('🌐 WebSocket Gateway Initialized');
  }

  handleConnection(client: any) {
    this.logger.log(`🔌 Client connected: ${client.id}`);
  }
}