import { Client } from '../entities/client.entity';

export const EVENT_PUBLISHER = Symbol('EVENT_PUBLISHER');

export interface IEventPublisher {
  publishClientRegisteredEvent(client: Client, delay?: number): Promise<void>;
}