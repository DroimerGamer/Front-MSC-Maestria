import { Component } from '@angular/core';
import { ResultComponent } from '../predicciones/result/result.component';
import { LinechartComponent } from '../predicciones/linechart/linechart.component';
import { FcGraficComponent } from '../predicciones/fc-grafic/fc-grafic.component';

@Component({
  selector: 'app-resultado',
  standalone: true,
  imports: [ResultComponent, LinechartComponent, FcGraficComponent],
  templateUrl: './resultado.component.html',
  styleUrl: './resultado.component.scss'
})
export class ResultadoComponent {

}
