import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Resplogin } from 'src/app/shared/model/resplogin';
import { Usuario } from 'src/app/shared/model/usuario';
import { LoginService } from 'src/app/auth/login/login.service';

@Component({
  selector: 'app-my-account',
  templateUrl: './my-account.component.html',
  styleUrls: ['./my-account.component.scss']
})

export class MyAccountComponent implements OnInit{
  private _usuario:Usuario;
  private servicelogin = inject(LoginService);

  constructor(public router: Router) { }
  
  get Usuario(){
    return this._usuario;
  }

  set Usuario(usuario:Usuario){
    this._usuario = usuario;
  }


  ngOnInit(): void {
     const storedUserString = localStorage.getItem('usuario');
     if (storedUserString) {
       const storedUser: Usuario = JSON.parse(storedUserString);
       this.servicelogin.setLogin();
       this.Usuario = storedUser;
     } else {
       console.error('No se encontró ningún usuario en localStorage');
     }
  }

  closeSesion(){
    this.servicelogin.logout();
  }
  
 
}


