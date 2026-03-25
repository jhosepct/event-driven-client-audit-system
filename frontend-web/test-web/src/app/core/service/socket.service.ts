import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class SocketService {
    private socket: Socket;

    constructor() {
        this.socket = io(environment.apiUrl.replace('/api', '')); 
    }

    onClientStatusUpdated(): Observable<{ id: string, status: string }> {
        return new Observable(observer => {
            this.socket.on('clientStatusUpdated', (data) => {
                observer.next(data);
            });
        });
    }

    disconnect() {
        if (this.socket) {
            this.socket.disconnect();
        }
    }
}