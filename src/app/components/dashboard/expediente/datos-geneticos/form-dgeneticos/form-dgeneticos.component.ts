import { Component, Input, OnInit, inject } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DatosGeneticosService } from '../datos-geneticos.service';
import { DatosGeneticosComponent } from '../datos-geneticos.component';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule } from '@angular/forms';
import { Diagnostico } from 'src/app/shared/model/diagnostico';
import { DiagnosticoService } from '../diagnostico.service';
import { LoginService } from 'src/app/auth/login/login.service';
import { Usuario } from 'src/app/shared/model/usuario';
import { ExpedienteService } from '../../expediente.service';

@Component({
  selector: 'app-form-dgeneticos',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DatosGeneticosComponent, FormsModule, NgSelectModule],
  templateUrl: './form-dgeneticos.component.html',
  styleUrl: './form-dgeneticos.component.scss'
})

export class FormDgeneticosComponent implements OnInit{

  apacienteservice = inject(DatosGeneticosService);
  servdiagnostico = inject(DiagnosticoService);
  expservice = inject(ExpedienteService);
 
  @Input() data: any;
  public formDatosGeneticos:FormGroup;
  public validate = false;
  public tooltipValidation = false;
  private usuario: Usuario | null = null;
  constructor(private modal: NgbModal, private loginservice: LoginService){

    this.formDatosGeneticos = new FormGroup({
      id: new FormControl(0),
      sx_andersen_tawil: new FormControl(0),
      sx_timothy: new FormControl(0),
      puntuacion_schwartz: new FormControl(0),
      qtl_tip: new FormControl(),
      diagnostico: new FormControl(),
      tipo_enf: new FormControl(),
      diag_conf: new FormControl(0),
      conf_diag_ecg: new FormControl(0),
      criterio_schwartz: new FormControl(),
      por_biopsia: new FormControl(0),
      por_patologia: new FormControl(0),
      por_hist_familiar: new FormControl(0),
      por_mut_gen: new FormControl(0),
      sobr_fenotipica: new FormControl(),
      otro_diag: new FormControl(),
      clase_fun_inic: new FormControl(),
      clase_fun_act: new FormControl(),
      num_hosp_cau_card: new FormControl(0),
      trat_act: new FormControl(),
      trat_al_dx: new FormControl(),
      sincope_desp_tra: new FormControl(),
      sincope_dep_tx: new FormControl(),
      ant_miocarditis: new FormControl(0),
      miocarditis_conf: new FormControl(0),
      etiologia: new FormControl(),
      marcapasos: new FormControl(0),
      tipo_marcapasos: new FormControl(),
      tiene_dai: new FormControl(0),
      cambio_diagnostico: new FormControl(),
      diagnostico_actual: new FormControl(),
      motivo_cambio_diag: new FormControl(),
      fec_cam_diag: new FormControl(),
      fecha_def: new FormControl(),
      causa_muerte: new FormControl(),
      tiempo_ent_dx_him: new FormControl(),
      n_autopsia: new FormControl(),
      fec_ult_rev: new FormControl(),
      fec_seg_tel: new FormControl(),
      expediente: new FormControl()
    });
  }

  private obtenerUsuario() {
    this.usuario = this.loginservice.UserLogin; // Sin paréntesis
  }

  ngOnInit(): void {
    if (this.data != null){
      this.servdiagnostico.getDiagnosticoById(this.data.id).subscribe(
         res => {
           this.formDatosGeneticos.patchValue(res);
         }, err => {
            console.log(err);
         }
      )
    }

     this.obtenerUsuario();
  }

  
    
  public submitApplication(form:Diagnostico){
    this.validate = !this.validate;

    if(this.formDatosGeneticos.valid){
      form.expediente = this.expservice.idexpediente;
      console.log(form);
      if(form.id == 0){
        this.servdiagnostico.setDiagnostico(form).subscribe(res => {
        this.servdiagnostico.notifyNewDiagreated();
        this.modal.dismissAll();
      }, err => {
        console.log("Error", err)
      })
     }else{
        this.servdiagnostico.updateDiagnostico(form).subscribe(
          res => {
            this.servdiagnostico.notifyNewDiagreated();
            this.modal.dismissAll();
          }, err => {
            console.log("error",err);
          }
        )
     }
    }else{
      this.formDatosGeneticos.markAllAsTouched(); // Marca todos los controles como tocados
      console.error("error en formulario");
    }
    
  }
  cerrar(){
    this.modal.dismissAll();
  }



  public genes: string[] = ["SCN5A", "KCNH2", "CACNA1C", "ANK2", "KCNQ1", "CAV3", "SNTA1", "KCNE2", "AKAP9", "KCNJ5"];
  public selectedGen: string[] = [];


}
