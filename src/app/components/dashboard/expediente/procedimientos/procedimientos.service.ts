import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { Procedimientos } from 'src/app/shared/model/procedimientos';

@Injectable({
  providedIn: 'root'
})
export class ProcedimientosService {
  private apiUrl = 'http://127.0.0.1:8000/';
  
  constructor(private http: HttpClient) {}

  private newProcsubject = new Subject<void>();
  newProc$ = this.newProcsubject.asObservable();

  notifyNewProc(): void {
    this.newProcsubject.next();
  }

  setProcedimientos(form:Procedimientos){
    let dir = this.apiUrl + "api/procedimientos/";
    return this.http.post(dir, form);
  }

  getProcedimientos(){
    let dir = this.apiUrl + "api/procedimientos/";
    return this.http.get(dir);
  }

  getProcedimientosByExp(id:number):Observable<Procedimientos[]>{
    let dir = this.apiUrl + "api/procbyexp/"+id+"/";
    return this.http.get<Procedimientos[]>(dir);
  }
  
  delete(id:number){
    let dir = this.apiUrl + "api/procedimientos/"+id+"/";
    return this.http.delete(dir);
  }

  getProcedById(id: number):Observable<Procedimientos>{
    let dir= this.apiUrl + "api/procedimientos/"+id+"/";
    return this.http.get<Procedimientos>(dir);
  }

  updateProcedimientos(form:Procedimientos){
    let dir = this.apiUrl + "api/procedimientos/"+form.id+"/";
    return this.http.patch(dir, form);
  }
  arritmiaMap: Record<number, string> = {
    0: 'NINGUNA',
    1: 'TSV',
    2: 'BAV1',
    3: 'BAV2',
    4: 'BAV3',
    5: 'TV',
    6: 'FV',
    7: 'FA',
    8: 'BRDHH',
    9: 'BRIHH',
    10: 'Flutter Auricular',
    11: 'Bradicardia',
    12: 'Bigeminismo'
  };

  getArritmiaDescripcion(arritmia: number): string {
    return this.arritmiaMap[arritmia] || 'Desconocido';
  }

}
