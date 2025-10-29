import { Component } from '@angular/core';
import { PrediccionService } from '../prediccion.service';
import * as echarts from 'echarts';

@Component({
  selector: 'app-grafico-dispersion',
  standalone: true,
  imports: [],
  templateUrl: './grafico-dispersion.component.html',
  styleUrl: './grafico-dispersion.component.scss'
})
export class GraficoDispersionComponent {
  constructor(private serviceprediccion:PrediccionService) {}

  ngOnInit(): void {
    const chartDom = document.getElementById('chart') as HTMLDivElement;
    const myChart = echarts.init(chartDom);
    const rang: number[][] = [
      [103, 140],
      [98, 135],
      [92, 128],
      [86, 123],
      [81, 117],
      [74, 111],
      [67, 103],
      [62, 96],
      [58, 92]
    ];
    if (chartDom instanceof HTMLDivElement) {
      const myChart = echarts.init(chartDom);

      const option = {
        toolbox: {
          feature: {
            dataZoom: {
              yAxisIndex: true, // Solo habilita el zoom horizontalmente
              show: true,
              title: {
                zoom: 'Zoom',
                back: 'Zoom Out' // Texto personalizado para el botón de zoom out
              },
              
            },
            brush: {
              type: ['rect', 'polygon', 'clear']
            }
          }
        },
        title: {
          text: 'Distribución de FC y QTc',
          subtext: 'Data from: Hospital Infantil de México 2024'
        },
        
        grid: {
          left: '3%',
          right: '7%',
          bottom: '7%',
          containLabel: true
        },
        tooltip: {
          showDelay: 0,
          formatter: function(params: any) {
            if (params.value.length > 1) {
              return params.seriesName + ' :<br/>' + params.value[0] + 'Fc ' + params.value[1] + 'QTc ';
            } else {
              return params.seriesName + ' :<br/>' + params.name + ' : ' + params.value + 'QTc ';
            }
          },
          axisPointer: {
            show: true,
            type: 'cross',
            lineStyle: {
              type: 'dashed',
              width: 1
            }
          }
        },
        brush: {},
        legend: {
          data: ['Datos'],
          left: 'center',
          bottom: 10
        },
        xAxis: [
          {
            type: 'value',
            scale: true,
            axisLabel: {
              formatter: '{value} FC'
            },
            splitLine: {
              show: false
            }
          }
        ],
        yAxis: [
          {
            type: 'value',
            scale: true,
            axisLabel: {
              formatter: '{value} QTc'
            },
            splitLine: {
              show: false
            }
          }
        ],
        series: [
          {
            name: 'Datos',
            type: 'scatter',
            emphasis: {
              focus: 'series'
            },
            data: [[this.serviceprediccion.prediccion.fc, this.serviceprediccion.prediccion.qtc]],
            markArea: {
              silent: true,
              itemStyle: {
                color: 'transparent',
                borderWidth: 1,
                borderType: 'dashed'
              },
              data: [
                [
                  {
                    name: '',
                    xAxis: 'min',
                    yAxis: 'min'
                  },
                  {
                    xAxis: 'max',
                    yAxis: 'max'
                  }
                ]
              ]
            },
            markPoint: {
              data: [{ type: 'max', name: 'Max' }, { type: 'min', name: 'Min' }]
            },
            markLine: {
              lineStyle: {
                type: 'dashed'
              },
              data: [{ yAxis: 480, label: { formatter: 'Max Limit', position: 'end' } }, { yAxis: 330, label: { formatter: 'Min Limit', position: 'end' } }, { xAxis: rang[this.serviceprediccion.prediccion.edad][0], label: { formatter: 'Min Limit', position: 'end' } }, { xAxis: rang[this.serviceprediccion.prediccion.edad][1], label: { formatter: 'Max Limit', position: 'end' } }]
            }
          }
        ]
      };

      myChart.setOption(option as any);
    }
  }
}
