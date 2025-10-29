import { Component, Input } from '@angular/core';
import { commanData } from 'src/app/shared/data/data/widgets/general';
import { SvgIconComponent } from 'angular-svg-icon';


@Component({
  selector: 'app-comman-top-data',
  standalone: true,
  imports: [SvgIconComponent],
  templateUrl: './comman-top-data.component.html',
  styleUrl: './comman-top-data.component.scss'
})
export class CommanTopDataComponent {
  @Input() item: commanData;
  ngOnInit(){
  }
}
