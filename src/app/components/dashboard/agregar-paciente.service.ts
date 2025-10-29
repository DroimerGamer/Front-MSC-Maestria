import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Form } from '@angular/forms';
import { Observable } from 'rxjs';
import { Paciente } from 'src/app/shared/model/paciente';
import { Expediente } from 'src/app/shared/model/expediente';

@Injectable({
  providedIn: 'root'
})
export class AgregarPacienteService {

  private url = "http://127.0.0.1:8000/";
  constructor(private http:HttpClient ) {}


  submitApplication(nombre:string, apellidos:string, estatus:string, edaddiag:string, fecnac:string, peso:string, talla:string, sexo:string, sdg:string, origen:string,){
    console.log(nombre, apellidos, edaddiag, fecnac, estatus, peso, talla, sexo, origen, sdg);
    
  }
  submitForm(form:Paciente){
      let dir:string = this.url + "api/pacientes/"; 
    return this.http.post<Expediente>(dir,form);
  }
}
