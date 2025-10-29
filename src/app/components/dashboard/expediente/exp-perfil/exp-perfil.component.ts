import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ExpedienteService } from '../expediente.service';
import { PacientesService } from '../../pacientes/pacientes.service';
import { Paciente } from 'src/app/shared/model/paciente';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FormPerfilComponent } from './form-perfil/form-perfil.component';

@Component({
  selector: 'app-exp-perfil',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './exp-perfil.component.html',
  styleUrl: './exp-perfil.component.scss'
})

export class ExpPerfilComponent implements OnInit{
  private _expedienteservice = inject(ExpedienteService);
  private _pacienteservice = inject(PacientesService); 

  constructor(private modal: NgbModal) {}

  get Paciente():Paciente
  {
    return this._pacienteservice.Paciente;
  }
  set Paciente(paciente:Paciente)
  {
     this._pacienteservice.Paciente = paciente;
  }
  cerrar (){
    this.modal.dismissAll();
  }

  perfilModal(){
    this.modal.open(FormPerfilComponent, {size:'lg'});
  }

  submit(form:Paciente){
     
  }

  ngOnInit(): void 
  {
    let id = this._expedienteservice.idpaciente;
    this._pacienteservice.getPaciente(id).subscribe(res => {
       this.Paciente = res;
      }, err => {  
       console.log(err);
      }
    )
  }
}
