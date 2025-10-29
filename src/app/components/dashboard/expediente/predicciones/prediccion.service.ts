import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, Subject } from 'rxjs';
import { JsonPipe } from '@angular/common';
import { Predictions } from 'src/app/shared/model/prediction';
import { ExpedienteService } from '../expediente.service';
import { Datapred } from 'src/app/shared/model/datapred';
import { NumPred } from 'src/app/shared/model/num-pred';


@Injectable({
  providedIn: 'root'
})
export class PrediccionService {

  private apiUrl = 'http://127.0.0.1:8000/';

  constructor(private http: HttpClient) { }
  predic = false;
  private _fc: number;
  private _qtc: number;
  private _edad: number;
  private _arboldata:any;
  private _predicciones: Predictions[] = [];
  public restJson:Observable<any>;
  public arbolJson: Observable<any>;
  private _prediccion: Predictions;
  private _graficoJson: any;

  public get graficoJson(): any {
    return this._graficoJson;
  }
  public set graficoJson(value: any) {
    this._graficoJson = value;
  }
  
  
  private newPredSubject = new Subject<void>();
  newPred$ = this.newPredSubject.asObservable();

  notifyNewPredreated(): void {
    this.newPredSubject.next();
  }

  message: string[] = [];

    
  public get prediccion(): Predictions {
    return this._prediccion;
  }
  
  public set prediccion(value: Predictions) {
    this._prediccion = value;
  }

  public get edad(): number {
    return this._edad;
  }
  public set edad(value: number) {
    this._edad = value;
  }

  public get qtc(): number {
    return this._qtc;
  }

  public set qtc(value: number) {
    this._qtc = value;
  }

  public get fc(): number {
    return this._fc;
  }

  public set fc(value: number) {
    this._fc = value;
  }
  
  public get predicciones(){
    return this._predicciones;
  }
  

  add(message: string) {
    this.message.push(message);
  }

  public GuardarPrediccion(datos:Predictions){
   let url = this.apiUrl + 'api/predicciones/';
   return this.http.post(url, datos);
  }
  
  public getPrediccion(id: number):Observable<Predictions>{
    let url = this.apiUrl + 'api/predicciones/'+id+'/';
    return this.http.get<Predictions>(url);
  }
  
  public getPrediccionByUser(id:number):Observable<Predictions[]>{
    let url = this.apiUrl + 'api/pred/'+id;
    return this.http.get<Predictions[]>(url);
  }

  public deletePrediccion(id:number){
    let url = this.apiUrl + 'api/predicciones/'+id+'/';
    return this.http.delete(url);
  }

  public getNumPred():Observable<NumPred>{
    let url = this.apiUrl + 'api/pred/count/';
    return this.http.get<NumPred>(url);
  }
  

  public getPrediccionEcgJson(data:any):Observable<any>{
    let url = this.apiUrl + 'api/prediccion';
    return this.http.post<any>(url, data);
  }
  public getPrediccionEcgJson2(data:any):Observable<any>{
    let url = this.apiUrl + 'api/predic';
    return this.http.post<any>(url, data);
  }

  public setPrediccionEcgJson(predic:any){
    this.restJson = predic;
  }

  public setArbolData(data:any){
    this._arboldata = data;
  }

  public getArbolData(){
    return this._arboldata;
  }

  public setArbolJson(arbol:Observable<any>){
    this.arbolJson = arbol;
  }

  public getArbolJson(): Observable<any>{
    return this.arbolJson;
  }

  public getPrediccionJson(){
    return this.restJson;
  }

  public setPrediccionJson(restjson:any){
    this.restJson = restjson;
  }

  public setActive(activo: boolean) {
    this.predic = false;
  }

  public getActive() {
    return this.predic;
  }
}
