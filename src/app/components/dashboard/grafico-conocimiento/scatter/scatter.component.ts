import { Component, OnInit } from '@angular/core';
import * as echarts from 'echarts/core';
import { ScatterChart } from 'echarts/charts';
import { GraficoService } from '../grafico.service';
import {
  TitleComponent,
  TooltipComponent,
  GridComponent,
  LegendComponent,
  ToolboxComponent,
  MarkAreaComponent,
  MarkPointComponent,
  MarkLineComponent
} from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';

echarts.use([
  TitleComponent,
  TooltipComponent,
  GridComponent,
  LegendComponent,
  ToolboxComponent,
  MarkAreaComponent,
  MarkPointComponent,
  MarkLineComponent,
  ScatterChart,
  CanvasRenderer
]);

@Component({
  selector: 'app-scatter',
  templateUrl: './scatter.component.html',
  standalone: true,
  styleUrls: ['./scatter.component.scss']
})
export class ScatterComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {
    const chartDom = document.getElementById('scatterChart');

    if (chartDom instanceof HTMLDivElement) {
      const myChart = echarts.init(chartDom);

      const option = {
        title: {
          text: 'Distribución de Frecuencia cardiaca Vs QTc en niños y niñas con SQTL',
          subtext: 'Datos de: Hospital Infantil de México 2024'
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
              return (
                params.seriesName +
                ' :<br/>' +
                params.value[0] +
                'Fc ' +
                params.value[1] +
                'QTc '
              );
            } else {
              return (
                params.seriesName +
                ' :<br/>' +
                params.name +
                ' : ' +
                params.value +
                'QTc '
              );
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
        toolbox: {
          feature: {
            dataZoom: {},
            brush: {
              type: ['rect', 'polygon', 'clear']
            }
          }
        },
        brush: {},
        legend: {
          data: ['Niñas', 'Niños'],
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
            name: 'Niñas',
            type: 'scatter',
            emphasis: {
              focus: 'series'
            },
            data: [[85,	470],
            [114,	463],
            [97,	467],
            [90,	504],
            [66,	569],
            [66,	489],
            [58,	510],
            [50,	471],
            [60,	435],
            [80,	651],
            [62,	487],
            [90,	447],
            [60,	485],
            [75,	458],
            [85,	533],
            [82,	500],
            [52,	510],
            [80,	500],
            [60,	519],
            [80,	471],
            [63,	485],
            [70,	480],
            [60,	474],
            [80,	459],
            [60,	518],
            [88,	500],
            [40,	400]],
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
                    name: 'Rango de datos femenino',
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
                type: 'solid'
              },
              data: [{ type: 'average', name: 'AVG' }, { xAxis: 160 }]
            }
          },
          {
            name: 'Niños',
            type: 'scatter',
            emphasis: {
              focus: 'series'
            },
            data: [[75,	511],
            [62,	571],
            [70,	447],
            [90,	487],
            [60,	514],
            [90,	450],
            [91,	439],
            [110,	481],
            [75,	491],
            [100,	441],
            [80,	478],
            [70,	615],
            [64,	505],
            [60,	400],
            [60,	440],
            [70,	336],
            [54,	576],
            [80,	490],
            [110,	481],
            [92,	490],
            [90,	485],
            [92,	490],
            [58,	481],
            [80,	561],
            [80,	491],
            [90,	476],
            [48,	491],
            [57,	452],
            [50,	456]],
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
                    name: 'Rango de datos masculinos',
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
                type: 'solid'
              },
              data: [{ type: 'average', name: 'AVG' }, { xAxis: 170 }]
            }
          }
        ]
      };

      myChart.setOption(option as any); // Utilizamos 'as any' para evitar errores de tipo
    }
  }
}
