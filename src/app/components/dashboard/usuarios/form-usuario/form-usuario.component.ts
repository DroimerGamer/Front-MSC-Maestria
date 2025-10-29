import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Usuario } from 'src/app/shared/model/usuario';
import { UsuariosService } from '../usuarios.service';
@Component({
  selector: 'app-form-usuario',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './form-usuario.component.html',
  styleUrl: './form-usuario.component.scss'
})
export class FormUsuarioComponent {
  public FormUsuario:FormGroup;
  public validate = false;
  public tooltipValidation = false;
  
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

  cerrar(){
    this.modal.dismissAll();
  }

  submitApplication(form:Usuario){
     this.servusuario.setUsuario(form).subscribe(
      resp => {
        this.servusuario.notifyNewUsuCreated();
        this.modal.dismissAll();
      }, err => {
        console.log(err);
      }
     );
  }
}
