import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GraficoService {
  private _url:string = "http://127.0.0.1:8000/";
  constructor() { }


}
