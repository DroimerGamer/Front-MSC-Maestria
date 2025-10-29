import { Component, Input } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidatorFn } from '@angular/forms';
import { UsuariosService } from '../../usuarios/usuarios.service';
import { CommonModule } from '@angular/common';
import { Usuario } from 'src/app/shared/model/usuario';

@Component({
  selector: 'app-password',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './password.component.html',
  styleUrl: './password.component.scss'
})
export class PasswordComponent {
  public formUser: FormGroup;
  @Input() data: any;
  
  validate = false;
  constructor(private modal:NgbModal, private userservice:UsuariosService){
    this.formUser = new FormGroup({
      id: new FormControl(),
      password: new FormControl()
  });
  }

  public cerrar (){
    this.modal.dismissAll();
  }

  submit(form:Usuario){
    form.id = this.data.id;
    this.userservice.updatePass(form).subscribe(
      resp=>{
        this.modal.dismissAll();
        alert("Contraseña actualizada");
      }, error => { 
        console.log(error);
      }

    );
  }


}


