import { Component, Input, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Sintomas } from 'src/app/shared/model/sintomas';
import { SintomasService } from '../sintomas.service';
import { ExpedienteService } from '../../expediente.service';
@Component({
  selector: 'app-form-sintomas',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './form-sintomas.component.html',
  styleUrl: './form-sintomas.component.scss'
})
export class FormSintomasComponent {
   public formSintomas:FormGroup;
   private servicesintomas = inject(SintomasService);
   @Input() data: any;
   
   constructor(private modal: NgbModal,  private expserv: ExpedienteService){

    this.formSintomas = new FormGroup({
      id: new FormControl(0), // Puedes inicializar con un valor si lo deseas
      fatiga: new FormControl(false),
      palpitaciones: new FormControl(false),
      dolor_prec: new FormControl(false),
      dolor_abd: new FormControl(false),
      disnea: new FormControl(false),
      taquipnea: new FormControl(false),
      diaforesis: new FormControl(false),
      pletora: new FormControl(false),
      cianosis: new FormControl(false),
      nauseas: new FormControl(false),
      palidez: new FormControl(false),
      parada_subita: new FormControl(false),
      bradicardia: new FormControl(false),
      choque_cardiog: new FormControl(false),
      otros: new FormControl(false), // Inicializa como una cadena vacía
      idexpediente: new FormControl(null), // Puedes inicializar con un valor si lo deseas
    });
  }
    
  cerrar(){
    this.modal.dismissAll();
  }

  submitApplication(form:Sintomas){
    if(this.formSintomas.valid){
      form.idexpediente = this.expserv.idexpediente;
      console.log(form);
      if(form.id == 0){
        this.servicesintomas.setSintomas(form).subscribe(res => {
        this.servicesintomas.notifyNewSintomasCreated();
        this.modal.dismissAll();
      }, err => {
        console.log(err)
      })
     }else{
        this.servicesintomas.updateSintomas(form).subscribe(
          res => {
            this.servicesintomas.notifyNewSintomasCreated();
            this.modal.dismissAll();
            alert("¡Datos actualizados!");
          }, err => {
            console.log("error",err);
          }
        )
     } 
    }
  }

  ngOnInit(): void {
    if (this.data != null){
      this.servicesintomas.getSintomasById(this.data.id).subscribe(
         res => {
           this.formSintomas.patchValue(res);
         }, err => {
            console.log(err);
         }
      )
    }
  }

  

}
