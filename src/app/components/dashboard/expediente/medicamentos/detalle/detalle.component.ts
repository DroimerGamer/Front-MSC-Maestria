import { Component, Input, OnInit } from '@angular/core';
import { MedicamentosService } from '../medicamentos.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Medicamentos } from 'src/app/shared/model/medicamentos';

@Component({
  selector: 'app-detalle',
  standalone: true,
  imports: [],
  templateUrl: './detalle.component.html',
  styleUrl: './detalle.component.scss'
})
export class DetalleComponent implements OnInit{
  public medicamento:Medicamentos;

  @Input() data: any;
  constructor(private serviciomedic: MedicamentosService , private modal: NgbModal){
  }

  close(){
    this.modal.dismissAll();
  }

  ngOnInit(): void {
    this.serviciomedic.getMedicamentoById(this.data.id).subscribe(res => {
      this.medicamento = res; 
      console.log(res);
    }, error => {
      console.log('error',error);
    });
  }
}
