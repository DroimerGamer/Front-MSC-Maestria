import { Component } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FormTratamientosComponent } from './form-tratamientos/form-tratamientos.component';

@Component({
  selector: 'app-tratamientos',
  standalone: true,
  imports: [],
  templateUrl: './tratamientos.component.html',
  styleUrl: './tratamientos.component.scss'
})

export class TratamientosComponent {
  constructor(private modal: NgbModal){}

  modalTratamientos(){
      this.modal.open(FormTratamientosComponent, {size:'lg'})
  }
}

