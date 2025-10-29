import { Component, Input } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { UsuariosService } from '../usuarios.service';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Usuario } from 'src/app/shared/model/usuario';

@Component({
  selector: 'app-form-pass-usuario',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-pass-usuario.component.html',
  styleUrl: './form-pass-usuario.component.scss'
})
export class FormPassUsuarioComponent {
  public FormUsuario:FormGroup;
  public validate = false;
  public tooltipValidation = false;
  @Input() data: any;
  constructor(private modal:NgbModal, private servusuario: UsuariosService){
    this.FormUsuario = new FormGroup({
      id: new FormControl(0), 
      password: new FormControl('')
    });
  }

  submitApplication(form:Usuario){
    form.id = this.data.id;
    this.servusuario.updatePass(form).subscribe(
      res=> {
        this.servusuario.notifyNewUsuCreated();
        this.modal.dismissAll();
        alert("¡Contraseña Actualizada!");
      }, err => {
        console.log(err);
      }
    );
  }

  cerrar(){
    this.modal.dismissAll();
  }

}
