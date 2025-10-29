import { Component, Input, OnInit } from '@angular/core';
import { NinosNinas } from 'src/app/shared/model/ninos-ninas';
import { PacientesService } from '../../pacientes/pacientes.service';
import { NgxEchartsModule } from 'ngx-echarts';

@Component({
  selector: 'app-grafico-pastel',
  standalone: true,
  imports: [NgxEchartsModule],
  templateUrl: './grafico-pastel.component.html',
  styleUrl: './grafico-pastel.component.scss'
})
export class GraficoPastelComponent implements OnInit{
  chartOption: any;

  constructor(private pacientesService: PacientesService) {}

  ngOnInit(): void {
    this.pacientesService.getNinosNinasGrafico().subscribe(
      res => {
          this.initializeChart(res);
      }, err => {
        console.log(err);
      }
    );
  }

  initializeChart(data: any): void {
    const numNinos = data.ninos;
    const numNinas = data.ninas;

    this.chartOption = {
      title: {
        text: 'Comparativa de Número de Niños y Niñas',
        left: 'center'
      },
      tooltip: {
        trigger: 'item'
      },
      legend: {
        orient: 'vertical',
        left: 'left'
      },
      series: [
        {
          name: 'Pacientes',
          type: 'pie',
          radius: '50%',
          data: [
            { value: numNinos, name: 'Niños' },
            { value: numNinas, name: 'Niñas' }
          ],
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 0, 0, 0.5)'
            }
          }
        }
      ]
    };
  }
}
