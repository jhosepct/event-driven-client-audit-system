import { randomUUID } from 'crypto';

export class Client {
  constructor(
    public readonly id: string,
    public readonly firstName: string,
    public readonly lastName: string,
    public readonly email: string,
    public readonly phoneNumber: string,
    public readonly documentNumber: string,
    public readonly auditState: string,
    public readonly auditInsertDate: Date,
    public readonly auditInsertUser: string,
  ) {}

  // Factory method to encapsulate business rules for creating a new Client
  static create(
    firstName: string,
    lastName: string,
    email: string,
    phoneNumber: string,
    documentNumber: string,
    auditInsertUser: string,
  ): Client {
    return new Client(
      randomUUID(),
      firstName,
      lastName,
      email,
      phoneNumber,
      documentNumber,
      'PROCESSING', // Default business state
      new Date(),
      auditInsertUser,
    );
  }

  updateAuditState(newState: string): Client {
    return new Client(
      this.id,
      this.firstName,
      this.lastName,
      this.email,
      this.phoneNumber,
      this.documentNumber,
      newState, // Aquí pasamos el nuevo valor
      this.auditInsertDate,
      this.auditInsertUser
    );
  }
}