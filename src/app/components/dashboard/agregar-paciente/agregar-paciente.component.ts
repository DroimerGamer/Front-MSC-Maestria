import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PacientesComponent } from '../pacientes/pacientes.component';
import { CommonModule } from '@angular/common';
import { AgregarPacienteService } from '../agregar-paciente.service';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule } from '@angular/forms';
import { PacientesService } from '../pacientes/pacientes.service';
import { Origen } from 'src/app/shared/model/origen';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Paciente } from 'src/app/shared/model/paciente';
import { Usuario } from 'src/app/shared/model/usuario';
import { LoginService } from 'src/app/auth/login/login.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-agregar-paciente',
  standalone: true,
  imports: [PacientesComponent, ReactiveFormsModule, CommonModule, NgSelectModule, FormsModule],
  templateUrl: './agregar-paciente.component.html',
  styleUrl: './agregar-paciente.component.scss'
})
export class AgregarPacienteComponent implements OnInit{
  
  public frmPacientes: FormGroup;
  public formPacientes: FormGroup;
  public validate = false;
  public tooltipValidation = false;
  public origen: Origen[];
  private url:string = 'http://127.0.0.1:8000/';
  
  constructor(private http:HttpClient, private fb: FormBuilder, private router: Router, private apacienteservice:AgregarPacienteService, private pacienteservice:PacientesService){

    this.formPacientes = new FormGroup({
      nombre:new FormControl(''),
      apellidos:new FormControl(''),
      sexo:new FormControl(),
      estatus: new FormControl(),
      fecha_nac:new FormControl(),
      peso:new FormControl(),
      talla:new FormControl(),
      sdg:new FormControl(),
      h_ref:new FormControl(), 
      origen:new FormControl(),
    });
  }

  
  submitApplication(form: Paciente) {
    this.validate = !this.validate;
    this.tooltipValidation = !this.tooltipValidation;
    let id = localStorage.getItem('user-id');
  
    try {
      if (id === null) {
        throw new Error('ID de usuario no encontrado en el localStorage.');
      }
  
      // Parsear el ID de usuario a número entero de forma segura
      let userId = parseInt(id, 10);
      if (isNaN(userId)) {
        throw new Error('Error al convertir el ID de usuario a número: ' + id);
      }
  
      form.usuario = userId;
  
      if (!this.formPacientes.valid) {
        throw new Error('Formulario inválido.');
      }
  
      this.apacienteservice.submitForm(form).subscribe(
        res => {
          console.log(res);
          console.log('expediente id;' + res.id);
          console.log('paciente id: ' + res.paciente);
          
          this.router.navigate(['/pages/expediente'], { queryParams: { id: res.id } });
          // Manejar la respuesta del servicio según sea necesario
        },
        err => {
          console.error('Error al enviar la solicitud:', err);
          // Manejar el error de la suscripción al servicio de manera adecuada, como mostrar un mensaje al usuario o realizar una acción alternativa.
          throw err;
        }
      );
    } catch (error) {
      console.error('Error en la aplicación:', error);
      // Manejar el error de manera adecuada, como mostrar un mensaje al usuario o realizar una acción alternativa.
    }
  }
 
  public selectedCityIds: string[] = [];
  public selectedCity: string[] = [];
  public selectedCityIds2: string[] = [];
  public selectedCityIds3: string[] = [];
  public selectedCityIds4: string[] = [];
  public selectedCityIds5: string[] = [];
  public selectedCityIds6: string[] = [];
  public store: boolean = true;
 
  getpacientes(){
    this.pacienteservice.getOrigen().subscribe(res =>{
      this.origen = res;
    }, err => {
        console.log(err)
    });
  }



 public estados = [
    'Aguascalientes',
    'Baja California',
    'Baja California Sur',
    'Campeche',
    'Chiapas',
    'Chihuahua',
    'Ciudad de México',
    'Coahuila',
    'Colima',
    'Durango',
    'Guanajuato',
    'Guerrero',
    'Hidalgo',
    'Jalisco',
    'Estado de México',
    'Michoacán',
    'Morelos',
    'Nayarit',
    'Nuevo León',
    'Oaxaca',
    'Puebla',
    'Querétaro',
    'Quintana Roo',
    'San Luis Potosí',
    'Sinaloa',
    'Sonora',
    'Tabasco',
    'Tamaulipas',
    'Tlaxcala',
    'Veracruz',
    'Yucatán',
    'Zacatecas'
  ];


  Enable(val: boolean) {
    this.store = val;
  }
  ngOnInit(): void {
    this.getpacientes();
  }
  
}
