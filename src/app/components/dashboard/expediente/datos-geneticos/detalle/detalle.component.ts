import { Component, Input, OnInit, inject } from '@angular/core';
import { DiagnosticoService } from '../diagnostico.service';
import { Diagnostico } from 'src/app/shared/model/diagnostico';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-detalle',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detalle.component.html',
  styleUrl: './detalle.component.scss'
})

export class DetalleComponent implements OnInit {
  servicediag = inject(DiagnosticoService);
  datosgen : Diagnostico;
  @Input() data: any;

  constructor(private modal: NgbModal){}

  cerrar(){
    this.modal.dismissAll();
  }

  getDiagnosticoDescripcion(diagnostico: number): string {
    return this.servicediag.getDiagnosticoDescripcion(diagnostico);
  }

  getRespuesta(resp: number): string {
    return resp === 1 ? 'sí' : 'no';
  }

  ngOnInit(): void {
    this.servicediag.getDiagnosticoById(this.data.id).subscribe(
      res => { 
        this.datosgen = res;
      }, err => {
        console.log(err);
      }
    );
  }
}
