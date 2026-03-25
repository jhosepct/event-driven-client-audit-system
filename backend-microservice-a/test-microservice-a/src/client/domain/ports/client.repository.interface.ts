import { Client } from '../entities/client.entity';

export const CLIENT_REPOSITORY = Symbol('CLIENT_REPOSITORY');

export interface IClientRepository {
  save(client: Client): Promise<Client>;
  findByEmailOrDocument(email: string, documentNumber: string): Promise<Client | null>;
  findAll(): Promise<Client[]>;
  findById(id: string): Promise<Client | null>;
}