import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { NgxEchartsDirective, provideEcharts } from 'ngx-echarts';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ResultComponent } from '../result/result.component';
import { LinechartComponent } from '../linechart/linechart.component'
import { FcGraficComponent } from '../fc-grafic/fc-grafic.component';
import { PrediccionService } from '../prediccion.service';
import { GraficoResultadoComponent } from '../grafico-resultado/grafico-resultado.component';
import { Prediccion } from 'src/app/shared/model/prediccion';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-resultado',
  standalone: true,
  imports:[CommonModule, NgxEchartsDirective, ResultComponent, LinechartComponent, FcGraficComponent, GraficoResultadoComponent],
  templateUrl: './resultado.component.html',
  providers: [
    provideEcharts(),
  ]
})

export class ResultadoComponent implements OnInit{
  constructor(private modal: NgbModal, private prediccionService: PrediccionService){}
  prediccionservice = inject(PrediccionService);
  //res$: Observable<any>;
  //resData:any[] = [];
  objetoJson: any;

  close(){
    this.modal.dismissAll();
  }
  imprimir(){
    const div = document.getElementById('imprimir');
    if (div) {
      window.print();
    } else {
      console.error('No se encontró el div para imprimir.');
    }
  }
  ngOnInit(): void {

    this.objetoJson = this.prediccionService.getPrediccionJson();
  }
 

}