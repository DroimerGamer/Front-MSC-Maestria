import { Component } from '@angular/core';
import { QuickQueAnsComponent } from './quick-que-ans/quick-que-ans.component';

@Component({
  selector: 'app-ayuda',
  standalone: true,
  imports: [QuickQueAnsComponent],
  templateUrl: './ayuda.component.html',
  styleUrl: './ayuda.component.scss'
})
export class AyudaComponent {

}
