import { Client } from './client.entity';

describe('Client Entity', () => {
  it('should create a valid client with default business rules', () => {
    // Arrange
    const firstName = 'Kevin';
    const lastName = 'Doe';
    const email = 'kevin@example.com';
    const phoneNumber = '987654321';
    const documentNumber = '75989192';
    const auditInsertUser = 'admin';

    // Act
    const client = Client.create(
      firstName,
      lastName,
      email,
      phoneNumber,
      documentNumber,
      auditInsertUser,
    );

    // Assert
    expect(client.id).toBeDefined();
    expect(typeof client.id).toBe('string');
    expect(client.id.length).toBeGreaterThan(30); // UUID check
    expect(client.firstName).toBe(firstName);
    expect(client.lastName).toBe(lastName);
    
    // Check mandatory default business rules
    expect(client.auditState).toBe('ACTIVE');
    expect(client.auditInsertDate).toBeInstanceOf(Date);
    expect(client.auditInsertUser).toBe(auditInsertUser);
  });
});