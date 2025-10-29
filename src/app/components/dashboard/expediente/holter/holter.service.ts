import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { Holter } from 'src/app/shared/model/holter';
import { Numholter } from 'src/app/shared/model/numholter';

@Injectable({
  providedIn: 'root'
})
export class HolterService {
  public _holter: Observable<Holter[]>;
  private _url:string = "http://127.0.0.1:8000/";
  holter: Holter[] = [];

  private newHolterSubject = new Subject<void>();
  newHolter$ = this.newHolterSubject.asObservable();

  notifyNewHolterCreated(): void {
    this.newHolterSubject.next();
  }

  constructor(private http:HttpClient) { }

  getHolter():Observable<Holter[]>{
    let dir= this._url + "api/holter/";
    return this.http.get<Holter[]>(dir);
  }
  getNumHolter():Observable<Numholter>{
    let dir= this._url + "/api/tholter/count/";
    return this.http.get<Numholter>(dir);
  }

  setHolter(form:Holter){
    let dir = this._url + "api/holter/";
    return this.http.post(dir, form);
  }

  getHolterById(id: number):Observable<Holter>{
    let dir= this._url + "api/holter/"+id+"/";
    return this.http.get<Holter>(dir);
  }

  getHolterByExp(id:number):Observable<Holter[]>{
    let dir= this._url + "api/holterbyexp/"+id+"/";
    return this.http.get<Holter[]>(dir);
  }

  deleteHolter(id:number){
    let dir = this._url + "api/holter/"+ id;
    return this.http.delete(dir);
  }

  updateHolter(form:Holter){
    let dir = this._url + "api/holter/"+form.id+"/";
    return this.http.patch(dir, form);
  }


}
