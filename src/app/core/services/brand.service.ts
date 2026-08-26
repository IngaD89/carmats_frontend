import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Brand } from '../models/brand';
import { ApiConfig } from '../config/api.config';


@Injectable({
  providedIn: 'root'
})
export class BrandService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl = `${ApiConfig.apiUrl}/brands`;

  findAll(): Observable<Brand[]> {
    return this.http.get<Brand[]>(this.apiUrl);
  }
}
