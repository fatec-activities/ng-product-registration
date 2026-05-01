import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Client } from './client';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ClientService {
  apiUrl = "http://localhost:3000/clients";

  constructor(private http: HttpClient) { }

  getAllProducts(): Observable<Client[]> {
    return this.http.get<Client[]>(this.apiUrl);
  }

  save(client: Client): Observable<Client> {
    return this.http.post<Client>(this.apiUrl, client);
  }
}
