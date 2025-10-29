import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PacientesService } from '../pacientes/pacientes.service';
import { Paciente } from 'src/app/shared/model/paciente';
import { Expediente } from 'src/app/shared/model/expediente';

@Injectable({
  providedIn: 'root'
})
export class ExpedienteService {

  private _idpaciente : number;
  private _idexpediente: number;
  private _url:string = "http://127.0.0.1:8000/";
  
  constructor(private http: HttpClient) {}

  get idpaciente():number{
    return this._idpaciente;
  }

  set idpaciente(id:number){
    this._idpaciente = id;
  }
  
  get idexpediente(){
    return this._idexpediente;
  }

  set idexpediente(id:number){
    this._idexpediente = id;
  }

  getExpediente(id:number):Observable<Expediente>{
    let dir = this._url + 'api/expediente/' + id;
    return this.http.get<Expediente>(dir);
  }

  getExpedienteUserbyId(id:number):Observable<Expediente[]>{
    let dir = this._url + 'api/expediente_user/' + id;
    return this.http.get<Expediente[]>(dir);
  }
  



}
