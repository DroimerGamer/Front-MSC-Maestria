import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { number } from 'echarts';
import { Observable, Subject } from 'rxjs';
import { Diagnostico } from 'src/app/shared/model/diagnostico';
@Injectable({
  providedIn: 'root'
})
export class DiagnosticoService {
  public _Diagnosticos: Observable<Diagnostico[]>; 
  private _url:string = "http://127.0.0.1:8000/";
  Diagnosticoc: Diagnostico[] = [];

  private newDiagSubject = new Subject<void>();
  newDiag$ = this.newDiagSubject.asObservable();

  notifyNewDiagreated(): void {
    this.newDiagSubject.next();
  }

  constructor(private http:HttpClient) { }
   
  getDiagnostico():Observable<Diagnostico[]>{
    let dir= this._url + "api/diagnostico/";
    return this.http.get<Diagnostico[]>(dir);
  }

  getDiagnosticoById(id: number):Observable<Diagnostico>{
    let dir= this._url + "api/diagnostico/"+id;
    return this.http.get<Diagnostico>(dir);
  }

  getDiagnosticoByExp(id:number):Observable<Diagnostico[]>{
    let dir= this._url + "/api/diagnostico/exp/"+id;
    return this.http.get<Diagnostico[]>(dir);
  }
  
  deleteDiagnostico(id:number){
    let dir = this._url + "api/diagnostico/"+ id+"/";
    return this.http.delete(dir);
  }

  updateDiagnostico(form:Diagnostico){
    let dir = this._url + "api/diagnostico/"+form.id+"/";
    return this.http.patch(dir, form);
  }

  setDiagnostico(form:Diagnostico){
    let dir = this._url + "api/diagnostico/";
    return this.http.post(dir, form);
  }

  diagnosticoMap: Record<number, string> = {
    0: 'Miocardiopatía Dilatada',
    1: 'Miocardiopatía Hipertrófica',
    2: 'Miocardiopatía Restrictiva',
    3: 'Miocardiopatía No Compacatada',
    4: 'Miocardiopatía Arritmogénica',
    5: 'Síndrome de QT Largo',
    6: 'Síndrome de QT Corto',
    7: 'Síndrome de Brugada',
    8: 'Síndrome de Repolarización Precoz',
    9: 'Sin Diagnóstico',
    10: 'HF MS',
    11: 'Taquicardia Ventricular Polimórfica Catecolaminérgica'
  };

  getDiagnosticoDescripcion(diagnostico: number): string {
    return this.diagnosticoMap[diagnostico] || 'Desconocido';
  }

}
