import { Component, inject, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { PacientesService } from '../../../pacientes/pacientes.service';
import { ExpedienteService } from '../../expediente.service';
import { Paciente } from 'src/app/shared/model/paciente';
import { Origen } from 'src/app/shared/model/origen';
import { NgSelectModule } from '@ng-select/ng-select';
import { CommonModule } from '@angular/common';
import { FormBuilder,FormGroup,FormControl, ReactiveFormsModule } from '@angular/forms';
import { ExpPerfilComponent } from '../exp-perfil.component';


@Component({
  selector: 'app-form-perfil',
  standalone: true,
  imports: [NgSelectModule, CommonModule, ReactiveFormsModule, ExpPerfilComponent],
  templateUrl: './form-perfil.component.html',
  styleUrl: './form-perfil.component.scss'
})

export class FormPerfilComponent implements OnInit{
  private _pacienteservice = inject(PacientesService); 
  private _expedienteservice = inject(ExpedienteService);
  private _paciente:Paciente;
  private _origenes:Origen[];
  private _formPacientes: FormGroup;
  private _validate:boolean = false;

  ngorigen = [1];

  constructor(private modal: NgbModal,private fb: FormBuilder){
    this.FormPaciente = new FormGroup({
      id : new FormControl(),
      nombre:new FormControl(''),
      apellidos:new FormControl(''),
      sexo:new FormControl(),
      estatus: new FormControl(),
      fecha_nac:new FormControl(),
      peso:new FormControl(),
      talla:new FormControl(),
      sdg:new FormControl(),
      h_ref:new FormControl(), 
      origen:new FormControl(),
    });
  }
  
  get validate(){
    return this._validate;
  }

  set validate(valor){
    this._validate = valor;
  }

  cerrar (){
    this.modal.dismissAll();
  }
  
  get Paciente(){
    return this._paciente;
  }

  set Paciente(paciente:Paciente){
    this._paciente = paciente;
  }

  set FormPaciente(form:FormGroup){
    this._formPacientes = form;
  }

  get FormPaciente():FormGroup{
    return this._formPacientes;
  }

  get Origen():Origen[]{
    return this._origenes;
  }
  
  ListOrigen(){ 
    this._pacienteservice.getOrigen().subscribe(res =>{
      this._origenes = res;
    }, err => {
        console.log(err)
    });
  }

  submitApplication(form:Paciente){
    console.log(form);
    this._pacienteservice.updatePaciente(form).subscribe(res => {
       this.ngOnInit();
       alert("Actualización Realizada");
       this.modal.dismissAll();
    }, err => {
      console.log(err);
    })
  }

  ngOnInit(): void {
    this.ListOrigen();
    let id = this._expedienteservice.idpaciente;
     this._pacienteservice.getPaciente(id).subscribe(res => {
          this._paciente = res;
          this._pacienteservice.Paciente = res;
          this.FormPaciente.patchValue(res);
     }, err => {
        console.log(err);
     });
  }


}
