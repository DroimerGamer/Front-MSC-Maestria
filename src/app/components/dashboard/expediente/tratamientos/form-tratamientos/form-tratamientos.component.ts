import { Component } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-form-tratamientos',
  standalone: true,
  imports: [],
  templateUrl: './form-tratamientos.component.html',
  styleUrl: './form-tratamientos.component.scss'
})
export class FormTratamientosComponent {
  constructor(private modal: NgbModal){}

  cerrar(){
    this.modal.dismissAll();
  }
}
