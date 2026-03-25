import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Client } from '../../../core/models/client.model';
import { ClientService } from '../../../core/service/client.service';
import { Subscription } from 'rxjs';
import { SocketService } from '../../../core/service/socket.service';

type SortKey = keyof Client | 'fullName';

@Component({
    selector: 'app-client-list',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './client-list.component.html'
})
export class ClientListComponent implements OnInit, OnDestroy {
    clients: Client[] = [];
    searchTerm: string = '';
    isLoading = true;
    skeletonRows = Array(5).fill(0);
    sortKey: SortKey = 'auditInsertDate';
    sortDirection: 'asc' | 'desc' = 'desc';
    private socketSub?: Subscription;

    constructor(
        private readonly clientService: ClientService,
        private readonly socketService: SocketService,
        private readonly cdr: ChangeDetectorRef
    ) { }

    ngOnInit(): void {
        this.loadClients();
        this.setupSocketConnection();
    }

    ngOnDestroy(): void {
        this.socketSub?.unsubscribe();
    }

    get filteredClients(): Client[] {
        if (!this.searchTerm.trim()) {
            return this.clients;
        }
        const term = this.searchTerm.toLowerCase();
        return this.clients.filter(c => 
            c.firstName.toLowerCase().includes(term) ||
            c.lastName.toLowerCase().includes(term) ||
            c.email.toLowerCase().includes(term)
        );
    }

    setupSocketConnection(): void {
        this.socketSub = this.socketService.onClientStatusUpdated().subscribe({
            next: (update) => {
                const clientIndex = this.clients.findIndex(c => c.id === update.id);
                if (clientIndex !== -1) {
                    this.clients[clientIndex].auditState = update.status;
                    this.applySort();
                    this.cdr.detectChanges();
                }
            }
        });
    }

    loadClients(): void {
        this.isLoading = true;
        this.clientService.findAll().subscribe({
            next: (response) => {
                this.clients = response.data;
                this.applySort();
                this.isLoading = false;
                this.cdr.detectChanges();
            },
            error: (err) => {
                console.error('Error loading clients:', err);
                this.isLoading = false;
            }
        });
    }

    toggleSort(key: SortKey): void {
        if (this.sortKey === key) {
            this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
        } else {
            this.sortKey = key;
            this.sortDirection = 'asc';
        }
        this.applySort();
    }

    private applySort(): void {
        this.clients.sort((a, b) => {
            let valA: any, valB: any;

            if (this.sortKey === 'fullName') {
                valA = `${a.firstName} ${a.lastName}`.toLowerCase();
                valB = `${b.firstName} ${b.lastName}`.toLowerCase();
            } else {
                valA = a[this.sortKey as keyof Client] ?? '';
                valB = b[this.sortKey as keyof Client] ?? '';
                
                if (typeof valA === 'string') valA = valA.toLowerCase();
                if (typeof valB === 'string') valB = valB.toLowerCase();
            }

            if (valA < valB) return this.sortDirection === 'asc' ? -1 : 1;
            if (valA > valB) return this.sortDirection === 'asc' ? 1 : -1;
            return 0;
        });
    }
}