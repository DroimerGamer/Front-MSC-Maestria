import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PerfilService {
  private newPerfilSubject = new Subject<void>();
  newPerfil$ = this.newPerfilSubject.asObservable();

  notifyNewPerfilCreated(): void {
    this.newPerfilSubject.next();
  }

  constructor() { }
}
