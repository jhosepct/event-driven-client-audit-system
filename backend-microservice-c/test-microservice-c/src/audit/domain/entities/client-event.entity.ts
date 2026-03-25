import { randomUUID } from 'crypto';

export class ClientEvent {
  constructor(
    public readonly id: string,
    public readonly clientId: string,
    public readonly eventType: string,
    public readonly payload: string,
    public readonly auditState: string,
    public readonly auditInsertDate: Date,
    public readonly auditInsertUser: string,
  ) {}

  static create(
    clientId: string,
    eventType: string,
    rawPayload: any,
    insertUser: string = 'SYSTEM_AUDIT'
  ): ClientEvent {
    return new ClientEvent(
      randomUUID(),
      clientId,
      eventType,
      typeof rawPayload === 'string' ? rawPayload : JSON.stringify(rawPayload),
      'PROCESSED', // Default business state
      new Date(),
      insertUser
    );
  }
}