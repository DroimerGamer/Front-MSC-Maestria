import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { EChartsOption } from 'echarts';
import { Observable, of } from 'rxjs';
import { PrediccionService } from '../prediccion.service';
import { CommonModule } from '@angular/common';
import { NgxEchartsModule } from 'ngx-echarts';

@Component({
  selector: 'app-grafico-arbol',
  standalone: true,
  imports: [CommonModule, NgxEchartsModule],
  templateUrl: './grafico-arbol.component.html',
  styleUrl: './grafico-arbol.component.scss'
})
export class GraficoArbolComponent {
  arbolJson: any;
  options: Observable<EChartsOption>;
  datos: any;

  constructor(private http: HttpClient, private prediccionservice: PrediccionService) {}

  ngOnInit(): void {
    this.datos = this.prediccionservice.getArbolData();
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
          expandAndCollapse: true, // Permite expandir y colapsar nodos
          initialTreeDepth: 2, // Profundidad inicial del árbol
          animationDurationUpdate: 750 // Duración de la animación al expandir o colapsar nodos
        }
      ]
    };

    return of(options); // Retorna las opciones del gráfico como un Observable
  }
}
