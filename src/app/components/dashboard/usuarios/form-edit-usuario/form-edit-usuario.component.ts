import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Usuario } from 'src/app/shared/model/usuario';
import { UsuariosService } from '../usuarios.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-form-edit-usuario',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './form-edit-usuario.component.html',
  styleUrl: './form-edit-usuario.component.scss'
})
export class FormEditUsuarioComponent implements OnInit {
  public FormUsuario:FormGroup;
  public usuario:Usuario;
  public validate = false;
  public tooltipValidation = false;
  @Input() data: any;
  
  constructor(private modal:NgbModal, private servusuario: UsuariosService){
    this.FormUsuario = new FormGroup({
      id: new FormControl(0), 
      email: new FormControl(''),
      username : new FormControl(''),
      first_name: new FormControl(''),
      last_name: new FormControl(''),
      password: new FormControl(''),
      tipo: new FormControl(''),
    });
  }

  ngOnInit(): void {
    this.servusuario.getById(this.data.id).subscribe(
      res => {
       this.FormUsuario.patchValue(res);
      }, err => {
        console.log(err);
      }
    );
  }

  cerrar(){
    this.modal.dismissAll();
  }

  submitApplication(form:Usuario){
    this.servusuario.update(form).subscribe(res => {
      this.servusuario.notifyNewUsuCreated();
      this.modal.dismissAll();
    }, err => {
     console.log(err)
    });
 }


}
