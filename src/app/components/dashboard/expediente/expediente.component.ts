import { Component, inject, OnInit } from '@angular/core';
import { NgbNavModule} from '@ng-bootstrap/ng-bootstrap';
import { ExpPerfilComponent } from './exp-perfil/exp-perfil.component';
import { PrediccionesComponent } from './predicciones/predicciones.component';
import { ElectroComponent } from './electro/electro.component';
import { DatosGeneticosComponent } from './datos-geneticos/datos-geneticos.component';
import { SintomasComponent } from './sintomas/sintomas.component';
import { HolterComponent } from './holter/holter.component';
import { MedicamentosComponent } from './medicamentos/medicamentos.component';
import { TratamientosComponent } from './tratamientos/tratamientos.component';
import { ExpedienteService } from './expediente.service';
import { Expediente } from 'src/app/shared/model/expediente';
import { ActivatedRoute } from '@angular/router';
import { Paciente } from 'src/app/shared/model/paciente';
import { PacientesService } from '../pacientes/pacientes.service';
import { ProcedimientosComponent } from './procedimientos/procedimientos.component';

@Component({
  selector: 'app-expediente',
  standalone: true,
  imports: [NgbNavModule, ExpPerfilComponent, PrediccionesComponent, ElectroComponent, DatosGeneticosComponent, SintomasComponent, HolterComponent, MedicamentosComponent, TratamientosComponent, ProcedimientosComponent],
  templateUrl: './expediente.component.html',
  styleUrl: './expediente.component.scss'
})

export class ExpedienteComponent implements OnInit{
  private _expedienteservice = inject(ExpedienteService);
  private _pacienteservice = inject(PacientesService); 
  private _paciente:Paciente;
  private _idexpediente:number;
  public expediente : Expediente[];

  constructor(private route: ActivatedRoute){}

  get Paciente(){
    return this._paciente;
  }

  get idexpediente(){
    return this._idexpediente;
  }

  set idexpediente(id:number){
    this._idexpediente = id;
  }
  
  ngOnInit(): void {
    this.route.queryParams.subscribe(params => { 
    this._expedienteservice.idpaciente = params['id']
    this._expedienteservice.getExpedienteUserbyId(params['id']).subscribe(
      res => {
        console.log(res[0].id)
        this._expedienteservice.idexpediente = res[0].id;  
      }, err=>{
        console.log(err);
      }
    );  
  });
  }
}
