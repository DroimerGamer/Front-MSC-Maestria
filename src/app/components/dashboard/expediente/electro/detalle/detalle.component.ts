import { Component, Input, OnInit, inject } from '@angular/core';
import { ElectroService } from '../electro.service';
import { Electrocardiograma } from 'src/app/shared/model/electrocardiograma';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-detalle',
  standalone: true,
  imports: [],
  templateUrl: './detalle.component.html',
  styleUrl: './detalle.component.scss'
})
export class DetalleComponent implements OnInit{
  private servelectro = inject(ElectroService);
  private electro: Electrocardiograma;
  
  constructor(private modal: NgbModal){}

  @Input() data: any;
  
  get Electro(){
    return this.electro;
  }
  
  close(){
    this.modal.dismissAll();
  }

  print() {
    window.print();
  }

  imprimir(): void {
    const areaParaImprimir = document.getElementById('table-electro');
    if (areaParaImprimir) {
      const ventanaImpresion = window.open('', '_blank');
      if (ventanaImpresion) {
        ventanaImpresion.document.write(areaParaImprimir.innerHTML);
        ventanaImpresion.document.close();
        ventanaImpresion.print();
        ventanaImpresion.close();
      } else {
        alert('No se pudo abrir la ventana de impresión.');
      }
    } else {
      alert('No se encontró el área para imprimir.');
    }
  }

  ngOnInit(): void {
    this.servelectro.getElectroById(this.data.id).subscribe(res => {
      this.electro = res;
    }, err => {
      console.log(err);
    });
  }

}
