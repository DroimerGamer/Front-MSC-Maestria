import { Component, OnInit, OnDestroy } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { FormProcedimientosComponent } from './form-procedimientos/form-procedimientos.component';
import { Procedimientos } from 'src/app/shared/model/procedimientos';
import { ProcedimientosService } from './procedimientos.service';
import { ExpedienteService } from '../expediente.service';
import { Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';
import { DetalleComponent } from './detalle/detalle.component';

@Component({
  selector: 'app-procedimientos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './procedimientos.component.html',
  styleUrls: ['./procedimientos.component.scss']  // Corrección aquí
})
export class ProcedimientosComponent implements OnInit, OnDestroy {
  public procedimientos: Procedimientos[] = [];
  private newProcedSubscription: Subscription;

  constructor(private modal: NgbModal, private procservices: ProcedimientosService, private exp: ExpedienteService) {}

  ngOnInit(): void {
    this.newProcedSubscription = this.procservices.newProc$.subscribe(() => {
      this.loadProcedimientos();
    });
    this.loadProcedimientos();
  }

  ngOnDestroy(): void {
    // Limpia la suscripción para evitar fugas de memoria
    if (this.newProcedSubscription) {
      this.newProcedSubscription.unsubscribe();
    }
  }

  public agregar() {
    const modalRef = this.modal.open(FormProcedimientosComponent, { size: 'lg' });
    modalRef.result.then((result) => {
      if (result === 'success') {
        this.loadProcedimientos();
      }
    }, (reason) => {
      console.log('Modal dismissed: ', reason);
    });
  }

  public eliminar(id: number) {
    let conf = confirm("¿Deseas eliminar los datos de forma permanente?");
    if(conf == true){
      this.procservices.delete(id).subscribe(resp => {
        this.loadProcedimientos();
        alert("¡Eliminado!");
      }, error => {
        console.log( 'error', error);
      });
    }
  }

  public editar(id:number){
    const modalRef: NgbModalRef = this.modal.open(FormProcedimientosComponent, {size:'lg'} );
    modalRef.componentInstance.data = {id: id};
  }

  public ver(id:number){
    const modalRef: NgbModalRef = this.modal.open(DetalleComponent, {size:'lg'} );
    modalRef.componentInstance.data = {id: id};
  }

 

  getTipoArrimia(id: number): string {
    return this.procservices.getArritmiaDescripcion(id);
  }

  private loadProcedimientos(): void {
    this.procedimientos = [];
    this.procservices.getProcedimientosByExp(this.exp.idexpediente).subscribe(resp => {
      this.procedimientos = resp;
    }, error => {
      console.log(error);
    });
  }
}
