import { Component, Input, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { MedicamentosService } from '../medicamentos.service';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Medicamentos } from 'src/app/shared/model/medicamentos';
import { CommonModule } from '@angular/common';
import { ExpedienteService } from '../../expediente.service';

@Component({
  selector: 'app-form-medicamento',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-medicamento.component.html',
  styleUrl: './form-medicamento.component.scss'
})
export class FormMedicamentoComponent implements OnInit {
  public formMedicamentos: FormGroup;
  public validate = false;
  @Input() data: any;
  constructor(private modal: NgbModal, private servicemedicamentos: MedicamentosService, private expserv: ExpedienteService) {
    this.formMedicamentos = new FormGroup({
      id: new FormControl(0),
      expediente_id: new FormControl(0),
      tipo: new FormControl(),
      nombre: new FormControl(),
      dosis: new FormControl()
    });
  }

  cerrar() {
    this.modal.dismissAll();
  }

  submitApplication(form: Medicamentos) {
    this.validate = !this.validate;
    if (this.formMedicamentos.valid) {
      form.expediente = this.expserv.idexpediente;
      if (form.id == 0) {
        this.servicemedicamentos.setMedicamento(form).subscribe(resp => {
          this.servicemedicamentos.notifyNewMedicamentoCreated();
          this.modal.dismissAll();
        }, error => {
          console.log('error', error);
        })
      } else {
        this.servicemedicamentos.updateMedicamento(form).subscribe(resp => {
          alert("Medicamento actualizado");
          this.servicemedicamentos.notifyNewMedicamentoCreated();
          this.modal.dismissAll();
        }, error => {
          console.log('error', error);
        });
      }
    }else{
      this.formMedicamentos.markAllAsTouched(); // Marca todos los controles como tocados
      console.error("error en formulario");
    }
  }

  ngOnInit(): void {
    if (this.data != null) {
      this.servicemedicamentos.getMedicamentoById(this.data.id).subscribe(resp => {
        this.formMedicamentos.patchValue(resp);
      }, error => {
        console.log("error", error)
      });
    }
  }


}
