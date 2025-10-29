import { Component, OnInit, inject } from '@angular/core';
import * as data from '../../../../shared/data/data/tables/bootstrap-table';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { FormPrediccionComponent } from './form-prediccion/form-prediccion.component';
import { ResultadoComponent } from './resultado/resultado.component';
import { ResultComponent } from './result/result.component';
import { Result2Component } from './result2/result2.component';
import { LinechartComponent } from './linechart/linechart.component';
import { FcGraficComponent } from './fc-grafic/fc-grafic.component';
import { CommonModule } from '@angular/common';
import { PrediccionService } from './prediccion.service';
import { GraficoResultadoComponent } from './grafico-resultado/grafico-resultado.component';
import { Predictions } from 'src/app/shared/model/prediction';
import { Subscription } from 'rxjs';
import { DetallePrediccionComponent } from './detalle-prediccion/detalle-prediccion.component';
import { ExpedienteService } from '../expediente.service';

@Component({
  selector: 'app-predicciones',
  standalone: true,
  imports: [ResultadoComponent, ResultComponent, Result2Component, LinechartComponent, FcGraficComponent, CommonModule, GraficoResultadoComponent],
  templateUrl: './predicciones.component.html',
  styleUrl: './predicciones.component.scss'
})

export class PrediccionesComponent implements OnInit{
  prediccionservice = inject(PrediccionService);
  predic = this.prediccionservice.getActive();
  constructor(private modal: NgbModal, private exp: ExpedienteService) { }
  private newPred: Subscription;
  predicciones: Predictions[] = [];

  ngOnInit(): void {
    this.newPred = this.prediccionservice.newPred$.subscribe(()=>{
      this.loadPred();
    });
    this.loadPred();
  }

  private loadPred(): void {
    // Lógica para cargar los electrocardiogramas (puedes obtenerlos de un servicio)
    this.predicciones = []; // Limpia los electrocardiogramas para cargarlos nuevamente
    // Llama a un servicio para obtener los electrocardiogramas y asigna this.electrocardiogramas
    this.prediccionservice.getPrediccionByUser(this.exp.idexpediente).subscribe(res => {
      this.predicciones = res;
    }, err => {
      console.error(err);
    });
   
  }

  public basicTableWithBorderBottomColor = data.basicTableWithBorderBottomColor;

  public eliminar(id:number){
   let conf = confirm("¿Deseas eliminar la predicción?")
   if(conf == true){
    this.prediccionservice.deletePrediccion(id).subscribe(res => {
      this.loadPred();
      alert("Elemento eliminado");
    }, err => {
      console.error(err);
    });
   }
  }

  public simpleModal() {
    this.modal.open(FormPrediccionComponent, {size:'lg'});
  }
  
  public detallePred(id: number){
    const modalRef: NgbModalRef = this.modal.open(DetallePrediccionComponent, {size:'lg'} );
    modalRef.componentInstance.data = {id: id};
  }

}
