import { Component, OnInit, inject } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { FormSintomasComponent } from './form-sintomas/form-sintomas.component';
import { Sintomas } from 'src/app/shared/model/sintomas';
import { SintomasService } from './sintomas.service';
import { Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';
import { number } from 'echarts';
import { DetalleComponent } from './detalle/detalle.component';
import { ExpedienteService } from '../expediente.service';

@Component({
  selector: 'app-sintomas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sintomas.component.html',
  styleUrl: './sintomas.component.scss'
})
export class SintomasComponent implements OnInit{

   private _servicesintomas = inject(SintomasService);
   sintomas: Sintomas[] = [];
   private newSintomasSubscription: Subscription;
   
   constructor(private modal: NgbModal, private servicesintomas: SintomasService, private exp: ExpedienteService){}

   ngOnInit(): void {
      this.newSintomasSubscription = this.servicesintomas.newECG$.subscribe(()=>{
      this.loadECGs();
    });
    this.loadECGs();
   }

   modalSintomas(){
      this.modal.open(FormSintomasComponent, {size:'lg'});
   }

   edit(id:number){
    const modalRef: NgbModalRef = this.modal.open(FormSintomasComponent, {size:'lg'} );
    modalRef.componentInstance.data = {id: id};
   }

   delete (id:number){
      let del =  confirm("¿Deseas eliminar el registro?")
        if(del == true){
           this._servicesintomas.deleteSintomas(id).subscribe(
            res => {
              this.loadECGs();
              alert("Registro eliminado");
            }, err => {
              console.log(err);
            }
           );
        }
   }
   getDetalleModal(id:number){
    const modalRef: NgbModalRef = this.modal.open(DetalleComponent, {size:'lg'} );
    modalRef.componentInstance.data = {id: id};
   }

   private loadECGs(): void {
      // Lógica para cargar los electrocardiogramas (puedes obtenerlos de un servicio)
      this.sintomas = []; // Limpia los electrocardiogramas para cargarlos nuevamente
      // Llama a un servicio para obtener los electrocardiogramas y asigna this.electrocardiogramas
      this._servicesintomas.getSintomasByExp(this.exp.idexpediente).subscribe(
        resp => {
          this.sintomas = resp;
        }, err => {
          console.log(err);
        }
      );
    }
}
