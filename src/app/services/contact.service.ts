import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ContactRequest {
  name: string;
  email: string;
  subject: string;
  message: string;
}

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  // Update this URL when deploying your API.
  private readonly apiUrl = 'https://localhost:7198/api/email/send';

  constructor(private readonly http: HttpClient) { }

  sendMessage(payload: ContactRequest): Observable<void> {
    return this.http.post<void>(this.apiUrl, payload);
  }
}
