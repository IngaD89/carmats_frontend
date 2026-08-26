import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Model } from '../models/model';
import { ApiConfig } from '../config/api.config';

@Injectable({
  providedIn: 'root'
})
export class ModelService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl = `${ApiConfig.apiUrl}/models`;

  findByBrandId(brandId: string): Observable<Model[]> {
    return this.http.get<Model[]>(`${this.apiUrl}/brands/${brandId}`);
  }
}
