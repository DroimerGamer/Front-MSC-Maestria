import { Component } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { FormElectroComponent } from './form-electro/form-electro.component';
import { ElectroService } from './electro.service';
import { OnInit, inject } from '@angular/core';
import { Electrocardiograma } from 'src/app/shared/model/electrocardiograma';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs/internal/Observable';
import { Subject, Subscription } from 'rxjs';
import { DetalleComponent } from './detalle/detalle.component';
import { ExpedienteService } from '../expediente.service';
import { ImgelectroComponent } from './imgelectro/imgelectro.component';

@Component({
  selector: 'app-electro',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './electro.component.html',
  styleUrl: './electro.component.scss'
})
export class ElectroComponent implements OnInit{
 
  private _serviceelectro = inject(ElectroService);
  electroc: Electrocardiograma[] = [];
  private newECGSubscription: Subscription;
  
  constructor(private modal: NgbModal, private ecgservice: ElectroService, private exp: ExpedienteService){
  }
  
  getElectrocardiogramas():void{
    this._serviceelectro.getElectro().subscribe(
      electro => this.electroc = electro, err => {
        console.log(err);
      }
    )
  }

  modalelectro(){
    this.modal.open(FormElectroComponent, {size:'lg'});
  }

  getImgs(id:number){
   const modalRef: NgbModalRef = this.modal.open(ImgelectroComponent, {size:'lg'} );
    modalRef.componentInstance.data = {id: id};
  }

  editar(id:number){
    const modalRef: NgbModalRef = this.modal.open(FormElectroComponent, {size:'lg'} );
    modalRef.componentInstance.data = {id: id};
  }

  get Electros(){
    return this._serviceelectro._electros;
  }
  
  public delete(id: number){
    let res = confirm("¿Desea el iliminar el registro?")
    if(res == true){
        this._serviceelectro.deleteElectro(id).subscribe(res => {
         this._serviceelectro.notifyNewECGCreated();
         alert("Registro eliminado");
        }, err=> {
          console.log(err);
        })
    } else if(res == false){
        return false;
    }
  }

  ngOnInit(): void {
    this.newECGSubscription = this.ecgservice.newECG$.subscribe(()=>{
      this.loadECGs();
    });

    this.loadECGs();

  }

  public getDetalleModal(id: number){
    const modalRef: NgbModalRef = this.modal.open(DetalleComponent, {size:'lg'} );
    modalRef.componentInstance.data = {id: id};
  }
  
  private loadECGs(): void {
    // Lógica para cargar los electrocardiogramas (puedes obtenerlos de un servicio)
    this.electroc = []; // Limpia los electrocardiogramas para cargarlos nuevamente
    // Llama a un servicio para obtener los electrocardiogramas y asigna this.electrocardiogramas
    this._serviceelectro.getElectroByExp(this.exp.idexpediente).subscribe(electro => {
      this.electroc = electro;
    }, err => {
      console.log(err);
    });
  
  }
}
