import { Component } from '@angular/core';
import * as data from '../../../../shared/data/data/faq/faq';
import { CommonModule } from '@angular/common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';


@Component({
  selector: 'app-quick-que-ans',
  standalone: true,
  imports: [CommonModule, NgbModule],
  templateUrl: './quick-que-ans.component.html',
  styleUrl: './quick-que-ans.component.scss'
})
export class QuickQueAnsComponent {
  public accordion1 = data.accordion3;
}
