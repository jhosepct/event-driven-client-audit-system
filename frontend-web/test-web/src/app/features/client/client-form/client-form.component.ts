import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ClientService } from '../../../core/service/client.service';
import { finalize } from 'rxjs/operators';

@Component({
    selector: 'app-client-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './client-form.component.html'
})
export class ClientFormComponent {
    registrationForm: FormGroup;
    isProcessing = false;

    constructor(
        private readonly fb: FormBuilder,
        private readonly clientService: ClientService,
        private readonly router: Router
    ) {
        this.registrationForm = this.fb.group({
            firstName: ['', [Validators.required]],
            lastName: ['', [Validators.required]],
            email: ['', [Validators.required, Validators.email]],
            phoneNumber: ['', [Validators.required]],
            documentNumber: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(20)]],
            auditInsertUser: ['admin_user'],
            simulationDelay: [3, [Validators.min(0), Validators.max(60)]]
        });
    }

    onSubmit(): void {
        if (this.registrationForm.invalid) return;

        this.isProcessing = true;

        const { simulationDelay, ...clientData } = this.registrationForm.value;

        this.clientService.create(clientData, simulationDelay)
            .pipe(finalize(() => this.isProcessing = false))
            .subscribe({
                next: () => {
                    this.router.navigate(['/list']);
                },
                error: (err) => {
                    alert(err.error?.message || 'Server error occurred');
                }
            });
    }

    isInvalid(field: string): boolean {
        const control = this.registrationForm.get(field);
        return !!(control && control.invalid && (control.touched || control.dirty));
    }
}