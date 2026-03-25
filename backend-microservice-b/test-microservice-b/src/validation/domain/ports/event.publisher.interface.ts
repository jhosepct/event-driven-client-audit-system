import type { ClientPayload } from '../entities/client-payload.entity';

export const EVENT_PUBLISHER = Symbol('EVENT_PUBLISHER');

export interface IEventPublisher {
  // Path A: The phone number is valid
  publishValidatedClient(client: ClientPayload): Promise<void>;
  
  // Path B: The phone number is invalid
  publishInvalidClient(client: ClientPayload, reason: string): Promise<void>;
}