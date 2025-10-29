import { Component, OnInit } from '@angular/core';
import { UsuariosService } from '../usuarios.service';
import { Usuario } from 'src/app/shared/model/usuario';
import { CommonModule } from '@angular/common';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { FormUsuarioComponent } from '../form-usuario/form-usuario.component';
import { Subscription } from 'rxjs';
import { FormEditUsuarioComponent } from '../form-edit-usuario/form-edit-usuario.component';
import { FormPassUsuarioComponent } from '../form-pass-usuario/form-pass-usuario.component';
@Component({
  selector: 'app-tabla-usuarios',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tabla-usuarios.component.html',
  styleUrl: './tabla-usuarios.component.scss'
})
export class TablaUsuariosComponent implements OnInit {
  users: Usuario[] = [];
  private newUsuSubscription: Subscription;
constructor (private srvusuarios:UsuariosService, private modal:NgbModal){}

 modalUsu(){
  this.modal.open(FormUsuarioComponent, {size:'lg'})
 }

 borrar(id:number){
   let conf= confirm("¿Deseas eliminar el registro?");
   if (conf == true){
      this.srvusuarios.deleteUser(id).subscribe(
        resp => {
          alert("Usuario eliminado");
          this.srvusuarios.notifyNewUsuCreated();
          this.modal.dismissAll();
        }, err => {
          console.log(err);
        }
      );
   }
 }

 editar(id:number){
  const modalRef: NgbModalRef = this.modal.open(FormEditUsuarioComponent, {size:'lg'} );
  modalRef.componentInstance.data = {id: id};
 }
 changepass(id:number){
  const modalRef: NgbModalRef = this.modal.open(FormPassUsuarioComponent, {size:'md'} );
  modalRef.componentInstance.data = {id: id};
 }

  ngOnInit(): void {
    this.newUsuSubscription = this.srvusuarios.newUsu$.subscribe(()=>{
      this.loadUsers();
    });
    this.loadUsers();
  }

  private loadUsers(): void {
    // Lógica para cargar los electrocardiogramas (puedes obtenerlos de un servicio)
    this.users = []; // Limpia los electrocardiogramas para cargarlos nuevamente
    // Llama a un servicio para obtener los electrocardiogramas y asigna this.electrocardiogramas
    this.srvusuarios.getUsers().subscribe(
      (data: Usuario[]) => {
        this.users = data;
      }, err => {
        console.log(err);
      }
    );
  }


}
