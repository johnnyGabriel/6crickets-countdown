import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { getCountdownApiResponseMock } from '../../../mock/countdownApi';
import { CountdownResponse } from './model';


@Injectable({
  providedIn: 'root',
})
export class CountdownService {

  private httpClient = inject(HttpClient);

  private apiHost = 'http://api.host.com/api';
  
  get(): Observable<CountdownResponse> {
    // uncomment to request the real API
    // return this.httpClient.get<CountdownResponse>(`${this.apiHost}/deadline`);
    return of(getCountdownApiResponseMock());
  }
  
}
