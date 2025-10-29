import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { UsuariosService } from '../../usuarios/usuarios.service';
import { Usuario } from 'src/app/shared/model/usuario';
import { PerfilComponent } from '../perfil.component';
import { HolterService } from '../../expediente/holter/holter.service';
import { PerfilService } from '../perfil.service';

@Component({
  selector: 'app-editar',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './editar.component.html',
  styleUrl: './editar.component.scss'
})
export class EditarComponent  implements OnInit{
  public formUser: FormGroup;
  public validate = false;
  
  constructor(private modal: NgbModal, private usuarioservice: UsuariosService, private holterservice:HolterService, private perfilservice:PerfilService){
      this.formUser = new FormGroup({
        id: new FormControl(),
        email:new FormControl(),
        first_name:new FormControl(""),
        last_name:new FormControl(""),
        tipo: new FormControl()
    });
  }
  @Input() data: any;
  
  submit(form:Usuario){
    this.usuarioservice.editUser(form).subscribe(
      res => {
        this.perfilservice.notifyNewPerfilCreated();
        this.modal.dismissAll();     
      }, error => {
        console.log("error", error);
      }
    );
  }
  
  cerrar(){
    this.modal.dismissAll();
  }

  ngOnInit(): void {
    this.usuarioservice.getById(this.data.id).subscribe(
      res=>{
        this.formUser.patchValue(res);
      }, error =>{
        console.log(error);
      }
    );
  }
}



