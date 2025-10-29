import { Component, Input, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ProcedimientosService } from '../procedimientos.service';
import { Procedimientos } from 'src/app/shared/model/procedimientos';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-detalle',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detalle.component.html',
  styleUrl: './detalle.component.scss'
})
export class DetalleComponent implements OnInit{
  @Input() data: any;
  public procedimiento:Procedimientos;

  constructor(private modal:NgbModal, private serviceproc:ProcedimientosService){}

  ngOnInit(): void {
    this.serviceproc.getProcedById(this.data.id).subscribe(resp=>{
      this.procedimiento = resp;
    }, error=>{
      console.log("error", error)
    });
  }

  close(){
    this.modal.dismissAll();
  }

  getTipoArritmia(id:number):string{
    return this.serviceproc.getArritmiaDescripcion(id);
  }


}
