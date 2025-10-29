import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Procedimientos } from 'src/app/shared/model/procedimientos';
import { ProcedimientosService } from '../procedimientos.service';
import { ExpedienteService } from '../../expediente.service';

@Component({
  selector: 'app-form-procedimientos',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-procedimientos.component.html',
  styleUrl: './form-procedimientos.component.scss'
})
export class FormProcedimientosComponent implements OnInit {
  validate = false;
  @Input() data: any;

  public formprocedimientos: FormGroup;
  constructor(private modal: NgbModal, private servprocedimientos: ProcedimientosService, private expserv: ExpedienteService) {
    this.formprocedimientos = new FormGroup({
      id: new FormControl(0),
      idexpediente: new FormControl(),
      dio_desc_dai: new FormControl(),
      fecha_desc: new FormControl(),
      n_desc: new FormControl(),
      cambio_med: new FormControl(),
      aumento_dosis_med: new FormControl(),
      fecha_sig_desc: new FormControl(),
      resincronizador: new FormControl(),
      fec_coloc_disp: new FormControl(),
      tiempo_ent_dx_coloc: new FormControl(),
      rechazo_trans: new FormControl(),
      biopsia_mio: new FormControl(),
      cuantas_bio: new FormControl(),
      arrimias: new FormControl(),
      tipos_arrimia: new FormControl(),
      evidencia_holter: new FormControl(),
      tv: new FormControl(),
      tv_ev_holter: new FormControl(),
      fv: new FormControl(),
      fv_ev_holter: new FormControl(),
      fv_tv_manejo: new FormControl(),
      sincope: new FormControl(),
      evento_maligno: new FormControl(),
      secuelas: new FormControl(),
      observaciones: new FormControl()
    });
  }
  ngOnInit(): void {
    this.servprocedimientos.getProcedById(this.data.id).subscribe(resp => {
      console.log(resp);
      this.formprocedimientos.patchValue(resp);
    }, error => {
      console.log("error", error);
    });
  }
  submit(form: Procedimientos) {
    this.validate = !this.validate;

    if (this.formprocedimientos.valid) {
      form.idexpediente = this.expserv.idexpediente;
      if (form.id == 0) {
        this.servprocedimientos.setProcedimientos(form).subscribe(res => {
          this.servprocedimientos.notifyNewProc();
          this.modal.dismissAll();
        }, error => {
          console.log("error", error);
        });
      } else {
        this.servprocedimientos.updateProcedimientos(form).subscribe(res => {
          this.servprocedimientos.notifyNewProc();
          this.modal.dismissAll();
          alert("Actualización realizada");
        }, error => {
          console.log("error", error);
        });
      }
    }else{
      this.formprocedimientos.markAllAsTouched(); // Marca todos los controles como tocados
      console.error("error en formulario");
    }
  }
  

  cerrar() {
    this.modal.dismissAll();
  }

}
