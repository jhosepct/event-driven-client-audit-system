import 'zone.js';
import 'zone.js/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ClientListComponent } from './client-list.component';
import { ClientService } from '../../../core/service/client.service';
import { SocketService } from '../../../core/service/socket.service';
import { of, Subject } from 'rxjs';
import { vi, describe, it, expect, beforeEach } from 'vitest';

describe('ClientListComponent', () => {
  let component: ClientListComponent;
  let fixture: ComponentFixture<ClientListComponent>;
  let socketSubject: Subject<any>;
  
  const mockClientService = { 
    findAll: vi.fn() 
  };
  const mockSocketService = { 
    onClientStatusUpdated: vi.fn() 
  };

  beforeEach(async () => {
    socketSubject = new Subject();
    
    mockClientService.findAll.mockReturnValue(of({ 
      data: [{ id: '123', firstName: 'Kevin', auditState: 'PROCESSING' }] 
    }));
    
    mockSocketService.onClientStatusUpdated.mockReturnValue(socketSubject.asObservable());

    await TestBed.configureTestingModule({
      imports: [ClientListComponent],
      providers: [
        { provide: ClientService, useValue: mockClientService },
        { provide: SocketService, useValue: mockSocketService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ClientListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should update client status when socket event is received', async () => {
    expect(component.clients[0].auditState).toBe('PROCESSING');

    socketSubject.next({ id: '123', status: 'SUCCESS' });
    
    await Promise.resolve();
    fixture.detectChanges();

    expect(component.clients[0].auditState).toBe('SUCCESS');
  });
});