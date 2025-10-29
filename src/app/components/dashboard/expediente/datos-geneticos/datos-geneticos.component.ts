import { Component, Input, OnInit, inject } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { Router } from '@angular/router';
import { Observable, Subscription } from 'rxjs';
import { FormDgeneticosComponent } from './form-dgeneticos/form-dgeneticos.component';
import { Datosgeneticos } from 'src/app/shared/model/datosgeneticos';
import { DiagnosticoService } from './diagnostico.service';
import { Diagnostico } from 'src/app/shared/model/diagnostico';
import { CommonModule } from '@angular/common';
import { DetalleComponent } from './detalle/detalle.component';
import { ExpedienteService } from '../expediente.service';

@Component({
  selector: 'app-datos-geneticos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './datos-geneticos.component.html',
  styleUrl: './datos-geneticos.component.scss'
})
export class DatosGeneticosComponent implements OnInit{
  private _servicediagnostico = inject(DiagnosticoService);
  diagnosticoc: Diagnostico[] = [];
  private newDiagSubscription: Subscription;
 

  constructor(private modal:NgbModal, private exp: ExpedienteService, private datosgeneticos: DiagnosticoService, router: Router ){}

  modaldgeneticos(){
    this.modal.open(FormDgeneticosComponent, {size:'lg'})
  }
  
  ngOnInit(): void {
    this.newDiagSubscription = this._servicediagnostico.newDiag$.subscribe(()=>{
      this.loadDiags();
    });
    this.loadDiags();
  }

  getDetalleModal(id:number){
    const modalRef: NgbModalRef = this.modal.open(DetalleComponent, {size:'lg'} );
    modalRef.componentInstance.data = {id: id};
  }

  edit(id:number){
    const modalRef: NgbModalRef = this.modal.open(FormDgeneticosComponent, {size:'lg'} );
    modalRef.componentInstance.data = {id: id};
  }  

  delete(id:number){
     let conf = confirm("¿Deseas eliminar el registro?")
     if(conf == true){
      this._servicediagnostico.deleteDiagnostico(id).subscribe(
        res => {
          this._servicediagnostico.notifyNewDiagreated();
          alert("Registro eliminado");
        }, err => {
          console.log(err);
        }
       );
     }else {
        return;
     }
   }
 
   getDiagnosticoDescripcion(diagnostico: number): string {
    return this._servicediagnostico.getDiagnosticoDescripcion(diagnostico);
  }


  private loadDiags(): void {
    // Lógica para cargar los diagnosticos (puedes obtenerlos de un servicio)
    this.diagnosticoc = []; // Limpia los diagnosticos para cargarlos nuevamente
    // Llama a un servicio para obtener los diagnosticos y asigna this.diagnosticoc
    this._servicediagnostico.getDiagnosticoByExp(this.exp.idexpediente).subscribe(diag => {
      this.diagnosticoc = diag;
    }, err=> {
      console.log(err);
    });
  }

}
