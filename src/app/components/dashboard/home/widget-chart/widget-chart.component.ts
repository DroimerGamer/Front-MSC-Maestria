import { Component, Input } from '@angular/core';
import * as data from '../../../../shared/data/charts/widgets';
import { NgApexchartsModule } from 'ng-apexcharts';


@Component({
  selector: 'app-widget-chart',
  standalone: true,
  imports: [NgApexchartsModule],
  templateUrl: './widget-chart.component.html',
  styleUrl: './widget-chart.component.scss'
})
export class WidgetChartComponent {
  @Input() item: data.ChartOptions | any;
}
