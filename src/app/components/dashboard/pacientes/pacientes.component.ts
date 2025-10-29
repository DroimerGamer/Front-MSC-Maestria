import { Component } from '@angular/core';
import { TablePacientesComponent } from './table-pacientes/table-pacientes.component';
import { TabPacientesComponent } from './tab-pacientes/tab-pacientes.component';

@Component({
  selector: 'app-pacientes',
  standalone: true,
  imports: [TablePacientesComponent, TabPacientesComponent],
  templateUrl: './pacientes.component.html',
  styleUrl: './pacientes.component.scss'
})
export class PacientesComponent {
}
