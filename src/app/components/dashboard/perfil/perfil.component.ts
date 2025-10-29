import { Component, OnInit } from '@angular/core';
import { UserProfileTopComponent } from './user-profile-top/user-profile-top.component';
import { ExpedienteComponent } from '../expediente/expediente.component';
import { ActivatedRoute } from '@angular/router';
import { Paciente } from 'src/app/shared/model/paciente';
import { UsuariosService } from '../usuarios/usuarios.service';
import { Usuario } from 'src/app/shared/model/usuario';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { EditarComponent } from './editar/editar.component';
import { PerfilService } from './perfil.service';
import { Subscription } from 'rxjs';
import { PasswordComponent } from './password/password.component';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [UserProfileTopComponent],
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.scss'
})
export class PerfilComponent implements OnInit{
  private newPerfilSubscription: Subscription;
  usu:Usuario;
  constructor(private route: ActivatedRoute, private serviceusr : UsuariosService, private modal:NgbModal, private perfilservice:PerfilService){

  }

  editar(id:number){
    const modalRef: NgbModalRef = this.modal.open(EditarComponent, {size:'lg'} );
    modalRef.componentInstance.data = {id: id};
  }

  password(id:number){
    const modalRef: NgbModalRef = this.modal.open(PasswordComponent, {size:'md'} );
    modalRef.componentInstance.data = {id: id};
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      let id: number | null = null;
      const userId = localStorage.getItem("user-id");
      if (userId !== null) {
          id = +userId;  
      }
  });
  this.newPerfilSubscription = this.perfilservice.newPerfil$.subscribe(()=>{
    this.loadperfil();
  });
  this.loadperfil();
  }

  private loadperfil(): void {
    let id: number;
    const userId = localStorage.getItem("user-id");

    if (userId !== null) {
        id = +userId;  
    }else {
        id = 0;
    }

    this.serviceusr.getById(id).subscribe(resp => {
      this.usu = resp;
    }, error => {
      console.log(error);
    });
  }
}
