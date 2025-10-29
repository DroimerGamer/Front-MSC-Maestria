import { Component, Input, OnInit, inject } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxDropzoneChangeEvent, NgxDropzoneModule  } from 'ngx-dropzone';
import { CommonModule } from '@angular/common';
import { AbstractControl, FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { Electrocardiograma } from 'src/app/shared/model/electrocardiograma';
import { ElectroService } from '../electro.service';
import { ElectroComponent } from '../electro.component';
import { ExpedienteService } from '../../expediente.service';

@Component({
  selector: 'app-form-electro',
  standalone: true,
  imports: [CommonModule, NgxDropzoneModule, ReactiveFormsModule],
  templateUrl: './form-electro.component.html',
  styleUrl: './form-electro.component.scss'
})

export class FormElectroComponent implements OnInit{
  public validate = false;
  public tooltipValidation = false;
  public formElectro:FormGroup;
  private idExprediente: number;
  private serviceelectro = inject(ElectroService);
  public electro = ElectroComponent;
  public files: File[] = [];
  @Input() data: any;
  
  constructor(private modal: NgbModal, private expserv: ExpedienteService, private fb: FormBuilder){
    
    this.formElectro = new FormGroup({
      id: new FormControl(-1),
      edad: new FormControl('',[Validators.required, Validators.min(1), Validators.max(99), Validators.pattern('^[0-9]+$'), noNegativeValidator()]),
      fc: new FormControl(),
      qrs:new FormControl(),
      pr:new FormControl(),
      qt_dii:new FormControl(),
      qtc_dii:new FormControl(),
      tpe_v4:new FormControl(),
      tpec_v4:new FormControl(),
      tpecqtc:new FormControl(),
      t_normal:new FormControl(),
      st_normal:new FormControl(),
      qt_mas_prolong:new FormControl(),
      cual_deriv:new FormControl(),
      observaciones:new FormControl(),
      imgs:new FormControl(),
      fecha: new FormControl(),
      idexpediente:new FormControl(),
      imagenes: new FormArray([])
    });
    
  }

  get edad(){
    return this.formElectro.get('edad');
  }
 
 
  ngOnInit(): void {
    const id = this.data?.id;
    if(id > 0){
      this.serviceelectro.getElectroById(this.data.id).subscribe(
        async data=>{
          this.formElectro.patchValue(data);
          console.log(data.imagenes);
          if (data.imagenes) {
            // Convertir URLs a objetos File
            this.files = await Promise.all(data.imagenes.map(async imagen => {
              const response = await fetch(imagen.imagen);
              const blob = await response.blob();

              // Extraer la extensión del archivo desde la URL
              const url = imagen.imagen;
              const fileNameMatch = url.match(/\/([^\/]+\.[a-zA-Z0-9]+)$/);
              const fileName = fileNameMatch ? fileNameMatch[1] : 'image.jpg';

              return new File([blob], fileName);
            }));
          }
        }, error => {
         
        }
      );
    }
  }

  
  
  close(){
    this.modal.dismissAll();
  }


  onSelect(event: NgxDropzoneChangeEvent) {
    this.files.push(...event.addedFiles);
  }

  onRemove(event: File) {
    this.files.splice(this.files.indexOf(event), 1);
  }


  public submitApplication(form: any) {
    const formData = new FormData();
    // Lista de campos que deben ser enteros
    const integerFields = ['cual_deriv', 'qt_mas_prolong', 'st_normal', 't_normal', 'tpe_v4', 'tpec_v4', 'tpecqtc'];

    // Recorre los controles del formulario y añade sus valores a formData
    Object.keys(this.formElectro.controls).forEach(key => {
      let value = this.formElectro.get(key)?.value;
      console.log(key, value);

      if (value !== undefined && value !== null) {
          // Si el campo debe ser un entero, conviértelo
          if (integerFields.includes(key)) {
              value = parseInt(value, 10);
              if (isNaN(value)) {
                  console.error(`Invalid integer value for ${key}: ${value}`);
                  return;
              }
          }
          formData.append(key, value.toString());
      }
    });

// Añade archivos al formData 
this.files.forEach(file => {
    formData.append('imagenes_upload', file, file.name);
});

    this.validate = !this.validate;

    if (this.formElectro.valid) {
      if(form.id == -1){
        form.expediente = this.expserv.idexpediente;
        let expediente = this.expserv.idexpediente;
        formData.append('expediente', expediente.toString());
        this.serviceelectro.setElectro(formData).subscribe(res => {
            this.serviceelectro.notifyNewECGCreated();
            this.modal.dismissAll();
        }, err => {
            console.error("Error", err);
        });
    }else{
      form.expediente = this.expserv.idexpediente;
      let expediente = this.expserv.idexpediente;
      formData.append('expediente', expediente.toString());
      console.log(this.files);
        this.serviceelectro.updateElectro(formData).subscribe(res => {
            alert("Actualización realizada");
            this.serviceelectro.notifyNewECGCreated();
            this.modal.dismissAll();
        }, err => {
            console.error("Error", err);
        });
    } 
  }else{
    this.formElectro.markAllAsTouched(); // Marca todos los controles como tocados
      console.error("error en formulario");
  }
}


  
}

export function noNegativeValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    return value < 0 ? { 'negativeValue': true } : null;
  };
}
