// data.service.ts
import { Injectable } from '@angular/core';
import { catchError, Observable, of, throwError } from 'rxjs';
import { Table } from './table';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Paciente } from 'src/app/shared/model/paciente';


@Injectable({
  providedIn: 'root'
})
export class DataService {
  private url = 'http://127.0.0.1:8000/'; // Asegúrate de que esta URL sea correcta

  constructor(private http: HttpClient) {}

  getAllPacientes(page: number, pageSize: number): Observable<Paciente[]> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('pageSize', pageSize.toString());

    return this.http.get<Paciente[]>(this.url + 'api/pacientes/', { params }).pipe(
      catchError((err) => {
        console.error("Error fetching pacientes:", err);
        return throwError("Error fetching pacientes"); // Devuelve un error observable
      })
    );
  }

  getAllPacientesByUser(page: number, pageSize: number, id:number | null): Observable<Paciente[]> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('pageSize', pageSize.toString());
    
      if (id === null) {
        return throwError('ID de usuario indefinido');
      }

    return this.http.get<Paciente[]>(this.url + 'api/pacientes_por_doctor/'+id, { params }).pipe(
      catchError((err) => {
        console.error("Error fetching pacientes:", err);
        return throwError("Error fetching pacientes"); // Devuelve un error observable
      })
    );
  }
}
