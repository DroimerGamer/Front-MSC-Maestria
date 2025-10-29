import { Component, OnInit } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { FormHolterComponent } from './form-holter/form-holter.component';
import { Subscription } from 'rxjs';
import { HolterService } from './holter.service';
import { Holter } from 'src/app/shared/model/holter';
import { ExpedienteService } from '../expediente.service';
import { CommonModule } from '@angular/common';
import { DetalleComponent } from './detalle/detalle.component';

@Component({
  selector: 'app-holter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './holter.component.html',
  styleUrl: './holter.component.scss'
})
export class HolterComponent implements OnInit{
  private newHolterSubscription: Subscription;
  holter: Holter[] = [];
  constructor(private modal: NgbModal, private holterservice: HolterService, private exp: ExpedienteService){}

  close(){
    this.modal.dismissAll();
  }

  modalHolter(){
    this.modal.open(FormHolterComponent, {size:'lg'});
  }
  ngOnInit(): void {
    this.newHolterSubscription = this.holterservice.newHolter$.subscribe(()=>{
        this.loadHolters();
    });
    this.loadHolters();
  }

  public editar(id:number){
    const modalRef: NgbModalRef = this.modal.open(FormHolterComponent, {size:'lg'} );
    modalRef.componentInstance.data = {id: id};
  }

  public eliminar(id:number){
    let res = confirm("¿Deseas eliminar los datos del holter?");
    if (res == true){
      this.holterservice.deleteHolter(id).subscribe(resp=>{
       this.holterservice.notifyNewHolterCreated();
      }, error=> {
        console.log(error);
      });
    }
    
  }

  public getDetalleModal(id:number){
    const modalRef: NgbModalRef = this.modal.open(DetalleComponent, {size:'lg'} );
    modalRef.componentInstance.data = {id: id};
  }

  public ver(id:number){
    alert(id);
  }

  private loadHolters(): void {
    // Lógica para cargar los electrocardiogramas (puedes obtenerlos de un servicio)
    this.holter = []; // Limpia los electrocardiogramas para cargarlos nuevamente
    // Llama a un servicio para obtener los electrocardiogramas y asigna this.electrocardiogramas
    this.holterservice.getHolterByExp(this.exp.idexpediente).subscribe(resp => {
      this.holter = resp;
    }, err => {
      console.log(err);
    });
  }
}
