import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';
import { Empresa } from '../models/empresa.model';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class EmpresasService {
  private http = inject(HttpClient);
  private url = `${environment.apiBase}/empresas`;

  listar(): Observable<Empresa[]> {
    return this.http.get<Empresa[]>(this.url).pipe(
      catchError(err => throwError(() => err))
    );
  }

  criar(payload: Empresa): Observable<Empresa> {
    return this.http.post<Empresa>(this.url, payload).pipe(
      catchError(err => throwError(() => err))
    );
  }
}
