import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Color } from '../models/color';
import { ApiConfig } from '../config/api.config';

@Injectable({
  providedIn: 'root'
})
export class ColorService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl = `${ApiConfig.apiUrl}/colors`;

  findAll(): Observable<Color[]> {
    return this.http.get<Color[]>(this.apiUrl);
  }
}
