import { Component, inject } from '@angular/core';
import { PrediccionesComponent } from '../predicciones.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { PrediccionService } from '../prediccion.service';
import { CommonModule } from '@angular/common';
import { ResultadoComponent } from '../resultado/resultado.component';
import { HttpClientModule } from '@angular/common/http';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Predictions } from 'src/app/shared/model/prediction';
import { ExpedienteService } from '../../expediente.service';

@Component({
  selector: 'app-form-prediccion',
  standalone: true,
  imports: [PrediccionesComponent, ReactiveFormsModule, CommonModule],
  templateUrl: './form-prediccion.component.html',
  styleUrl: './form-prediccion.component.scss'
})

export class FormPrediccionComponent {
  edades = [
    { name: '12 - 18 meses', value: 1 },
    { name: '18 meses - 2 años', value: 2 },
    { name: '2 a 3 años', value: 3 },
    { name: '3 a 4 años', value: 4 },
    { name: '4 a 6 años', value: 5 },
    { name: '6 a 8 años', value: 6 },
    { name: '8 a 12 años', value: 7 },
    { name: '12 a 15 años', value: 8 },
    { name: '15 a 18 años', value: 9 }
  ];
  expservice = inject(ExpedienteService);

  public tooltipValidation = false;
  public fcErrorMessage: string = '';
  public validate: boolean = false;
  public formPrediccion: FormGroup;

  constructor(private modal: NgbModal, private http: HttpClient, private prediccionservice: PrediccionService) {
    this.formPrediccion = new FormGroup({
      edad: new FormControl('', [Validators.required]), // Correcto: valor inicial y validadores
      fc: new FormControl(0, [Validators.required, Validators.min(40), Validators.max(200), Validators.pattern('^[0-9]+$')]),
      qtc: new FormControl(0, [Validators.required, Validators.min(200), Validators.max(700), Validators.pattern('^[0-9]+$')]),
      pbrugada: new FormControl(0),
      arritmia: new FormControl(0),
      avofv: new FormControl(0),
      sincope: new FormControl(0),
      aupulso: new FormControl(0),
      ejercicio: new FormControl(0),
      sobresalto: new FormControl(0),
      mutacion: new FormControl(0),
      reanimacion: new FormControl(0),
      expectadorarr: new FormControl(0),
      historiamsc: new FormControl(0),
      histofammsc: new FormControl(0),
      histenfmsc: new FormControl(0),
      enfmsc: new FormControl(0)
    });
  }

  close() {
    this.modal.dismissAll();
  }

  // Validador personalizado para el campo fc
  fcValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if (value !== null && (value < 40 || value > 200)) {
      return { fcInvalid: true };
    }
    return null;
  }



  // Ejemplo de validador personalizado para el campo qtc
  qtcValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if (value <= 0) {
      return { qtcInvalid: true };
    }
    return null;
  }

  submitApplication() {
    this.validate = !this.validate;
    if (!this.validate) {
      if (this.formPrediccion.value.qtc != undefined && this.formPrediccion.value.qtc != null) {
        this.prediccionservice.qtc = this.formPrediccion.value.qtc;
      }
      if (this.formPrediccion.value.fc != undefined && this.formPrediccion.value.fc != null) {
        this.prediccionservice.fc = this.formPrediccion.value.fc;
      }


      this.prediccionservice.getPrediccionEcgJson(this.formPrediccion.value).subscribe(
        (response: Predictions) => {
          response.expediente = this.expservice.idexpediente;
          this.prediccionservice.GuardarPrediccion(response).subscribe(res => {
            this.prediccionservice.notifyNewPredreated();
          }, err => {
            console.log(err);
          });
          this.prediccionservice.edad = response.edad;
          this.prediccionservice.setPrediccionEcgJson(response);
          const objetoJson = response;
          const estructuraJson = generarEstructuraJson(objetoJson);
          const estructuraObservable: Observable<any> = of(estructuraJson);
          this.prediccionservice.setArbolJson(estructuraObservable);
          estructuraObservable.subscribe((data: any) => {
            this.prediccionservice.setArbolJson(data);
          });
          this.modal.dismissAll();
          this.modal.open(ResultadoComponent, { size: 'lg' });
        },
        (error) => {
          console.error('Error al realizar la solicitud POST:', error);
        }
      );
    }
  }

  sendPrediction() {
    this.validate = true;
    this.fcErrorMessage = ''; // Reiniciar el mensaje de error

    if (this.formPrediccion.valid) {
      const formValues = this.formPrediccion.value;

      if (formValues.qtc !== undefined && formValues.qtc !== null) {
        // Asignar qtc al servicio si está presente en el formulario
        this.prediccionservice.qtc = formValues.qtc;
      }

      if (formValues.fc !== undefined && formValues.fc !== null) {
        this.prediccionservice.fc = formValues.fc;
        //correcto

        this.prediccionservice.getPrediccionEcgJson2(this.formPrediccion.value).subscribe((res: Predictions) => {
          res.expediente = this.expservice.idexpediente;
          this.prediccionservice.GuardarPrediccion(res).subscribe(res => {
            this.prediccionservice.notifyNewPredreated();
          }, err => {
            console.log(err);
          });
          this.prediccionservice.edad = res.edad;
          this.prediccionservice.graficoJson = this.generaArbolJson(res);
          this.prediccionservice.setPrediccionJson(res);
          this.modal.dismissAll();
          this.modal.open(ResultadoComponent, { size: 'lg' });

        }, err => {
          console.log('error');
        })


      }
    } else {
      this.formPrediccion.markAllAsTouched(); // Marca todos los controles como tocados
      console.error("error en formulario");
    }
  }

  generaArbolJson(datos: Predictions) {
    return {
      name: "Riesgo MSC",
      children: [
        {
          name: "Patrón brugada", collapsed: !datos.brugada,
          children: [
            { name: "Si", value: datos.brugada ? 1 : 0, itemStyle: { color: datos.brugada ? 'red' : '' } },
            { name: "No", value: datos.brugada ? 0 : 1 }
          ]
        },
        {
          name: "Arritmia ventricular", collapsed: !datos.av,
          children: [
            { name: "Si", value: datos.av ? 1 : 0, itemStyle: { color: datos.av ? 'red' : '' } },
            { name: "No", value: datos.av ? 0 : 1 }
          ]
        },
        {
          name: "Síncope", collapsed: !datos.sincope,
          children: [
            { name: "Si", value: datos.sincope ? 1 : 0, itemStyle: { color: datos.sincope ? 'red' : '' } },
            { name: "No", value: datos.sincope ? 0 : 1 }
          ]
        },
        {
          name: "Ausencia de pulso", collapsed: !datos.aupulso,
          children: [
            { name: "Si", value: datos.aupulso ? 1 : 0, itemStyle: { color: datos.aupulso ? 'red' : '' } },
            { name: "No", value: datos.aupulso ? 0 : 1 }
          ]
        },
        {
          name: "Síncope por esfuerzo físico o ejercicio", collapsed: !datos.ejercicio,
          children: [
            { name: "Si", value: datos.ejercicio ? 1 : 0, itemStyle: { color: datos.ejercicio ? 'red' : '' } },
            { name: "No", value: datos.ejercicio ? 0 : 1 }
          ]
        },
        {
          name: "Síncope por sobresalto o estrés", collapsed: !datos.sobresalto,
          children: [
            { name: "Si", value: datos.sobresalto ? 1 : 0, itemStyle: { color: datos.sobresalto ? 'red' : '' } },
            { name: "No", value: datos.sobresalto ? 0 : 1 }
          ]
        },
        {
          name: "El paciente tiene una mutación genética patogénica", collapsed: !datos.mutacion,
          children: [
            { name: "Si", value: datos.mutacion ? 1 : 0, itemStyle: { color: datos.mutacion ? 'red' : '' } },
            { name: "No", value: datos.mutacion ? 0 : 1 }
          ]
        },
        {
          name: "Tiene historial de MSC previa", collapsed: !datos.historiamsc,
          children: [
            { name: "Si", value: datos.historiamsc ? 1 : 0, itemStyle: { color: datos.historiamsc ? 'red' : '' } },
            { name: "No", value: datos.historiamsc ? 0 : 1 }
          ]
        },
        {
          name: "Ha sufrido reanimación", collapsed: !datos.reanimacion,
          children: [
            { name: "Si", value: datos.reanimacion ? 1 : 0, itemStyle: { color: datos.reanimacion ? 'red' : '' } },
            { name: "No", value: datos.reanimacion ? 0 : 1 }
          ]
        },
        {
          name: "Tiene historial Familiar de MSC ", collapsed: !datos.historiamsc,
          children: [
            { name: "Si", value: datos.historiamsc ? 1 : 0, itemStyle: { color: datos.historiamsc ? 'red' : '' } },
            { name: "No", value: datos.historiamsc ? 0 : 1 }
          ]
        },
        {
          name: "Tiene una enfermedad asociada a MSC", collapsed: !datos.enfms,
          children: [
            { name: "Si", value: datos.enfms ? 1 : 0, itemStyle: { color: datos.enfms ? 'red' : '' } },
            { name: "No", value: datos.enfms ? 0 : 1 }
          ]
        },
        {
          name: "Tiene arrimia", collapsed: !datos.arritmia,
          children: [
            { name: "Si", value: datos.arritmia ? 1 : 0, itemStyle: { color: datos.arritmia ? 'red' : '' } },
            { name: "No", value: datos.arritmia ? 0 : 1 }
          ]
        }
      ]
    };
  }


}

interface Child {
  name: string;
  value?: number;
  children?: Child[];
}

function generarJson(nombre: string, valor: number): any {
  let isActive = valor === 1; // Determina si la rama está activa o inactiva
  let isExpanded = nombre === 'Si' && isActive; // Expandir automáticamente si el nombre es 'Si' y está activo

  return {
    name: nombre,
    itemStyle: { // Establece el estilo según la activación de la rama
      color: isActive ? '#00FF00' : '#CCCCCC', // Color verde para activo, gris para inactivo
      opacity: isActive ? 1 : 0.5 // Opacidad completa para activo, mitad para inactivo
    },
    collapsed: isActive ? false : true,  // Establecer collapsed según isActive
    children: [
      { name: 'Si', value: isActive ? 1 : 0, expanded: isExpanded }, // Nodo "Si" expandido automáticamente si es activo y el nombre es 'Si'
      { name: 'No', value: isActive ? 0 : 1 }
    ]
  };
}

function agregarNodoPrincipal(arbol: Child[], nombreNodoPrincipal: string): Child[] {
  return [{ name: nombreNodoPrincipal, children: arbol }];
}

function generarEstructuraJson(objetoJson: { [key: string]: any }): string {
  // Descartar las claves "edad", "riskecg", "fc" y "qtc"
  const clavesDescartadas = ["edad", "riskecg", "fc", "qtc", "diagnostico"];
  const objetoFiltrado: { [key: string]: any } = {};
  for (const key in objetoJson) {
    if (!clavesDescartadas.includes(key)) {
      objetoFiltrado[key] = objetoJson[key];
    }
  }

  // Generar el formato de JSON para cada elemento del objeto filtrado
  const arbol: Child[] = [];
  for (const clave in objetoFiltrado) {
    const valor = objetoFiltrado[clave];
    const resultadoJson = generarJson(clave, valor);
    arbol.push(resultadoJson);
  }

  // Agregar el nodo principal "Riesgo MSC" al comienzo del árbol
  const arbolConNodoPrincipal = agregarNodoPrincipal(arbol, "Riesgo MSC");

  // Devolver el JSON completo con el nodo principal y formato correcto
  return JSON.stringify(arbolConNodoPrincipal, null, 2);
}