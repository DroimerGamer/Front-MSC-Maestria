import { Component, OnInit } from '@angular/core';
import { DataService } from './data.service';
import { Table } from './table';
import { Paciente } from 'src/app/shared/model/paciente';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PacientesService } from '../pacientes.service';
import { LoginService } from 'src/app/auth/login/login.service';
import { RouterLink } from '@angular/router';
import { Usuario } from 'src/app/shared/model/usuario';


@Component({
  selector: 'app-tab-pacientes',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './tab-pacientes.component.html',
  styleUrl: './tab-pacientes.component.scss'
})
export class TabPacientesComponent implements OnInit {
  public data: Paciente[] = [];
  public filteredData: Paciente[] = []; // Datos filtrados
  public total = 0;
  public page = 1;
  public pageSize = 10; // Tamaño de página predeterminado
  public searchTerm = '';
  public totalPages: number = 0; // Propiedad para el total de páginas
  public pageSizeOptions = [2, 5, 10]; // Opciones para el tamaño de página
  private usuario:Usuario | null;

  constructor(private pacienteService: DataService, public servicepacientes: PacientesService, private loginservice: LoginService) {}

  
  ngOnInit() {
    this.usuario = this.loginservice.UserLogin;
    this.loadData();
  }
  

  loadData() {
    if (this.usuario !== null) {
      if(this.usuario.tipo == 'administrador'){
        this.pacienteService.getAllPacientes(this.page, this.pageSize).subscribe({
          next: (result) => {
            this.data = result;
            this.filteredData = this.applySearch(this.data); // Filtra los datos recibidos
            this.total = this.filteredData.length;
            this.totalPages = Math.ceil(this.total / this.pageSize); // Calcula el total de páginas
          },
          error: (err) => {
            console.error('Error loading data', err);
            // Puedes mostrar un mensaje de error en la UI si es necesario
          }
        });
      }else if(this.usuario.tipo == 'doctor'){
        this.pacienteService.getAllPacientesByUser(this.page, this.pageSize, this.usuario.id).subscribe({
          next: (result) => {
            this.data = result;
            this.filteredData = this.applySearch(this.data); // Filtra los datos recibidos
            this.total = this.filteredData.length;
            this.totalPages = Math.ceil(this.total / this.pageSize); // Calcula el total de páginas
          },
          error: (err) => {
            console.error('Error loading data', err);
            // Puedes mostrar un mensaje de error en la UI si es necesario
          }
        });
      }
    
  }}
  
  eliminar(id:any, nombre:any){
    var x:boolean =	confirm("¿Deseas eliminar el paciente con el nombre: "+nombre+"?")
    if (x == true){
     this.servicepacientes.deletePaciente(id).subscribe(
       res=>{
         this.ngOnInit();
         alert("Paciente Eliminado");
       }, err => {
        console.error(err);
       }
     );
    }
  }
  applySearch(data: Paciente[]): Paciente[] {
    if (!this.searchTerm) {
      return data; // Si no hay término de búsqueda, retorna todos los datos
    }
    return data.filter(item =>
      item.nombre.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      item.apellidos.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  onSearch() {
    this.filteredData = this.applySearch(this.data); // Filtra los datos al buscar
    this.total = this.filteredData.length; // Actualiza el total después del filtro
    this.totalPages = Math.ceil(this.total / this.pageSize); // Recalcula el total de páginas
  }

  onPageChange(page: number) {
    this.page = page;
    this.loadData(); // Carga datos para la nueva página
  }

  onPageSizeChange(newSize: number) {
    this.pageSize = newSize;
    this.page = 1; // Reinicia a la primera página
    this.loadData(); // Carga datos con el nuevo tamaño de página
  }
}
