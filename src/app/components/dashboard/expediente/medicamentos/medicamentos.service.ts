import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { Medicamentos } from 'src/app/shared/model/medicamentos';

@Injectable({
  providedIn: 'root'
})
export class MedicamentosService {

  public _holter: Observable<Medicamentos[]>;
  private _url:string = "http://127.0.0.1:8000/";
  medicamentos: Medicamentos[] = [];

  private newMedicamentosSubject = new Subject<void>();
  newMedic$ = this.newMedicamentosSubject.asObservable();

  notifyNewMedicamentoCreated(): void {
    this.newMedicamentosSubject.next();
  }

  constructor(private http:HttpClient) { }

  getMedicamento():Observable<Medicamentos[]>{
    let dir= this._url + "api/medic/";
    return this.http.get<Medicamentos[]>(dir);
  }

  setMedicamento(form:Medicamentos){
    let dir = this._url + "api/medic/";
    return this.http.post(dir, form);
  }

  getMedicamentoById(id: number):Observable<Medicamentos>{
    let dir= this._url + "api/medic/"+id+"/";
    return this.http.get<Medicamentos>(dir);
  }

  getMedicamentoByExp(id:number):Observable<Medicamentos[]>{
    let dir= this._url + "api/medicbyexp/"+id+"/";
    return this.http.get<Medicamentos[]>(dir);
  }

  deleteMedicamento(id:number){
    let dir = this._url + "api/medic/"+ id;
    return this.http.delete(dir);
  }

  updateMedicamento(form:Medicamentos){
    let dir = this._url + "api/medic/"+form.id+"/";
    return this.http.patch(dir, form);
  }

}
