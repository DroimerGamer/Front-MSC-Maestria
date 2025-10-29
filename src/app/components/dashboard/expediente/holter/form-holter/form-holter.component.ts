import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common';
import { Holter } from 'src/app/shared/model/holter';
import { HolterService } from '../holter.service';
import { ExpedienteService } from '../../expediente.service';



@Component({
  selector: 'app-form-holter',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-holter.component.html',
  styleUrl: './form-holter.component.scss'
})
export class FormHolterComponent implements OnInit {
  private _formHolter: FormGroup;
  public validate = false;
  @Input() data: any;



  public get FormHolter(): FormGroup {
    return this._formHolter;
  }
  public set FormHolter(value: FormGroup) {
    this._formHolter = value;
  }


  constructor(private modal: NgbModal, private fb: FormBuilder, private serviceholter: HolterService, private expserv: ExpedienteService) {
    this.FormHolter = new FormGroup({
      id: new FormControl(0),
      idexpedientes: new FormControl(0),
      tiene_holter: new FormControl(),
      p_arritmias: new FormControl(),
      extrasistoles: new FormControl(),
      porc_ea: new FormControl(),
      ext_vent: new FormControl(),
      porc_ev: new FormControl(),
      dupl_au: new FormControl(),
      bigeminismo_au: new FormControl(),
      dupl_ven: new FormControl(),
      bigeminismo_ven: new FormControl(),
      taq_vent: new FormControl(),
      fibri_vent: new FormControl(),
      pausas_no: new FormControl(),
      pausas_1_5: new FormControl(),
      pausas_2: new FormControl(),
      pausa_m_larga: new FormControl(),
      bav_no: new FormControl(),
      bav_1: new FormControl(),
      bav_2g1: new FormControl(),
      bav_2g2: new FormControl(),
      bav_3g: new FormControl(),
      taq_a: new FormControl(),
      prueb_viskin: new FormControl(),
      viskin_positivo: new FormControl(),
      qtc_fc_min: new FormControl(),
      qtc_fc_prom: new FormControl(),
      qtc_fc_max: new FormControl(),
      observaciones: new FormControl()
    });
  }

  submit(form: Holter) {
    this.validate = !this.validate;
    if (this.FormHolter.valid) {
      form.idexpedientes = this.expserv.idexpediente;
      if (form.id == 0) {
        this.serviceholter.setHolter(form).subscribe(resp => {
          this.serviceholter.notifyNewHolterCreated();
          this.modal.dismissAll();
        }, error => {
          console.error('error', error);
        })
      } else {
        this.serviceholter.updateHolter(form).subscribe(resp => {
          this.serviceholter.notifyNewHolterCreated();
          alert("Datos de holter actualizados");
          this.modal.dismissAll();
        }, error => {
          console.error('error', error);
        });
      }
    }else{
      this.FormHolter.markAllAsTouched(); // Marca todos los controles como tocados
      console.error("error en formulario");
    }
  }

  cerrar() {
    this.modal.dismissAll();
  }

  ngOnInit(): void {
    if (this.data != null) {
      this.serviceholter.getHolterById(this.data.id).subscribe(res => {
        this.FormHolter.patchValue(res);
      },
        error => {
          console.log(error);
        });
    }
  }
}
