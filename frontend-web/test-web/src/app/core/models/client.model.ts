export interface Client {
  id?: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  documentNumber: string;
  auditState?: string;
  auditInsertDate?: string;
  auditInsertUser: string;
}

export type CreateClientDto = Omit<Client, 'id' | 'auditState' | 'auditInsertDate'>;