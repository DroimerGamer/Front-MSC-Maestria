import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { Usuario } from 'src/app/shared/model/usuario';

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {
  private url = "http://127.0.0.1:8000/";
  
  private newUsuSubject = new Subject<void>();
  newUsu$ = this.newUsuSubject.asObservable();

  notifyNewUsuCreated(): void {
    this.newUsuSubject.next();
  }
  
  constructor(private http:HttpClient ) {}
 
  public getUsers(): Observable<Usuario[]> {
      let dir = this.url + 'api/users/';
      return this.http.get<Usuario[]>(dir);
    }
  
  public deleteUser(id:number){
    let dir = this.url + 'api/users/'+id+'/';
    return this.http.delete(dir);
  }

  public getById(id:number){
    let dir = this.url + 'api/users/detail/'+id+'/';
    return this.http.get<Usuario>(dir);
  }

  public update(form:Usuario){
    let  dir = this.url + 'api/users/edit/'+form.id+'/';
    return this.http.patch(dir,form);
  }
  
  public updatePass(form:Usuario){
    let  dir = this.url + 'api/users/updatep/'+form.id;
    return this.http.patch(dir,form);
  }

  public setUsuario(form:Usuario){
      let dir = this.url + 'api/auth/register';
      return this.http.post(dir,form);
  }

  public editUser(form:Usuario){
    let dir = this.url + 'api/users/acperfil/'+form.id+'/';
    return this.http.patch(dir,form);
  }

  
  
}
