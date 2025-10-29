import { HttpClient } from '@angular/common/http';
import { Injectable, OnInit } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { Electrocardiograma } from 'src/app/shared/model/electrocardiograma';
import { Imgecg } from 'src/app/shared/model/imgecg';
import { NumElectro } from 'src/app/shared/model/num-electro';

@Injectable({
  providedIn: 'root'
})
export class ElectroService {
  public _electros: Observable<Electrocardiograma[]>; 
  private _url:string = "http://127.0.0.1:8000/";
  electroc: Electrocardiograma[] = [];

  private newECGSubject = new Subject<void>();
  newECG$ = this.newECGSubject.asObservable();

  notifyNewECGCreated(): void {
    this.newECGSubject.next();
  }

  constructor(private http:HttpClient) { }
   
  getElectro():Observable<Electrocardiograma[]>{
    let dir= this._url + "api/electro/";
    return this.http.get<Electrocardiograma[]>(dir);
  }

  getNumElectro():Observable<NumElectro>{
    let dir = this._url + '/api/electrocardiograma/count/';
    return this.http.get<NumElectro>(dir);
  }

  getElectroById(id: number):Observable<Electrocardiograma>{
    let dir= this._url + "api/electro/"+id+"/";
    return this.http.get<Electrocardiograma>(dir);
  }
  
  getElectroByExp(id:number):Observable<Electrocardiograma[]>{
    let dir= this._url + "/api/electrocardiograma/"+id+"/";
    return this.http.get<Electrocardiograma[]>(dir);
  }

  
  deleteElectro(id:number){
    let dir = this._url + "api/electro/"+ id;
    return this.http.delete(dir);
  }

  updateElectro(form:FormData){
    console.log(form.get('id'));
    let dir = this._url + "api/electro/"+form.get('id')+'/';
    return this.http.patch(dir, form);
  }

  updateElectrocardiograma(id: number, data: any, files: File[]): Observable<any> {
    const formData = new FormData();
    for (const key in data) {
        if (data.hasOwnProperty(key)) {
            formData.append(key, data[key]);
        }
    }
    files.forEach(file => {
        formData.append('imagenes', file);
    });
    let dir = this._url + "api/electro/"+id+'/';
    return this.http.patch(dir, formData);
}

  setElectro(form:any){
    let dir = this._url + "api/electro/";
    return this.http.post(dir, form);
  }

  getImgbyId(id:number):Observable<Imgecg[]>{
    let dir = this._url + "api/imgbyid/"+ id;
    return this.http.get<Imgecg[]>(dir);
  }
  


}
