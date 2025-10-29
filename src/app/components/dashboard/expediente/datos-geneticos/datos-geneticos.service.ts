import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';


const headers= new HttpHeaders()
.set('content-type', 'application/json')
.set('Access-Control-Allow-Origin', '*');

@Injectable({
  providedIn: 'root'
})
export class DatosGeneticosService {
 
  public baseUrl = "http://127.0.0.1:8000/api/pacientes/";
  constructor(private httpClient: HttpClient) { }

  public getDatosGeneticos(): Observable<any> {
    return this.httpClient.get(this.baseUrl, { 'headers': headers });
  }
}
