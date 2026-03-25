import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Client, CreateClientDto } from '../models/client.model';
import { ApiResponse } from '../models/api-response.model';

@Injectable({ providedIn: 'root' })
export class ClientService {
    private readonly apiUrl = `${environment.apiUrl}/clients`;

    constructor(private readonly http: HttpClient) { }

    findAll(): Observable<ApiResponse<Client[]>> {
        return this.http.get<ApiResponse<Client[]>>(this.apiUrl);
    }

    /**
     * @param client Data of the client to register
     * @param delay Seconds to simulate processing (sent as custom header)
     */
    create(client: CreateClientDto, delay?: number): Observable<ApiResponse<Client>> {
        let headers = new HttpHeaders();
        
        if (delay !== undefined && delay > 0) {
            headers = headers.set('x-simulation-delay', delay.toString());
        }

        return this.http.post<ApiResponse<Client>>(this.apiUrl, client, { headers });
    }
}