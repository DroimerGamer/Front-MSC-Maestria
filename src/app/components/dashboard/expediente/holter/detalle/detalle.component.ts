import { Component, Input, OnInit } from '@angular/core';
import { Holter } from 'src/app/shared/model/holter';
import { HolterService } from '../holter.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-detalle',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detalle.component.html',
  styleUrl: './detalle.component.scss'
})
export class DetalleComponent implements OnInit{
  public holter:Holter;

  constructor (private servholter : HolterService, private modal: NgbModal){}
  
  @Input() data: any;


  close(){
    this.modal.dismissAll();
  }
  imprimir(){

  }
 
  ngOnInit(): void {
    this.servholter.getHolterById(this.data.id).subscribe(res => {
      this.holter = res; 
      console.log(res);
    }, error => {
      console.log(error);
    });
  }

}
