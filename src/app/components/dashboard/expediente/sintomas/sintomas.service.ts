import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { Sintomas } from 'src/app/shared/model/sintomas';

@Injectable({
  providedIn: 'root'
})
export class SintomasService {
  private _url:string = "http://127.0.0.1:8000/";
  sintomas: Sintomas[] = [];
  private newSintomasSubject = new Subject<void>();
  newECG$ = this.newSintomasSubject.asObservable();

  constructor(private http:HttpClient) { }

  notifyNewSintomasCreated(): void {
    this.newSintomasSubject.next();
  }

  getSintomasByExp(id:number):Observable<Sintomas[]>{
     let dir = this._url + "/api/sintomas/exp/"+id;
     return this.http.get<Sintomas[]>(dir);
  }
  
  getSintomas():Observable<Sintomas[]>{
    let dir= this._url + "api/sintomas/";
    return this.http.get<Sintomas[]>(dir);
  }

  getSintomasById(id: number):Observable<Sintomas>{
    let dir= this._url + "api/sintomas/"+id+"/";
    return this.http.get<Sintomas>(dir);
  }

  deleteSintomas(id:number){
    let dir = this._url + "api/sintomas/"+ id;
    return this.http.delete(dir);
  }

  updateSintomas(form:Sintomas){
    let dir = this._url + "api/sintomas/"+form.id+"/"
    return this.http.patch(dir, form);
  }

  setSintomas(form:Sintomas){
    let dir = this._url + "api/sintomas/";
    return this.http.post(dir, form);
  }

  

}
