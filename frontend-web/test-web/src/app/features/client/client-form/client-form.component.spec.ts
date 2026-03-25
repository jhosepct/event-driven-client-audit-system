import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { ClientFormComponent } from './client-form.component';
import { ClientService } from '../../../core/service/client.service';
import { vi, describe, it, expect, beforeEach } from 'vitest';

describe('ClientFormComponent', () => {
  let component: ClientFormComponent;
  let fixture: ComponentFixture<ClientFormComponent>;
  const mockClientService = { create: vi.fn() };
  const mockRouter = { navigate: vi.fn() };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, ClientFormComponent],
      providers: [
        { provide: ClientService, useValue: mockClientService },
        { provide: Router, useValue: mockRouter }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ClientFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should mark form as invalid when empty', () => {
    expect(component.registrationForm.valid).toBe(false);
  });

  it('should call service and navigate on successful submit', () => {
    component.registrationForm.patchValue({
      firstName: 'Kevin',
      lastName: 'Dev',
      email: 'kevin@test.com',
      phoneNumber: '999888777',
      documentNumber: '75989192',
      auditInsertUser: 'admin',
      simulationDelay: 3
    });

    mockClientService.create.mockReturnValue(of({ message: 'Ok', data: {} as any }));

    component.onSubmit();

    expect(mockClientService.create).toHaveBeenCalled();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/list']);
  });
});