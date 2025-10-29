import { Component, OnInit } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { FormMedicamentoComponent } from './form-medicamento/form-medicamento.component';
import { Medicamentos } from 'src/app/shared/model/medicamentos';
import { MedicamentosService } from './medicamentos.service';
import { ExpedienteService } from '../expediente.service';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { DetalleComponent } from './detalle/detalle.component';

@Component({
  selector: 'app-medicamentos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './medicamentos.component.html',
  styleUrl: './medicamentos.component.scss'
})
export class MedicamentosComponent implements OnInit{
  private newMedicSubscription: Subscription;
  medicamentos: Medicamentos[] = [];
  constructor(private modal: NgbModal, private servicemedic:MedicamentosService, private exp: ExpedienteService){}
  
  ngOnInit(): void {
    this.newMedicSubscription = this.servicemedic.newMedic$.subscribe(()=>{
      this.loadMedicamentos();
    });
    this.loadMedicamentos();
  }

  cerrar (){
    this.modal.dismissAll();
  }

  getDetalle(id:number){
    const modalRef: NgbModalRef = this.modal.open(DetalleComponent, {size:'lg'} );
    modalRef.componentInstance.data = {id: id};
  }

  eliminar(id:number){
    if(confirm("¿Deseas eliminar el medicamento de forma permanente?")){
      this.servicemedic.deleteMedicamento(id).subscribe(
        resp=> {
          this.servicemedic.notifyNewMedicamentoCreated();
          alert("Eliminado");
        }, error=>{
          console.log("error",error);
        }
      );
    }
  }

  editar(id:number){
    const modalRef: NgbModalRef = this.modal.open(FormMedicamentoComponent, {size:'lg'} );
    modalRef.componentInstance.data = {id: id};
  }

  medicamentosModal(){
    this.modal.open(FormMedicamentoComponent, {size:'lg'});
  }

  private loadMedicamentos(): void {
    this.medicamentos = []; 
    this.servicemedic.getMedicamentoByExp(this.exp.idexpediente).subscribe(resp=>{
      this.medicamentos = resp;
    }, error=>{
      console.log("error", error);
    })
 
  }
}
