import { AsyncPipe, DecimalPipe} from '@angular/common';
import { Component, QueryList, ViewChildren, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { OnInit } from '@angular/core';
import { Paciente as Pacientes } from 'src/app/shared/model/paciente';

import { NgbdSortableHeaderPaciente,SortEventPaciente } from './sortablepaciente.directive';
import { FormsModule } from '@angular/forms';
import { NgbHighlight, NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap';
import { RouterLink } from '@angular/router';
import { PacientesService } from '../pacientes.service';
import { Usuario } from 'src/app/shared/model/usuario';
import { LoginService } from 'src/app/auth/login/login.service';

@Component({
  selector: 'app-table-pacientes',
  standalone: true,
	imports: [DecimalPipe, FormsModule, AsyncPipe, NgbHighlight, NgbdSortableHeaderPaciente, NgbPaginationModule, RouterLink],
	providers: [PacientesService, DecimalPipe],
  templateUrl: './table-pacientes.component.html',
  styleUrl: './table-pacientes.component.scss'
})
export class TablePacientesComponent implements OnInit{

    paciente$: Observable<Pacientes[]>;
    totals$: Observable<number>;
	private usuario:Usuario | null;
	

    private id_usuario:number;
  @ViewChildren(NgbdSortableHeaderPaciente) headers: QueryList<NgbdSortableHeaderPaciente>;

  constructor(public servicepacientes: PacientesService, private loginservice: LoginService) {
		
	}
	

   eliminar(id:any, nombre:any){
   var x:boolean =	confirm("¿Deseas eliminar el paciente con el nombre: "+nombre+"?")
   if (x == true){
		this.servicepacientes.deletePaciente(id).subscribe(
			res=>{
				this.ngOnInit();
				alert("Paciente Eliminado");
			}, err => {

			}
		);
   }
   }

  onSort({ column, direction }: SortEventPaciente) {
		// resetting other headers
		this.headers.forEach((header) => {
			if (header.sortable !== column) {
				header.direction = '';
			}
		});
		this.servicepacientes.sortColumn = column;
		this.servicepacientes.sortDirection = direction;
	}

	ngOnInit(): void {
		this.usuario = this.loginservice.UserLogin;
		this.paciente$ = this.servicepacientes.getPacientesByUser(this.usuario?.id);
		this.totals$ = this.servicepacientes.total$;
	}
}
