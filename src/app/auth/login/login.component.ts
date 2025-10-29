import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { LoginService } from './login.service';
import { Login } from 'src/app/shared/model/login';
import { Resplogin } from 'src/app/shared/model/resplogin';
import { Error } from 'src/app/shared/model/error';
import { Usuario } from 'src/app/shared/model/usuario';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  public show: boolean = false;
  public loginForm: FormGroup;
  private _usuario:Usuario;
  private service = inject(LoginService);
  public loginError: string | null = null;

  constructor(private fb: FormBuilder, public router: Router, private api:LoginService) {

    const userData = localStorage.getItem('user');
    if (userData?.length != null) {
      router.navigate(['/dashboard/default'])
    }

    this.loginForm = this.fb.group({
      username: ["", [Validators.required, Validators.email]],
      password: ["", Validators.required],
    });

  }

  showPassword() {
    this.show = !this.show;
  }

  get msg(){
    return this.service.msg;
  }

  get Usuario(){
    return this._usuario;
  }

  set Usuario(usuario:Usuario){
    this._usuario = usuario;
  }

/*
  login() {
    if (this.loginForm.value["email"] == "Test@gmail.com" && this.loginForm.value["password"] == "test123") {
      let user = {
        email: "Test@gmail.com",
        password: "test123",
        name: "test user",
      };
      localStorage.setItem("user", JSON.stringify(user));
      this.router.navigate(["/pages/home"]);
    }
  } */

  login(form: Login) {
    this.api.LoginEmail(form).subscribe(
      (acc: any) => {
        // Inicializa this.Usuario si está undefined
        this.Usuario = this.Usuario || {};

        this.Usuario.access = acc.access;
        this.Usuario.refresh = acc.refresh;

        // Obtiene más información del usuario
        this.api.getDataUser(acc.access).subscribe(
          (res: any) => {
            this.Usuario.first_name = res.first_name;
            this.Usuario.last_name = res.last_name;
            this.Usuario.email = res.email;
            this.Usuario.tipo = res.tipo;
            this.Usuario.id = res.id;
            this.api.setLogin();
            // Guarda la información del usuario en localStorage
            localStorage.setItem('usuario', JSON.stringify(this.Usuario));
            localStorage.setItem('user-id', this.Usuario.id.toString());
            
            // Redirige al usuario a la página de inicio
            this.router.navigate(['/pages/home']);
          },
          (err) => {
            console.error('Error al obtener datos del usuario:', err);
          }
        );
      },
      (err) => {
        console.error('Error en la solicitud de inicio de sesión:', err);
        this.loginError = 'Usuario o contraseña incorrectos';
      }
    );
  }
}
