import { ClientEvent } from '../entities/client-event.entity';


export const EVENT_REPOSITORY = Symbol('EVENT_REPOSITORY');

export interface IEventRepository {
  save(event: ClientEvent): Promise<void>;
}