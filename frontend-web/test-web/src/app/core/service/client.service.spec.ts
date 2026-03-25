import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ClientService } from './client.service';
import { environment } from '../../../environments/environment';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';

describe('ClientService', () => {
  let service: ClientService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ClientService]
    });
    service = TestBed.inject(ClientService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should fetch all clients and return typed ApiResponse', () => {
    const mockResponse = {
      message: 'Success',
      data: [{ id: '1', firstName: 'Kevin', auditInsertUser: 'admin' }]
    };

    service.findAll().subscribe(res => {
      expect(res.data.length).toBe(1);
      expect(res.data[0].firstName).toBe('Kevin');
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/clients`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should send x-simulation-delay header when delay is provided', () => {
    const mockClient = { firstName: 'Test', lastName: 'User', email: 'a@a.com', phoneNumber: '123', documentNumber: '12345678', auditInsertUser: 'admin' };

    service.create(mockClient, 5).subscribe();

    const req = httpMock.expectOne(`${environment.apiUrl}/clients`);
    expect(req.request.headers.has('x-simulation-delay')).toBe(true);
    expect(req.request.headers.get('x-simulation-delay')).toBe('5');
    req.flush({ message: 'Created', data: mockClient });
  });
});