import { Component, Input, OnInit } from '@angular/core';
import { Sintomas } from 'src/app/shared/model/sintomas';
import { SintomasService } from '../sintomas.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-detalle',
  standalone: true,
  imports: [],
  templateUrl: './detalle.component.html',
  styleUrl: './detalle.component.scss'
})
export class DetalleComponent implements OnInit{
  @Input() data: any;
  private _sintomas:Sintomas;
  
  constructor(private servicesintomas: SintomasService, private modal: NgbModal){}
  ngOnInit(): void {
    this.servicesintomas.getSintomasById(this.data.id).subscribe(
      res => {
        this.sintomas = res;
      }, err => {
        console.log("error",err);
      }
    );
  }

  get sintomas(){
    return this._sintomas;
  }

  set sintomas(sintomas:Sintomas){
    this._sintomas = sintomas;
  }

  close(){
    this.modal.dismissAll();
  }
  
}
