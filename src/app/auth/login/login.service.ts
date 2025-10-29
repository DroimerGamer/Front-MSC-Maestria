import { Injectable } from '@angular/core';
import { Resplogin } from 'src/app/shared/model/resplogin';
import { Login } from 'src/app/shared/model/login';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Usuario } from 'src/app/shared/model/usuario';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private _url:string = "http://127.0.0.1:8000/";
  private _msgerr:string;
  private _isAuthenticated: boolean = false;
  constructor(private http:HttpClient, private router: Router) { 
  }

  canActivate(): boolean {
    if (!this._isAuthenticated) {
      this.router.navigate(['auth/login']);  // Redirige al usuario al inicio de sesión si no está autenticado
      return false;
    }
    return true;
  }
  
  
  set msg(msg:string){
    this._msgerr = msg;
  }
  
  get msg(){
    return this._msgerr;
  }

  LoginEmail(form:Login):Observable<Resplogin>{
    let dir = this._url + "api/auth/login";
    return this.http.post<Resplogin>(dir,form);
  }

  getDataUser(token:string){
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`  // Agrega el token al encabezado Authorization
    });
    const dir = this._url + 'api/auth/me';  // URL para obtener datos del usuario (asumiendo una ruta de autenticación)
    return this.http.get<Usuario>(dir, { headers });  
  }

  logout(): void {
    // Realiza acciones al cerrar sesión
    this._isAuthenticated = false;

    // Limpiar datos de usuario en localStorage
    localStorage.removeItem('usuario');

    // Redirigir al usuario al inicio de sesión o a una página específica después de cerrar sesión
    this.router.navigate(['auth/login']);
  }

  isLoggedIn(): boolean {
    return this._isAuthenticated;
  }

  get UserLogin(){
    let usuario:Usuario | null = null;
    const storedUserString = localStorage.getItem('usuario');
     if (storedUserString) {
       const storedUser: Usuario = JSON.parse(storedUserString);
       usuario = storedUser;
     } else {
       console.error('No se encontró ningún usuario en localStorage');
     }
    return usuario;
  }
  
  setLogin(){
    this._isAuthenticated = true;
  }


}
