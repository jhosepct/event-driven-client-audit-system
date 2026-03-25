export class ClientPayload {
  constructor(
    public readonly id: string,
    public readonly firstName: string,
    public readonly lastName: string,
    public readonly email: string,
    public readonly phoneNumber: string,
    public readonly documentNumber: string,
    public readonly auditState: string,
    public readonly auditInsertDate: string | Date, 
    public readonly auditInsertUser: string,
  ) {}

  isValidPhoneNumber(): boolean {
    const phoneRegex = /^[0-9]+$/;
    return phoneRegex.test(this.phoneNumber);
  }
}