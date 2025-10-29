import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import type { EChartsOption } from 'echarts';
import { NgxEchartsModule } from 'ngx-echarts';
import { CommonModule } from '@angular/common';
import { PrediccionService } from '../prediccion.service';

@Component({
  selector: 'app-result',
  standalone: true,
  imports: [CommonModule, NgxEchartsModule],
  templateUrl: './result.component.html',
  styleUrls: ['./result.component.scss']
})
export class ResultComponent implements OnInit {
  arbolJson: any;
  options: Observable<EChartsOption>;
  datos: any;

  constructor(private http: HttpClient, private prediccionservice: PrediccionService) {}

  ngOnInit(): void {
    this.arbolJson = this.prediccionservice.getArbolJson();
   // this.datos = JSON.parse(this.arbolJson.slice(1, -1)); // Colapsar todos los nodos por defecto
   this.datos = this.prediccionservice.graficoJson;
    this.options = this.getTreeChartData();
  }

  getTreeChartData(): Observable<EChartsOption> {
    // Simulación de datos para el gráfico de árbol
    const options: EChartsOption = {
      tooltip: {
        trigger: 'item',
        triggerOn: 'mousemove'
      },
      series: [
        {
          type: 'tree',
          data: [this.datos],
          top: '1%',
          left: '7%',
          bottom: '1%',
          right: '20%',
          symbolSize: 7,
          label: {
            position: 'left',
            verticalAlign: 'middle',
            align: 'right',
            fontSize: 9,
          },
          expandAndCollapse: true, // Permitir expandir y colapsar nodos
          initialTreeDepth: 1, // Profundidad inicial del árbol
          animationDurationUpdate: 750 
        }
      ]
    };

    return of(options); // Retorna las opciones del gráfico como un Observable
  }
}
